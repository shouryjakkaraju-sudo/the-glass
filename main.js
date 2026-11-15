const { app, BrowserWindow, Tray, Menu, ipcMain, screen, dialog, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');

if (!app.requestSingleInstanceLock()) app.quit();

const W = 460, H = 420;
let win, tray;

function place() {
  const b = screen.getPrimaryDisplay().bounds;
  win.setBounds({ x: Math.round(b.x + (b.width - W) / 2), y: b.y, width: W, height: H });
}

function createWindow() {
  win = new BrowserWindow({
    width: W, height: H, frame: false, transparent: true, resizable: false, movable: false,
    skipTaskbar: true, alwaysOnTop: true, focusable: false, hasShadow: false, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setIgnoreMouseEvents(true, { forward: true }); // click-through until the pointer is over the island
  place();
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.once('ready-to-show', () => win.showInactive());
}

const send = (c, a) => win && win.webContents.send('cmd', c, a);

function buildMenu() {
  const act = (label, c) => ({ label, click: () => send(c) });
  return Menu.buildFromTemplate([
    { label: 'The Glass', enabled: false },
    { type: 'separator' },
    act('Music', 'music'), act('Timer', 'timer'), act('Voice recorder', 'rec'), act('Navigation', 'nav'),
    { type: 'separator' },
    act('Test: incoming call', 'call'), act('Test: charging', 'charge'), act('Test: message', 'msg'),
    {
      label: 'Share a file…',
      click: async () => {
        const r = await dialog.showOpenDialog({ properties: ['openFile'] });
        if (r.canceled || !r.filePaths[0]) return;
        const f = r.filePaths[0], s = fs.statSync(f).size;
        send('share-file', { name: path.basename(f), size: s > 1e6 ? (s / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(s / 1e3)) + ' KB' });
      }
    },
    { type: 'separator' },
    act('Settings', 'settings'),
    {
      label: 'Start with Windows', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin,
      click: (i) => app.setLoginItemSettings({ openAtLogin: i.checked })
    },
    { type: 'separator' },
    { label: 'Quit The Glass', click: () => app.quit() }
  ]);
}

app.whenReady().then(() => {
  createWindow();
  tray = new Tray(nativeImage.createFromPath(path.join(__dirname, 'assets', 'tray.png')));
  tray.setToolTip('The Glass');
  tray.setContextMenu(buildMenu());
  tray.on('click', () => tray.popUpContextMenu());
  screen.on('display-metrics-changed', place);
  screen.on('display-added', place);
  screen.on('display-removed', place);
});

ipcMain.on('interactive', (_e, v) => { if (win) win.setIgnoreMouseEvents(!v, { forward: true }); });
app.on('second-instance', () => { if (win) win.showInactive(); });
app.on('window-all-closed', () => app.quit());
