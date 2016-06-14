import $ from 'jquery';
import _ from 'underscore';

import controller from './controller.js';
import {ControllerChangeCharacter, ControllerDraw} from './canvas.js';
import {InitNetwork} from './networker.js';

console.log('script enter');

const hostname = window.location.hostname;
const port = window.location.port;
const socket = io.connect(`http://${hostname}:${port}`);

let code = '';

let screen = 'join-room';
let screens = [
  'join-room',
  'character-select',
  'game-options',
  'room-select',
  'controller'
];

socket.on('hello?', (data) => {
  console.log('connection achieved');
  socket.emit('hello, i am a player!');
});

let host = false;

$(() => {
  let updateFlex = () => {
    $('.character-item').css('max-width', $('#character-container').innerWidth() / 2);
    $('.level-item').css('max-width', $('#level-container').innerWidth() / 2);
  }
  updateFlex();
  $(window).on('resize', updateFlex);

  let update = () => {
    if(host) {
      $('#operator-menu').show();
    } else {
      $('#operator-menu').hide();
    }

    _.each(screens, (s) => s != screen ? $(`#${s}`).css('display', 'none') : 0);
    $(`#${screen}`).css('display', 'block');
    updateFlex();
  }

  let changeScreen = (newScreen) => {
    screen = newScreen;

    if(screen === 'controller') {
      InitNetwork(socket);
    }

    update();
  }


  // CLICK HANDLERS
  
  /* ---------------
   *   join-room
   * --------------- */
  $('#join-button').click(() => {
    $('#game-code').trigger('submit');
  });

  $('#game-code').bind('submit', (e) => {
    socket.emit('JOIN CODE', {
      code: $('#game-code').val(),
      name: $('#name-field').val()
    });
  });

  $('#game-code').on('keydown', function(e) {
    if(e.keyCode == 13) {
      $('#game-code').trigger('submit');
    }
  });

  
  /* ----------------
   * character-select
   * ---------------- */
  $('#name-field').change(() => {
    socket.emit('BROADCAST', {
      type: 'NAME PLAYER',
      name: $('#name-field').val()
    });
  });

  $('#options-button').click(() => {
    changeScreen('game-options');
  });

  $('.select').click(function() {
    socket.emit('BROADCAST', {
      type: 'CHAR PLAYER',
      slug: $(this).attr('id')
    });

    ControllerChangeCharacter($(this).attr('id'));
    $('#character-selection').text($(this).data('name'));
  });

  $('#start-button').click(() => {
    socket.emit('BROADCAST', {
      type: 'GOTO LEVEL',
    });
  });
  

  /* --------------
   *    options
   * -------------- */
  let checked = (s) => $(s).is(":checked");

  $('.option-back-button').click(() => {
    changeScreen('character-select');
  });

  let updateOption = (option, value) => {
    if (typeof(Storage) !== "undefined") {
      localStorage.setItem(option, value);
    } 

    socket.emit('BROADCAST', {
      type: 'OPTION',
      option: option,
      value: value
    });
  }

  let updateTeams = () => updateOption('teams', checked('#checkbox-teams'));

  let updateCondiments = () => {
    updateOption('condiments', checked('#checkbox-condiments'));
  }

  let updateStock = () => {
    if(checked('#checkbox-stock')) {
      // finite stock
      $('#number-stock').prop('disabled', false);
      updateOption('stock', $('#number-stock').val());
    } else {
      // infinite stock
      $('#number-stock').prop('disabled', true);
      updateOption('stock', 0);
    }
  }

  let updateTime = () => {
    if(checked('#checkbox-time')) {
      // finite stock
      $('#number-time').prop('disabled', false);
      updateOption('time', $('#number-time').val());
    } else {
      // infinite stock
      $('#number-time').prop('disabled', true);
      updateOption('time', 0);
    }
  }

  let updateDamage = () => {
    updateOption('damageRatio', $('#number-damage').val());
  }

  let updateLevel = () => updateOption('level', $('#select-stage').val());

  let updateMode = () => updateOption('mode', $('#select-mode').val());
    

  $('#checkbox-teams').change(updateTeams);
  $('#checkbox-stock').change(updateStock);
  $('#number-stock').change(updateStock);
  $('#checkbox-time').change(updateTime);
  $('#number-time').change(updateTime);
  $('#number-damage').change(updateDamage);
  $('#checkbox-condiments').change(updateCondiments);
  $('#select-stage').change(updateLevel);
  $('#select-mode').change(updateMode);



  /* ----------------
   *   level-select
   * ---------------- */
  $('.back-button').click(() => {
    socket.emit('BROADCAST', {
      type: 'GOTO CHAR'
    });
  });

  $('.pick-level').click(function() {
    socket.emit('BROADCAST', {
      type: 'LEVEL SELECT',
      slug: $(this).attr('id')
    });

    $('#level-selection').text($(this).data('name'));
  });

  $('.fight-button').click(() => {
    socket.emit('BROADCAST', {
      type: 'START',
    });
  });
  

  // SOCKET HANDLERS
  socket.on('ERROR', (data) => {
    $('#errors').append(`<div class="alert alert-danger alert-dismissible"><button type="button" class="close" data-dismiss="alert">&times;</button><strong>Whoops!</strong> ${data.message}</div>`);
  });

  socket.on('JOIN ACCEPT', (data) => {
    code = data['code'];
    changeScreen('character-select');
  });

  socket.on('UPDATE LEVEL', (data) => {
    $('#level-selection').text(data.name);
  });

  socket.on('MAKE HOST', (data) => {
    host = true;
    updateLevel();
    updateTime();
    updateDamage();
    updateMode();
    updateTeams();
    updateCondiments();
    updateStock();
    update();
  });

  socket.on('NAME VALID', (data) => {
    $('#name-input').addClass('has-success');
    $('#name-input').removeClass('has-error');
  });

  socket.on('NAME TAKEN', (data) => {
    $('#name-input').addClass('has-error');
    $('#name-input').removeClass('has-success');
  });

  socket.on('GOTO', (data) => {
    changeScreen(data.screen);
  });


  // controller handoff
  controller(socket);
  ControllerDraw();


  // load settings from config (so the game options = the options of the host's
  // last game
  if (typeof(Storage) !== "undefined") {
    let teams = JSON.parse(localStorage.getItem('teams'));
    let stock = localStorage.getItem('stock');
    let time = localStorage.getItem('time');
    let mode = localStorage.getItem('mode');
    let damage = localStorage.getItem('damageRatio');
    let condiments = JSON.parse(localStorage.getItem('condiments'));
    let selection = localStorage.getItem('level');

    if(teams !== null) {
      $('#checkbox-teams').prop('checked', teams);
    }

    if(stock !== null) {
      $('#checkbox-stock').prop('checked', stock > 0);
      $('#number-stock').val(stock);
    }

    if(time !== null) {
      $('#checkbox-time').prop('checked', time > 0);
      $('#number-time').val(time);
    }

    if(mode !== null) {
      $('#select-mode').val(mode);
    }

    if(damage !== null) {
      $('#number-damage').val(damage);
    }

    if(condiments !== null) {
      $('#checkbox-condiments').prop('checked', condiments);
    }

    if(selection !== null) {
      $('#select-stage').val(selection);
    }
  }
});
