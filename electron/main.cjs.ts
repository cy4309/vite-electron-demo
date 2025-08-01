const { app, BrowserWindow } = require("electron");
const path = require("path");

const isDev = process.env.NODE_ENV === "development";

function createWindow() {
  const win = new BrowserWindow({
    // width: 800,
    // height: 600,
    kiosk: true, // ✅ 展場鎖定模式
    fullscreen: true, // ✅ 啟用全螢幕，可加可不加，kiosk 本身就會是 fullscreen
    autoHideMenuBar: true, // ✅ 隱藏選單列（建議加）
    webPreferences: {
      // preload: path.join(__dirname, "preload.js"),
    },
  });

  if (isDev) {
    // 🔥 正確載入 Vite 開發伺服器
    win.loadURL("http://localhost:5173");
  } else {
    // ⚠ 不要從 app.asar 中讀，從 unpack 出來的資料夾讀，不然讀壓縮的檔會被瀏覽器擋
    const base = app.isPackaged
      ? path.dirname(app.getAppPath()) // ← 指向 resources/
      : app.getAppPath();

    const htmlPath = path.join(base, "frontend", "index.html");
    win.loadFile(htmlPath);
  }
}

app.whenReady().then(createWindow);
