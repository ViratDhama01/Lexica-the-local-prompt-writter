import qrcode
import socket

def get_local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # Doesn't need to be reachable
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = "127.0.0.1"
    finally:
        s.close()
    return ip

# Auto-detect local IP
ip = get_local_ip()

# Frontend URL
frontend_url = f"http://{ip}:3000"
qr_frontend = qrcode.make(frontend_url)
qr_frontend.save("frontend_qr.png")

# Backend URL
backend_url = f"http://{ip}:8000"
qr_backend = qrcode.make(backend_url)
qr_backend.save("backend_qr.png")

print("QR codes generated dynamically:")
print(f"Frontend: {frontend_url} -> frontend_qr.png")
print(f"Backend: {backend_url} -> backend_qr.png")
print(f"Detected IP: {ip}")