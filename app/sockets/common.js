import {handleServer, reconnectServer} from './server';
import {handleClient} from './client'

export function handleCommon (io) {
  io.on('connection', (socket) => {
    console.log('Got a connection. brb checking who it is');
    socket.emit('hello?');

    socket.on('hello, i am a server!', (data) => {
      // this does nothing. i just thought it'd be funny
      socket.emit('nice to meet you, server!');
      console.log('Connection is a server... gonna give it a nametag');

      // this sets up server socket handler stuff
      handleServer(io, socket);
    });

    socket.on('hi, i was just here', (data) => {
      console.log(`Server with code ${data.code} just returned...`);

      reconnectServer(io, socket, data['code']);
    });

    socket.on('hello, i am a player!', (data) => {
      // this also does nothing. but it's fun to think of computers talking
      // to each other, isn't it?!
      socket.emit('nice to meet you, player!');
      console.log('Connection is client... gonna wait for it to speak');

      // this sets up client socket handler stuff
      handleClient(io, socket);
    });

    socket.on('LOG', (data) => {
      console.log('Got LOG request:');
      console.log(data);
    });
  });

  console.log('Handlers initialized');
}
