# Simple HTTP Server for Testing
$port = 8000
$rootPath = (Get-Location).Path

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Server running at http://localhost:$port/" -ForegroundColor Green

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $filePath = Join-Path $rootPath $request.Url.LocalPath
    if ($request.Url.LocalPath -eq "/") {
        $filePath = Join-Path $rootPath "index.html"
    }
    
    if (Test-Path $filePath -PathType Leaf) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        
        $mimeTypes = @{
            ".html" = "text/html"
            ".css" = "text/css"
            ".js" = "application/javascript"
            ".json" = "application/json"
            ".png" = "image/png"
            ".jpg" = "image/jpeg"
            ".gif" = "image/gif"
            ".svg" = "image/svg+xml"
        }
        
        $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "text/plain" }
        
        $response.ContentType = $contentType
        $response.OutputStream.Write($content, 0, $content.Length)
    } else {
        $response.StatusCode = 404
        $response.StatusDescription = "Not Found"
        $notFoundContent = [System.Text.Encoding]::UTF8.GetBytes("<h1>404 - File not found</h1>")
        $response.OutputStream.Write($notFoundContent, 0, $notFoundContent.Length)
    }
    
    $response.OutputStream.Close()
}

$listener.Stop()
