#!/usr/bin/env bash
# ==============================================================================
# Ghid Analiză Matematică - Linux Launcher
# Rulați: ./run-linux.sh sau dublu-click
# ==============================================================================

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

echo "====================================================================="
echo "   Ghid Analiză Matematică — Culegere & Curs Interactiv"
echo "   Pornire versiune Linux..."
echo "====================================================================="

PORT=8088

if command -v python3 &>/dev/null; then
    echo "Pornire server local la adresa: http://localhost:$PORT/index.html"
    python3 -c "
import http.server, socketserver, webbrowser, threading, time, sys

PORT = $PORT
class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

def open_browser():
    time.sleep(0.6)
    webbrowser.open('http://localhost:' + str(PORT) + '/index.html')

threading.Thread(target=open_browser, daemon=True).start()

try:
    with socketserver.TCPServer(('', PORT), QuietHandler) as httpd:
        print('Aplicația rulează! Fereastra de browser ar trebui să se deschidă automat.')
        print('Pentru oprire, apasă Ctrl+C.')
        httpd.serve_forever()
except OSError:
    webbrowser.open('http://localhost:' + str(PORT) + '/index.html')
"
elif command -v xdg-open &>/dev/null; then
    echo "Deschidere directă cu browserul implicit..."
    xdg-open "index.html"
else
    echo "Deschideți manual fișierul index.html în browser (Chrome, Firefox, Edge)."
fi
