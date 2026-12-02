@echo off
title KilasLink Public Tunnel (Online)
set "PATH=%PATH%;C:\Users\Kuroki\AppData\Local\Microsoft\WinGet\Packages\Cloudflare.cloudflared_Microsoft.Winget.Source_8wekyb3d8bbwe"
echo ======================================================
echo    Membuka Link Publik Online via Cloudflare Tunnel
echo ======================================================
cloudflared tunnel --url http://localhost:3000
pause
