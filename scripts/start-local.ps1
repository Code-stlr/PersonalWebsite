$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$processes = @()
$failed = $false

function Find-FreePort([int]$preferredPort) {
    foreach ($port in @($preferredPort, 0)) {
        $probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
        $probe.ExclusiveAddressUse = $true
        try {
            $probe.Start()
            return $probe.LocalEndpoint.Port
        } catch [System.Net.Sockets.SocketException] {
            if ($port -eq 0 -or $_.Exception.SocketErrorCode -notin @('AddressAlreadyInUse', 'AccessDenied')) { throw }
        } finally { $probe.Stop() }
    }
}

function Wait-Ready($url, $process) {
    $deadline = (Get-Date).AddSeconds(60)
    while ((Get-Date) -lt $deadline) {
        if ($process.HasExited) { throw "A local server stopped before it was ready. See logs in $logDirectory" }
        try {
            $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
            if ($response.StatusCode -eq 200) { return }
        } catch { }
        Start-Sleep -Milliseconds 500
    }
    throw "Timed out waiting for $url. See logs in $logDirectory"
}

try {
    foreach ($tool in @('node.exe', 'npm.cmd', 'uv.exe')) {
        if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
            throw "Missing $tool. Install Node.js LTS (includes npm) and uv, then reopen start.bat. See README.md."
        }
    }
    Write-Host 'Preparing local dependencies (first run needs internet)...'
    Push-Location (Join-Path $root 'frontend')
    try {
        if (-not (Test-Path 'node_modules\.bin\vite.cmd')) {
            & npm.cmd ci
            if ($LASTEXITCODE -ne 0) { throw 'npm ci failed. Check your internet connection and the output above.' }
        }
    } finally { Pop-Location }
    Push-Location (Join-Path $root 'backend')
    try {
        & uv.exe sync --locked
        if ($LASTEXITCODE -ne 0) { throw 'uv sync failed. Check your internet connection and the output above.' }
    } finally { Pop-Location }

    $backendPort = Find-FreePort 8000
    $frontendPort = Find-FreePort 5173
    $backendUrl = "http://127.0.0.1:$backendPort"
    $frontendUrl = "http://127.0.0.1:$frontendPort"
    $env:LOCAL_API_PROXY_TARGET = $backendUrl
    $logDirectory = Join-Path $root "documentation\private\launcher\$frontendPort-$backendPort"
    New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
    $backend = Start-Process -FilePath (Join-Path $root 'backend\.venv\Scripts\python.exe') -ArgumentList @('-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', "$backendPort") -WorkingDirectory (Join-Path $root 'backend') -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $logDirectory 'backend.log') -RedirectStandardError (Join-Path $logDirectory 'backend-error.log')
    $processes += $backend
    Wait-Ready "$backendUrl/api/health" $backend
    $frontend = Start-Process -FilePath (Get-Command node.exe).Source -ArgumentList @('node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', "$frontendPort", '--strictPort') -WorkingDirectory (Join-Path $root 'frontend') -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $logDirectory 'frontend.log') -RedirectStandardError (Join-Path $logDirectory 'frontend-error.log')
    $processes += $frontend
    Wait-Ready $frontendUrl $frontend
    Wait-Ready "$frontendUrl/api/health" $frontend
    Write-Host "`nWebsite: $frontendUrl"
    Write-Host "API:     $backendUrl/api/health"
    Write-Host "Logs:    $logDirectory"
    Start-Process $frontendUrl
    Read-Host 'Press Enter here to stop both local servers' | Out-Null
} catch {
    $failed = $true
    Write-Host "`nCould not start the website: $($_.Exception.Message)" -ForegroundColor Red
} finally {
    foreach ($process in $processes) {
        if (-not $process.HasExited) { Stop-Process -Id $process.Id -ErrorAction SilentlyContinue }
    }
}
if ($failed) { exit 1 }
