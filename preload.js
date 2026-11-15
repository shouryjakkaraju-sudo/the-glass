const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('glass', {
  setInteractive: (v) => ipcRenderer.send('interactive', !!v),
  onCommand: (cb) => ipcRenderer.on('cmd', (_e, c, a) => cb(c, a))
});
