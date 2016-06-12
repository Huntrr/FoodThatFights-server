import _ from 'underscore';

// this is a placeholder adapter for something real
// like a mongodb instance that can assign/manage gamecodes
const CODE_LENGTH = 2;

let codes = [];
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

export function getNewCode() {
  let code;
  do {
    code = randAlphanumeric(CODE_LENGTH);
  } while(isCodeInUse(code));

  codes.push(code);
  return code;
}

export const isValidCode = isCodeInUse;
