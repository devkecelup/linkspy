@echo off
title KilasLink Server & Public Tunnel
set "PATH=%PATH%;C:\Users\Kuroki\AppData\Local\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.20.0-win-x64;C:\Users\Kuroki\AppData\Local\Microsoft\WinGet\Packages\Cloudflare.cloudflared_Microsoft.Winget.Source_8wekyb3d8bbwe"
echo ======================================================
echo           KilasLink - URL Shortener & Tracker
echo ======================================================
echo Menjalankan Server Node.js...
node server.js
pause
