import $ from 'jquery';
import _ from 'underscore';

import controller from './controller.js';
import {ControllerChangeCharacter, ControllerDraw} from './canvas.js';
import {InitNetwork} from './networker.js';

console.log('script enter');

const hostname = window.location.hostname;
const port = window.location.port;
const socket = io.connect(`http://${hostname}:${port}`);

let levels = {};
let curLevel = '';
let characters = {};
let curChar = '';
let code = '';
let gettingData = false;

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
  // RANDOMLY SELECT A COLOR AT START
  let $options = $("#select-color > option");
  let random = Math.floor($options.length * (Math.random() % 1));
  $options.attr('selected',false).eq(random).attr('selected',true);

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
      name: $('#name-field').val(),
      color: $('#select-color').val().toLowerCase()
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

  /*
   $('.select').click(function() {
    socket.emit('BROADCAST', {
      type: 'CHAR PLAYER',
      slug: $(this).attr('id')
    });

    ControllerChangeCharacter($(this).attr('id'));
    $('#character-selection').text($(this).data('name'));
  });
  */

  $('#start-button').click(() => {
    socket.emit('BROADCAST', {
      type: 'GOTO LEVEL',
    });
  });

  let selectColor = () => {
    socket.emit('BROADCAST', {
      type: 'COLOR PLAYER',
      color: $('#select-color').val().toLowerCase()
    });
  };

  $('#select-color').change(selectColor);
  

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

  let updateMode = () => {
    if(!gettingData) {
      updateOption('mode', $('#select-mode').val());
    }
  };

  let updateGravity = () => updateOption('gravity', $('#number-gravity').val());
    

  $('#checkbox-teams').change(updateTeams);
  $('#checkbox-stock').change(updateStock);
  $('#number-stock').change(updateStock);
  $('#checkbox-time').change(updateTime);
  $('#number-time').change(updateTime);
  $('#number-damage').change(updateDamage);
  $('#checkbox-condiments').change(updateCondiments);
  $('#select-stage').change(updateLevel);
  $('#select-mode').change(updateMode);
  $('#number-gravity').change(updateGravity);



  /* ----------------
   *   level-select
   * ---------------- */
  $('.back-button').click(() => {
    socket.emit('BROADCAST', {
      type: 'GOTO CHAR'
    });
  });

  /*
  $('.pick-level').click(function() {
    socket.emit('BROADCAST', {
      type: 'LEVEL SELECT',
      slug: $(this).attr('id')
    });

    $('#level-selection').text($(this).data('name'));
  });
 */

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
    if(curLevel != '') {
      levels[curLevel].removeClass('selected');
    }
    curLevel = data['slug'];

    levels[curLevel].addClass('selected');
  });

  socket.on('MAKE HOST', (data) => {
    host = true;
    updateLevel();
    updateTime();
    updateDamage();
    updateTeams();
    updateCondiments();
    updateStock();
    updateGravity();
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

  socket.on('CLEAR DATA', (data) => {
    levels = {};
    characters = {};
    $('#character-container').html('');
    $('#level-container').html('');
    $('#select-mode').html('');
    gettingData = true;
  });

  socket.on('NEW LEVEL', (data) => {
    let html = `
          <div class="flex-item level-item">
            <a class="pick-level thumbnail" id="${data['slug']}" data-name="${data['name']}">
              <img src="img/level/${data['slug']}.png" alt="${data['name']}">
              <div class="caption">
                <h3>${data['name']}</h3>
              </div>
            </a>
          </div>`
    let $new = $(html);
    $('#level-container').append($new);

    $new.click(function() {
      socket.emit('BROADCAST', {
        type: 'LEVEL SELECT',
        slug: data['slug']
      });

      $('#level-selection').text(data['name']);
      if(curLevel != '') {
        levels[curLevel].removeClass('selected');
      }
      $new.addClass('selected');
      curLevel = data['slug']
    });

    levels[data['slug']] = $new;
  });


  socket.on('NEW CHARACTER', (data) => {
    let html = `
          <div class="flex-item character-item">
            <a class="thumbnail select" id="${data['slug']}" data-name="${data['name']}">
              <img src="img/char/${data['slug']}.png" alt="${data['name']}">
              <div class="caption">
                <h3>"${data['name']}" the ${data['food']}</h3>
              </div>
            </a>
          </div>`
    let $new = $(html);
    $('#character-container').append($new);

    $new.click(function() {
      socket.emit('BROADCAST', {
        type: 'CHAR PLAYER',
        slug: data['slug']
      });

      ControllerChangeCharacter(data['slug']);
      $('#character-selection').text(data['name']);

      if(curChar != '') {
        characters[curChar].removeClass('selected');
      }
      $new.addClass('selected');
      curChar = data['slug']
    });

    characters[data['slug']] = $new;
  });

  socket.on('NEW MODE', (data) => {
    $('#select-mode')
      .append($('<option>', { value: data['slug'] })
      .text(data['name'])); 
  });

  socket.on('DONE DATA', (data) => {
    gettingData = false;

    if (typeof(Storage) !== "undefined") {
      let mode = localStorage.getItem('mode');
      if(mode !== null) {
        $('#select-mode').val(mode);
        if(host) {
          updateMode();
        }
      }
    }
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
    let gravity = localStorage.getItem('gravity');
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

    if(damage !== null) {
      $('#number-damage').val(damage);
    }

    if(condiments !== null) {
      $('#checkbox-condiments').prop('checked', condiments);
    }

    if(selection !== null) {
      $('#select-stage').val(selection);
    }

    if(gravity !== null) {
      $('#number-gravity').val(gravity);
    }
  }

});
