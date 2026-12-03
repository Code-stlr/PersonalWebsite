$ErrorActionPreference = 'Stop'
$launcher = Join-Path $PSScriptRoot 'start-local.ps1'
$tokens = $null
$parseErrors = $null
[System.Management.Automation.Language.Parser]::ParseFile($launcher, [ref]$tokens, [ref]$parseErrors) | Out-Null
if ($parseErrors.Count) { throw $parseErrors }

$listeners = @()
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    foreach ($port in @(8000, 5173)) {
        $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
        $listener.ExclusiveAddressUse = $true
        try {
            $listener.Start()
            $listeners += $listener
        } catch [System.Net.Sockets.SocketException] {
            $listener.Stop()
            if ($_.Exception.SocketErrorCode -notin @('AddressAlreadyInUse', 'AccessDenied')) { throw }
        }
    }
    $output = & cmd.exe /d /c '(echo.)|(call start.bat 2>&1)'
    $website = [regex]::Match("$output", 'Website: http://127\.0\.0\.1:(\d+)')
    $api = [regex]::Match("$output", 'API: +http://127\.0\.0\.1:(\d+)/api/health')
    if (
        $LASTEXITCODE -ne 0 -or
        -not $website.Success -or $website.Groups[1].Value -eq '5173' -or
        -not $api.Success -or $api.Groups[1].Value -eq '8000' -or
        $website.Groups[1].Value -eq $api.Groups[1].Value
    ) {
        throw "Expected startup with distinct fallback ports. Got: $output"
    }
    foreach ($listener in $listeners) {
        $client = [System.Net.Sockets.TcpClient]::new('127.0.0.1', $listener.LocalEndpoint.Port)
        $client.Dispose()
    }
} finally {
    foreach ($listener in $listeners) { $listener.Stop() }
    Pop-Location
}
Write-Host 'PASS: fallback startup, proxied health check, existing listeners preserved.'
