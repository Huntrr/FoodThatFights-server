import _ from 'underscore';

// this is a placeholder adapter for something real
// like a mongodb instance that can assign/manage gamecodes
const MIN_CODE_LENGTH = 1;

let codes = [];
let servers = {};
const isCodeInUse = _.partial(_.contains, codes);

const alphanumeric = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const randAlphanumeric = (length) => {
  let result = '';
  for(let i = 0; i < length; i++) {
    result += alphanumeric[Math.floor(Math.random() * alphanumeric.length)];
  }

  return result;
}


export function releaseCode(code) {
  codes = _.without(codes, code);
}

export function getNewCode(id) {
  let code;
  let length = MIN_CODE_LENGTH;
  do {
    code = randAlphanumeric(length);
    length++;
  } while(isCodeInUse(code));

  codes.push(code);
  servers[code] = id;
  return code;
}

export const isValidCode = isCodeInUse;

export function getServerId(code) {
  return servers[code];
}

export function setServerId(code, id) {
  servers[code] = id;
}
