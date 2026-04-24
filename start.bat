@echo off
echo Starting ngrok...
start cmd /k "C:\ngrok\ngrok.exe" http 5173

echo Done! Check ngrok window for your public URL.
pause