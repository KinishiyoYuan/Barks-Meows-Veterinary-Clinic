@echo off
cd /d C:\Projects\BarksAndMeows

echo Starting local server...
start cmd /k python -m http.server 5500

timeout /t 3

echo Starting ngrok...
start cmd /k "C:\ngrok\ngrok.exe" http 5500

echo Done! Check ngrok window for your public URL.
pause