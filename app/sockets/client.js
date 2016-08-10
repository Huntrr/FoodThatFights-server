import {isValidCode, getServerId} from './../util/gameCodeGenerator';

let code = '';

export function handleClient (io, socket) {
  // io is the io server
  // socket is a player socket
  socket.on('JOIN CODE', (data) => {
    data['code'] = data['code'].toUpperCase();
    console.log(`user trying to join room ${data.code}`);
    if(isValidCode(data['code'])) {
      code = data['code'];
      socket.emit('JOIN ACCEPT', {code});
      socket.join(code);
      io.to(code).emit('ADD PLAYER', {
        name: data['name'],
        color: data['color'],
        id: socket.id
      });
    } else {
      socket.emit('ERROR', {message: 'Invalid game code'});
    }
  });

  socket.on('BROADCAST', (data) => {
    console.log(`[${code}] client ${socket.id} sent broadcast of:`);
    console.log(data);
    data['id'] = socket.id;
    io.to(code).emit(data['type'], data);
  });

  socket.on('WHISPER', (data) => {
    //console.log(`[${code}] client ${socket.id} sent whisper of:`);
    //console.log(data);
    data['id'] = socket.id;
    io.to(getServerId(code)).emit(data['type'], data);
  });
  
  socket.on('WEBRTC SIGNAL', (data) => {
    console.log(`[${code}] Got WEBRTC SIGNAL from client ${socket.id}, forwarding to server`);
    data['id'] = socket.id;
    io.to(getServerId(code)).emit('WEBRTC SIGNAL', data);
  });

  socket.on('disconnect', () => {
    console.log(`Got disconnect, sending DEL PLAYER ${socket.id}`);
    io.to(code).emit('DEL PLAYER', {id: socket.id});
  });
}
