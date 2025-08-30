Write-Host "Starting development server..."
Start-Process "http://localhost:8000"
python -m http.server 8000 --directory src
