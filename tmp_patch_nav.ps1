$files = Get-ChildItem -Path . -Recurse -Filter *.html
$old = '<li><a href="packages.html">Packages</a></li>`r`n      <li><a href="tools.html">Tools</a></li>'
$new = '<li><a href="packages.html">Packages</a></li>`r`n      <li><a href="agent.html">Agent</a></li>`r`n      <li><a href="tools.html">Tools</a></li>'
foreach ($f in $files) {
    $content = Get-Content -Raw -Path $f
    if ($content.Contains($old) -and -not $content.Contains('<li><a href="agent.html">Agent</a></li>')) {
        $content = $content.Replace($old, $new)
        Set-Content -Path $f -Value $content -Encoding utf8
        Write-Output $f.FullName
    }
}
