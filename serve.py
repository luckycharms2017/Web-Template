import http.server
import socketserver
import webbrowser
import os

PORT = 8000
HOST = '127.0.0.1'

def main():
    # Change to the src directory
    web_dir = os.path.join(os.path.dirname(__file__), 'src')
    os.chdir(web_dir)
    
    # Set up the server
    handler = http.server.SimpleHTTPRequestHandler
    httpd = socketserver.TCPServer((HOST, PORT), handler)
    
    # Print server info
    print(f"\nServing at:")
    print(f"- Local:   http://{HOST}:{PORT}")
    print("\nPress Ctrl+C to stop")
    
    # Open in browser
    webbrowser.open(f'http://{HOST}:{PORT}')
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        httpd.server_close()
        print("Server stopped.")

if __name__ == "__main__":
    main()
