import Peer from 'simple-peer';
import _ from 'underscore';

let prevState = {};
let socket = {
  emit() { console.log('not ready'); },
  on() { console.log('not ready'); }
};

const useWebRTC = Peer.WEBRTC_SUPPORT && false; //disabled for now. full support on client, no support on server
let connectedRTC = false;
let peer;

export let InitNetwork = function(s) {
  socket = s;

  if(useWebRTC) {
    let p = new Peer({ initiator: true });

    p.on('error', function (err) { console.log('[webrtc] error', err) });

    p.on('signal', function (data) {
      console.log('[webrtc] SIGNAL', JSON.stringify(data));
      socket.emit('WEBRTC SIGNAL', {signal: data});
    })

    socket.on('WEBRTC SIGNAL', (data) => {
      p.signal(data);
    });

    p.on('connect', function () {
      console.log('[webrtc] CONNECT');
      p.send('connected');
      peer = p;
      connectedRTC = true;
    })

    p.on('data', function (data) {
      console.log('data: ' + data);
    })

    p.on('close', p.destroy)
  }
}

export let SendUpdate = function(state) {
  let diff = {};

  Object.keys(state).forEach(function(key,index) {
    if(prevState[key] === null) {
      diff[key] = state[key];
    } else {
      if(typeof state[key] === 'object') {
        if(!_.isEqual(prevState[key], state[key])) {
          diff[key] = state[key];
        }
      } else if(prevState[key] !== state[key]) {
        diff[key] = state[key];
      }
    }
  });

  if(Object.keys(diff).length < 1) {
    return;
  }

  if(useWebRTC && connectedRTC && peer) {
    // zoom zoom!
    peer.send(JSON.stringify(diff));
  } else {
    socket.emit('WHISPER', {
      type: 'CONTROLLER',
      diff: diff
    });
  }

  prevState = state;
}
