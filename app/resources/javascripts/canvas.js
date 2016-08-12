const TL = "#AA0000"; //red
const BL = "#AAAA00"; //yellow
const TR = "#0000AA"; //blue
const BR = "#00AA00"; //green
const C  = "#00AAAA";

const VERTICAL_SIZE = 0.5;
const HORIZONTAL_SIZE = 0.3;
let y1;
let x1;
let x2;
let width;
let height;
let inverse;
let upside = window.orientation == 90;

let realTL = TL;
let realBL = BL;
let realTR = TR;
let realBR = BR;
let realC = C;
export let ControllerChangeCharacter = (slug) => {
  // redraw a background given the character
  realTL = TL;
  realBL = BL;
  realTR = TR;
  realBR = BR;
  realC = C;

  if(slug === 'hotdog' || slug === 'mango' || slug === 'chip') {
    realBL = TL; // full red on left side
    realTR = BR; // full green on other
  }
}

// no jquery on this page
// it wouldn't really matter, at all, but i want to be able to lift
// the controller out, independently of the rest of the app's dependencies
var canvas = document.getElementById('canvas'),
  ctx = canvas.getContext('2d');

export let ControllerDraw = () => {
  window.addEventListener('resize', resizeCanvas, false);

  // FOR IOS SAFARI
  window.addEventListener('orientationchange', function () {
    upside = window.orientation == 90;
    resizeCanvas();
  }, true);

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    inverse = width < height;
    if(inverse) {
      [width, height] = [height, width];
    }

    y1 = height * VERTICAL_SIZE;
    x1 = width * HORIZONTAL_SIZE;
    x2 = width * (1 - HORIZONTAL_SIZE);

    draw(); 
  }
  resizeCanvas();


  function draw() {
    let rect = (xi, yi, xf, yf) => {
      if(!inverse) {
        if(upside) {
          ctx.fillRect(width - xi, height - yi, -1 * xf, -1 * yf);
        } else {
          ctx.fillRect(xi, yi, xf, yf);
        }
      } else {
        ctx.fillRect(yi, window.innerHeight - xi, yf, -1 * xf);
      }
    }

    ctx.fillStyle = realTL;
    rect(0, 0, x1, y1);

    ctx.fillStyle = realBL;
    rect(0, y1, x1, height);

    ctx.fillStyle = realC;
    rect(x1, 0, x2, height);

    ctx.fillStyle = realTR;
    rect(x2, 0, width, y1);

    ctx.fillStyle = realBR;
    rect(x2, y1, width, height);
  }
}

export let GetAction = (x, y) => {
  ctx.fillStyle = '#000000';
  ctx.fillRect(x, y, 5, 5);

  if(inverse) {
    [x, y] = [width - y, x];
  } else if(upside) {
    [x, y] = [width - x, height - y];
  }


  let left = x <= x1;
  let right = x >= x2;
  let up = y <= y1;
  let down = y >= y1;
  let center = !left && !right;
  let topLeft = up && left;
  let bottomLeft = down && left;
  let topRight = up && right;
  let bottomRight = down && right;

  return {left, right, up, down, center,
    topLeft, bottomLeft, topRight, bottomRight};
}
