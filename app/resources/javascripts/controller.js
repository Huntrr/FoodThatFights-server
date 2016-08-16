import {GetAction, rerender} from './canvas.js';
import {SendUpdate} from './networker.js';
import _ from 'underscore';

const debug = false;

let state = {};

let mouseDown = false;
let len = 0;
let can = document.getElementById("canvas");
let canX = [];
let canY = [];


can.addEventListener("mousedown", () => {
  mouseDown = true;
  mouseXY();
}, false);
document.body.addEventListener("mouseup", () => {
  mouseDown = false;
  mouseXY();
  update(mergeActions());
}, false);
can.addEventListener("mousemove", mouseXY, false);

can.addEventListener("touchstart", () => {
  mouseDown = true;
  touchXY();
}, false);
can.addEventListener("touchend", touchUp, false);
document.body.addEventListener("touchcancel", touchUp, false);
can.addEventListener("touchmove", touchXY, false);

function touchUp(e) {
  if (!e)
    e = event;

  len = e.targetTouches.length;
  mouseDown = len > 0;
  update(mergeActions());
}

function mouseXY(e) {
  if(mouseDown) {
    if (!e)
      e = event;
    canX[0] = e.pageX - can.offsetLeft;
    canY[0] = e.pageY - can.offsetTop;
    len = 1;
    update(mergeActions());
  }
}

function touchXY(e) {
  if (!e)
    e = event;

  e.preventDefault();
  len = e.targetTouches.length;
  for (let i = 0; i < len; i++) {
    canX[i] = e.targetTouches[i].pageX - can.offsetLeft;
    canY[i] = e.targetTouches[i].pageY - can.offsetTop;
  }

  update(mergeActions());
}


function mergeActions() {
  let up = false;
  let down = false;
  let left = false;
  let right = false;
  let center = false;
  let topLeft = false;
  let bottomLeft = false;
  let topRight = false;
  let bottomRight = false;

  for(let i = 0; i < len; i++) {
    let action = GetAction(canX[i], canY[i]);

    up = up || action.up;
    down = down || action.down;
    left = left || action.left;
    right = right || action.right;
    center = center || action.center;
    topLeft = topLeft || action.topLeft;
    bottomLeft = bottomLeft || action.bottomLeft;
    topRight = topRight || action.topRight;
    bottomRight = bottomRight || action.bottomRight;
    
  }

  return {left, right, up, down, center,
    topLeft, bottomLeft, topRight, bottomRight};
}

window.addEventListener('deviceorientation', function(eventData) {
  // gamma is the left-to-right tilt in degrees, where right is positive
  let tiltLR = eventData.gamma;

  // beta is the front-to-back tilt in degrees, where front is positive
  let tiltFB = eventData.beta;

  // alpha is the compass direction the device is facing in degrees
  let dir = eventData.alpha

  update({
    tiltLR,
    tiltFB,
    dir
  });
}, false);


window.addEventListener('devicemotion', (eventData) => {

  // Grab the acceleration from the results
  let acceleration = eventData.acceleration;
  // has .x,.y,.z

  // Grab the rotation rate from the results
  let rotation = eventData.rotationRate;
  // has .alpha,.beta,.gamma

  // // Grab the refresh interval from the results
  let interval = eventData.interval;

  update({
    acceleration,
    rotation,
    interval
  });
}, false);


let c, ctx;
if(debug) {
  c = document.getElementById("canvas");
  ctx = c.getContext("2d");
}

let update = (data) => {
  state = _.extend({}, state, data);
  
  window.dispatchEvent(new Event('resize'));
  if(debug) {
    ctx.fillStyle="#000000";
    ctx.font = "10px Arial";
    if(state.topLeft !== null) {
      ctx.fillText(`regions: ${state.topLeft ? "TL," : ""} ${state.topRight ? "TR," : ""} ${state.bottomRight ? "BR," : ""}, ${state.bottomLeft ? "BL," : ""}, ${state.center ? "C" : ""}`, 10, window.innerHeight / 2);
    }

    if(state.tiltLR) {
      ctx.fillText(`(LR, FB, dir) = (${Math.floor(state.tiltLR)}, ${Math.floor(state.tiltFB)}, ${Math.floor(state.dir)})`, 10, window.innerHeight / 2 + 20);
    }
    if(state.acceleration) {
      ctx.fillText(`(x, y, z) accel = (${Math.floor(state.acceleration.x)}, ${Math.floor(state.acceleration.y)}, ${Math.floor(state.acceleration.z)})`, 10, window.innerHeight / 2 + 40);
    }

    if(state.rotation) {
      ctx.fillText(`(a, b, c) rotate = (${Math.floor(state.rotation.alpha)}, ${Math.floor(state.rotation.beta)}, ${Math.floor(state.rotation.gamma)})`, 10, window.innerHeight / 2 + 60);
    }

    if(state.interval) {
      ctx.fillText(`interval = ${state.interval}`, 10, window.innerHeight / 2 + 80);
    }
  }

  let revisedState = state;
  if(state.acceleration) {
    revisedState.acceleration = {
      x: state.acceleration.x,
      y: state.acceleration.y,
      z: state.acceleration.z
    };
  }
  if(state.rotation) {
    revisedState.rotation = {
      alpha: state.rotation.alpha,
      beta: state.rotation.beta,
      gamma: state.rotation.gamma
    };
  }

  SendUpdate(revisedState);
}


export default function(socket) {
  // i don't think i need to do anything here;
}
