$files = Get-ChildItem -Path . -Recurse -Filter *.html
$pattern = '<li><a href="packages.html">Packages</a></li>\s*<li><a href="tools.html">Tools</a></li>'
$replacement = @'
<li><a href="packages.html">Packages</a></li>
      <li><a href="agent.html">Agent</a></li>
      <li><a href="tools.html">Tools</a></li>
'@
foreach ($f in $files) {
    $content = Get-Content -Raw -Path $f -ErrorAction Stop
    if ($content -match $pattern -and $content -notmatch '<li><a href="agent.html">Agent</a></li>') {
        $new = [regex]::Replace($content, $pattern, $replacement)
        Set-Content -Path $f -Value $new -Encoding utf8
        Write-Output "PATCHED: $($f.FullName)"
    }
}
Write-Output "DONE"
