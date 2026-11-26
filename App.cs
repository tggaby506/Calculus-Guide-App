using System;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

static class Program {
    [STAThread]
    static void Main() {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new GhidAnalizaAppForm());
    }
}

public class GhidAnalizaAppForm : Form {
    [DllImport("user32.dll")]
    private static extern bool SetForegroundWindow(IntPtr hWnd);

    private WebView2 _webView;

    public GhidAnalizaAppForm() {
        string baseDir = AppDomain.CurrentDomain.BaseDirectory;

        // Fereastra Nativa Standalone
        this.Text = "Ghid Analiză Matematică — Culegere & Curs Interactiv";
        this.Size = new Size(1600, 980);
        this.MinimumSize = new Size(1100, 720);
        this.StartPosition = FormStartPosition.CenterScreen;
        this.WindowState = FormWindowState.Maximized;
        this.BackColor = Color.FromArgb(2, 6, 23); // slate-950

        // Iconita oficiala a aplicatiei
        string iconPath = Path.Combine(baseDir, "app.ico");
        if (File.Exists(iconPath)) {
            try {
                this.Icon = new Icon(iconPath);
            } catch {}
        }

        // Control nativ WebView2 integrat direct in Form
        _webView = new WebView2();
        _webView.Dock = DockStyle.Fill;
        _webView.DefaultBackgroundColor = Color.FromArgb(2, 6, 23);
        this.Controls.Add(_webView);

        this.Shown += async (s, e) => {
            try {
                this.BringToFront();
                this.Activate();
                SetForegroundWindow(this.Handle);

                string dataDir = Path.Combine(baseDir, ".app_profile");
                if (!Directory.Exists(dataDir)) {
                    Directory.CreateDirectory(dataDir);
                }

                var env = await CoreWebView2Environment.CreateAsync(null, dataDir);
                await _webView.EnsureCoreWebView2Async(env);

                // Configurare ca Aplicatie Desktop Nativă (Complet decuplata de browser)
                _webView.CoreWebView2.Settings.IsStatusBarEnabled = false;
                _webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
                _webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = true;
                _webView.CoreWebView2.Settings.IsZoomControlEnabled = true;
                _webView.CoreWebView2.Settings.AreBrowserAcceleratorKeysEnabled = false; // Fara scurtaturi tip browser (Ctrl+T, Ctrl+N etc)
                _webView.CoreWebView2.Settings.IsBuiltInErrorPageEnabled = true;
                _webView.CoreWebView2.Settings.IsPasswordAutosaveEnabled = false;
                _webView.CoreWebView2.Settings.IsGeneralAutofillEnabled = false;

                // Nu permite deschiderea de browsere externe
                _webView.CoreWebView2.NewWindowRequested += (sender, args) => {
                    args.Handled = true;
                    if (!string.IsNullOrEmpty(args.Uri)) {
                        _webView.Source = new Uri(args.Uri);
                    }
                };

                // Mapare folder local ca domeniu de sine statator
                _webView.CoreWebView2.SetVirtualHostNameToFolderMapping(
                    "ghidanaliza.app",
                    baseDir,
                    CoreWebView2HostResourceAccessKind.Allow
                );
                _webView.CoreWebView2.SetVirtualHostNameToFolderMapping(
                    "ghiumath.app",
                    baseDir,
                    CoreWebView2HostResourceAccessKind.Allow
                );

                _webView.Source = new Uri("https://ghidanaliza.app/index.html");

                // Asigura focus pe fereastra aplicatiei la finalizarea incarcarii
                _webView.NavigationCompleted += (navSender, navArgs) => {
                    this.Activate();
                    SetForegroundWindow(this.Handle);
                };
            } catch (Exception ex) {
                MessageBox.Show(
                    "Eroare la pornirea aplicației Ghid Analiză Matematică:\n" + ex.Message,
                    "Ghid Analiză Matematică",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        };
    }

    protected override void OnFormClosing(FormClosingEventArgs e) {
        if (_webView != null) {
            _webView.Dispose();
            _webView = null;
        }
        base.OnFormClosing(e);
    }
}
