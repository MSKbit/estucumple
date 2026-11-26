"""Servidor local SIN caché para pruebas.  Uso:  python tools/serve.py [puerto]
Accede desde el celular con http://<IP-de-tu-PC>:<puerto> (misma red wifi)."""
import http.server, os, sys

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
print(f"http://localhost:{port}")
http.server.ThreadingHTTPServer(("0.0.0.0", port), NoCache).serve_forever()
