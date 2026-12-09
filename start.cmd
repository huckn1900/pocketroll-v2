@echo off
rem POCKETROLL 35 preview launcher — serves THIS folder at http://127.0.0.1:8123/
rem Needs Node.js on PATH. Same thing as: node server.mjs 8123 .
cd /d "%~dp0"
node server.mjs 8123 .
pause