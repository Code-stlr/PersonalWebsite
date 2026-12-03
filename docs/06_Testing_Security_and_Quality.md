# T6. Testing, Security, and Quality Improvement

Status: 14 cases mapped. Local build, API, and browser smoke evidence is recorded in the test log. Complete case-by-case results, peer testing, and deployed-site checks are pending. The assignment requires at least 12 executed tests with recorded results.

| Test | Criteria | Check |
|---|---|---|
| T06-01 | AC-01 | Navigate between sections and switch through all three languages without losing context. Check title and page language. |
| T06-02 | AC-02 | Reload and verify the selected language persists. |
| T06-03 | AC-03 | Check both themes, contrast, and persistence after reload. |
| T06-04 | AC-04 | Check 360 px, 375 px, tablet, and desktop widths for navigation, overflow, and clipped content. |
| T06-05 | AC-05 | Check project filters and expected project order. Check reduced motion. |
| T06-06 | AC-06 | Check project detail content, localization, focus, and Escape behavior. |
| T06-07 | AC-07 | Check the education, interests, and learning evidence against approved copy. |
| T06-08 | AC-08 | Check contact link names and destinations in each language. |
| T06-09 | AC-09 | Open each visible public profile link and confirm the destination. |
| T06-10 | AC-10 | Verify owner approval for visible links and scan the page and build for private contact details. |
| T06-11 | AC-11 | Complete the main interactions by keyboard and check visible focus. |
| T06-12 | AC-12 | Check the privacy notice against local storage, any logging, and all external links. |
| T06-13 | FR-10, NFR-05 | Check localized unknown-route behavior, HTTPS, minimal health output, and absence of exposed stack traces or secrets. |
| T06-14 | NFR-01, NFR-06, NFR-08 | Check desktop and mobile browsers, production assets, and Cyrillic glyphs on the public site. Measure production performance. |

Run automated checks where suitable and test the deployed site. Arrange manual testing with at least one other person and log their actual feedback. Review HTTPS, secret handling, failure behavior, source backup, and input boundaries present in the release. Record the date, environment, expected result, actual result, status, evidence reference, and any defect or retest in [Testing_and_Defects.md](../documentation/Testing_and_Defects.md).
