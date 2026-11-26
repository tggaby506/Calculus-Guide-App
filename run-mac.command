#!/usr/bin/env bash
# ==============================================================================
# Ghid Analiză Matematică - macOS Launcher
# Dublu-click pentru lansare pe Mac
# ==============================================================================

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

echo "====================================================================="
echo "   Ghid Analiză Matematică — Culegere & Curs Interactiv"
echo "   Pornire versiune macOS..."
echo "====================================================================="

PORT=8088

# Verificam daca python3 este instalat pentru server local complet PWA/Offline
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
        print('Pentru oprire, închide această fereastră Terminal sau apasă Ctrl+C.')
        httpd.serve_forever()
except OSError:
    webbrowser.open('http://localhost:' + str(PORT) + '/index.html')
"
elif command -v open &>/dev/null; then
    echo "Deschidere directă în Safari / Chrome..."
    open "index.html"
else
    echo "Eroare: Nu s-a putut deschide browserul. Deschide manual fișierul index.html."
fi
