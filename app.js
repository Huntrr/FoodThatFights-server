const {app, BrowserWindow} = require('electron')

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let win
let didLaunchServer = false

let types = ['log', 'warn', 'error', 'info'];
for(let i = 0; i < types.length; i++) {
  console[types[i]] = function(msg) {
    if(win && win.webContents) {
      if(msg !== null && typeof msg === 'object') {
        win.webContents.send(types[i], JSON.stringify(msg));
      } else {
        win.webContents.send(types[i], msg);
      }
    }
  };
}

function createWindow () {
  // Create the browser window.
  win = new BrowserWindow({width: 640, height: 560, resizable: false})

  // and load the index.html of the app.
  win.loadURL(`file://${__dirname}/electron/index.html`)

  // Open the DevTools.
  //win.webContents.openDevTools()

  // Emitted when the window is closed.
  win.on('closed', () => {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    win = null
  });

  let contents = win.webContents;
  contents.on('did-finish-load', () => {
    console.log("Redirected console from stdout to electron window");

    /* launch server */
    if(!didLaunchServer) {
      didLaunchServer = true
      require("babel-register");
      require("./server.js");
    }
  });
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', createWindow)

// Quit when all windows are closed.
app.on('window-all-closed', () => {
  // On macOS it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (win === null) {
    createWindow()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
/* override debugging */

