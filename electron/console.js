console.log("CONSOLE LOADED");
const $ = require('jquery');
const {ipcRenderer} = require('electron')

let showConsole = false;
let messages = ['<p class="console info">FTF console. [r] to clear, [c] to toggle</p>'];
console.log("DEPENDENCIES LOADED");

let log = (type, msg) => {
  console.log(`[${type}] ${msg}`);
  messages.push(`<p class="console ${type}">${msg}</p>`);
};

ipcRenderer.on('log', (event, msg) => {
  console.log(`[?] ${msg}`);
  log('log', msg);
});
ipcRenderer.on('warn', (event, msg) => {
  console.log(`[?] ${msg}`);
  log('warn', msg);
});
ipcRenderer.on('info', (event, msg) => {
  console.log(`[?] ${msg}`);
  log('info', msg);
});
ipcRenderer.on('error', (event, msg) => {
  console.log(`[?] ${msg}`);
  log('error', msg);
});

$(function() {
  console.log("ATTEMPTING TO SPAWN CONSOLE");
  $main = $('#main');
  $console = $('#console');

  let render = function() {
    if(showConsole) {
      $main.hide();
      $console.show();

      $console.html(messages.join(''));
      $('body').scrollTop($(document).height());
    } else {
      $main.show();
      $console.hide();
    }
  };
  render();

  $('body').keypress(function(e) {
    console.log("KEYPRESS " + e.keyCode);
    if(e.keyCode === 99) {
      showConsole = !showConsole;
      render();
    }

    if(e.keyCode === 114) {
      messages = ['<p class="console info">FTF console. [r] to clear, [c] to toggle</p>'];
      render();
    }
  });

  console.log("SPAWNED");
  log = (type, msg) => {
  console.log(`[${type} -> console] ${msg}`);
    messages.push(`<p class="console ${type}">${msg}</p>`);
    $console.append(`<p class="console ${type}">${msg}</p>`);
    if(showConsole) {
      $('body').scrollTop($(document).height());
    }
  };
});
