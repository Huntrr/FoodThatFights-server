import {GetAction} from './canvas.js';

let socket = {
  emit() { console.log('not ready'); },
  on() { console.log('not ready'); }
};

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
}

function mouseXY(e) {
  if(mouseDown) {
    if (!e)
      e = event;
    canX[0] = e.pageX - can.offsetLeft;
    canY[0] = e.pageY - can.offsetTop;
    len = 1;
    console.log(mergeActions());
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
  console.log(mergeActions());
}


function mergeActions() {
  let up = false;
  let down = false;
  let left = false;
  let right = false;

  for(let i = 0; i < len; i++) {
    let action = GetAction(canX[i], canY[i]);

    up = up || action.up;
    down = down || action.down;
    left = left || action.left;
    right = right || action.right;
  }

  let center = !left && !right;
  let topLeft = up && left;
  let bottomLeft = down && left;
  let topRight = up && right;
  let bottomRight = down && right;

  return {left, right, up, down, center,
    topLeft, bottomLeft, topRight, bottomRight};
}

export default function(s) {
  socket = s;
}
