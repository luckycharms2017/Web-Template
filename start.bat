@echo off
echo Starting development server...
start http://localhost:8000
python -m http.server 8000 --directory src
