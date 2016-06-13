import {getNewCode, setServerId} from './../util/gameCodeGenerator';
import _ from 'underscore';

let code = '';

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
  code = getNewCode(socket.id);
  setServerId(code, socket.id);

  socket.emit('SET GAMECODE', {code});
  socket.join(code);

  handle(io, socket);
}

export function reconnectServer (io, socket, c) {
  code = c;
  setServerId(code, socket.id);
  socket.join(code);

  handle(io, socket);
}
