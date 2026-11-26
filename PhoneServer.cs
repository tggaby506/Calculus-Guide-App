using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Net.NetworkInformation;
using System.Text;
using System.Threading;
using System.Diagnostics;

class PhoneServer {
    static int port = 8000;
    static string baseDir = "";

    static string GetLocalIp() {
        try {
            using (Socket socket = new Socket(AddressFamily.InterNetwork, SocketType.Dgram, 0)) {
                socket.Connect("8.8.8.8", 65530);
                IPEndPoint endPoint = socket.LocalEndPoint as IPEndPoint;
                if (endPoint != null) return endPoint.Address.ToString();
            }
        } catch {}

        try {
            foreach (NetworkInterface ni in NetworkInterface.GetAllNetworkInterfaces()) {
                if (ni.OperationalStatus == OperationalStatus.Up && ni.NetworkInterfaceType != NetworkInterfaceType.Loopback) {
                    foreach (UnicastIPAddressInformation ip in ni.GetIPProperties().UnicastAddresses) {
                        if (ip.Address.AddressFamily == AddressFamily.InterNetwork) {
                            return ip.Address.ToString();
                        }
                    }
                }
            }
        } catch {}

        return "127.0.0.1";
    }

    static string GetMimeType(string path) {
        string ext = Path.GetExtension(path).ToLower();
        switch (ext) {
            case ".html": case ".htm": return "text/html; charset=utf-8";
            case ".css": return "text/css; charset=utf-8";
            case ".js": return "application/javascript; charset=utf-8";
            case ".json": return "application/json; charset=utf-8";
            case ".png": return "image/png";
            case ".jpg": case ".jpeg": return "image/jpeg";
            case ".ico": return "image/x-icon";
            case ".svg": return "image/svg+xml";
            case ".woff": return "font/woff";
            case ".woff2": return "font/woff2";
            case ".ttf": return "font/ttf";
            default: return "application/octet-stream";
        }
    }

    static void HandleClient(TcpClient client) {
        try {
            using (NetworkStream stream = client.GetStream()) {
                byte[] buffer = new byte[8192];
                int bytesRead = stream.Read(buffer, 0, buffer.Length);
                if (bytesRead <= 0) return;

                string request = Encoding.UTF8.GetString(buffer, 0, bytesRead);
                string[] lines = request.Split(new[] { "\r\n", "\n" }, StringSplitOptions.None);
                if (lines.Length == 0) return;

                string[] reqLine = lines[0].Split(' ');
                if (reqLine.Length < 2) return;

                string url = reqLine[1];
                int qIdx = url.IndexOf('?');
                if (qIdx >= 0) url = url.Substring(0, qIdx);
                if (url == "/" || string.IsNullOrEmpty(url)) url = "/index.html";

                string relPath = url.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
                string fullPath = Path.Combine(baseDir, relPath);

                if (File.Exists(fullPath)) {
                    byte[] fileBytes = File.ReadAllBytes(fullPath);
                    string mime = GetMimeType(fullPath);
                    string header = "HTTP/1.1 200 OK\r\n" +
                                   "Content-Type: " + mime + "\r\n" +
                                   "Content-Length: " + fileBytes.Length + "\r\n" +
                                   "Access-Control-Allow-Origin: *\r\n" +
                                   "Cache-Control: no-cache\r\n" +
                                   "Connection: close\r\n\r\n";
                    byte[] headerBytes = Encoding.UTF8.GetBytes(header);
                    stream.Write(headerBytes, 0, headerBytes.Length);
                    stream.Write(fileBytes, 0, fileBytes.Length);
                } else {
                    string notFound = "HTTP/1.1 404 Not Found\r\nContent-Length: 9\r\nConnection: close\r\n\r\nNot Found";
                    byte[] nfBytes = Encoding.UTF8.GetBytes(notFound);
                    stream.Write(nfBytes, 0, nfBytes.Length);
                }
            }
        } catch {}
        finally {
            try { client.Close(); } catch {}
        }
    }

    static void Main(string[] args) {
        Console.OutputEncoding = Encoding.UTF8;
        baseDir = AppDomain.CurrentDomain.BaseDirectory;
        string ip = GetLocalIp();

        TcpListener listener = null;
        for (int p = 8000; p <= 8010; p++) {
            try {
                listener = new TcpListener(IPAddress.Any, p);
                listener.Start();
                port = p;
                break;
            } catch {
                listener = null;
            }
        }

        if (listener == null) {
            Console.WriteLine("Eroare: Nu s-a putut deschide portul de rețea.");
            return;
        }

        string phoneUrl = "http://" + ip + ":" + port + "/index.html";
        string connectUrl = "http://localhost:" + port + "/conectare_telefon.html";

        Console.ForegroundColor = ConsoleColor.Cyan;
        Console.WriteLine("===============================================================================");
        Console.WriteLine("      GHID ANALIZĂ MATEMATICĂ — CONECTARE & INSTALARE PE TELEFON (PWA)         ");
        Console.WriteLine("===============================================================================");
        Console.ResetColor();
        Console.WriteLine();
        Console.WriteLine(" 1. Asigură-te că telefonul tău este conectat la ACELAȘI WI-FI ca acest calculator.");
        Console.WriteLine();
        Console.ForegroundColor = ConsoleColor.Green;
        Console.WriteLine(" 2. Pe telefon, deschide camera sau browserul (Safari / Chrome) și accesează:");
        Console.ForegroundColor = ConsoleColor.Yellow;
        Console.WriteLine("    --> " + phoneUrl + " <--");
        Console.ResetColor();
        Console.WriteLine();
        Console.ForegroundColor = ConsoleColor.White;
        Console.WriteLine(" 3. Cum instalezi aplicația pe ecranul telefonului:");
        Console.WriteLine("    • Pe iPhone (Safari):");
        Console.WriteLine("      Apasă pe butonul 'Partajare' (pătratul cu săgeată în sus din bara de jos)");
        Console.WriteLine("      -> Derulează și alege 'Adaugă pe ecranul principal' (Add to Home Screen).");
        Console.WriteLine();
        Console.WriteLine("    • Pe Android (Chrome):");
        Console.WriteLine("      Apasă pe cele 3 puncte (meniu dreapta-sus) -> 'Instalează aplicația' / 'Adaugă pe ecran'.");
        Console.WriteLine();
        Console.ForegroundColor = ConsoleColor.Magenta;
        Console.WriteLine(" 4. Odată adăugată pe ecran, aplicația funcționează 100% OFFLINE pe telefon!");
        Console.WriteLine("    (Chiar și când calculatorul este oprit sau nu ai conexiune la internet)");
        Console.ResetColor();
        Console.WriteLine();
        Console.WriteLine("===============================================================================");
        Console.WriteLine(" Serverul rulează... Deschidem ghidul vizual cu cod QR în browser...");
        Console.WriteLine(" (Apasă Ctrl+C în această fereastră când ai terminat)");
        Console.WriteLine("===============================================================================");

        // Deschide automat pagina vizuala de conectare cu QR code
        ThreadPool.QueueUserWorkItem((state) => {
            Thread.Sleep(700);
            try {
                Process.Start(connectUrl);
            } catch {}
        });

        while (true) {
            try {
                TcpClient client = listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem((state) => HandleClient((TcpClient)state), client);
            } catch {
                break;
            }
        }
    }
}
