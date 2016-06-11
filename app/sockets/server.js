import {getNewCode} from './../util/gameCodeGenerator';
import _ from 'underscore';

let code = '';
let players = {};

const handle = (io, socket) => {
  socket.on('BROADCAST', (data) => {
    console.log(`[${code}] server sent broadcast of:`);
    console.log(data);
    io.to(code).emit(data['type'], data);
  });

  socket.on('WHISPER', (data) => {
    console.log(`[${code}] server sent whisper of:`);
    console.log(data);
    io.to(data['id']).emit(data['type'], data);
  });
};

export function handleServer (io, socket) {
  // io is the io server
  // socket is a player socket
  code = getNewCode();
  socket.emit('SET GAMECODE', {code});
  socket.join(code);

  handle(io, socket);
}

export function reconnectServer (io, socket, c) {
  code = c;
  socket.join(code);

  handle(io, socket);
}

function PlayerFactory(name, id, host) {
  let self = {
    name,
    id,
    host
  };

  return self;
}

function validName(name) {
  if(name.length < 1 || name.length > 10) {
    return false;
  }

  let result = true;
  _.each(players, (p) => {
    if(name === p.name) {
      result = false;
    }
  });

  return result;
}

function noHost() {
  let result = true;
  _.each(players, (p) => {
    if(p.host) {
      result = false;
    }
  });

  return result;
}
