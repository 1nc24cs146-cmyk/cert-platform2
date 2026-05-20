import http.server
import socketserver
import os

PORT = 8000
DIRECTORY = "."

class Handler(http.server.CGIHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    cgi_directories = ["/cgi-bin"]

with http.server.HTTPServer(("", PORT), Handler) as httpd:
    print(f"Serving at port {PORT}")
    httpd.serve_forever()
