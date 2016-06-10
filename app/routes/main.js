/* IMPORTS */
import express from 'express';
import Moniker from 'moniker';
import _ from 'underscore';

import characters from './../game/characters';
import levels from './../game/levels';

/* CONSTANTS */
const router = express.Router();
let names = Moniker.generator([Moniker.adjective, Moniker.noun], {
  maxSize: 5
});

let randomName = () => _.map(names.choose().split('-'),
                                (n) => n.charAt(0).toUpperCase() + n.slice(1)
                              ).join('');


/* SCRIPT */
router.get('/', function(req, res) {
  res.render('index', {randomName, characters, levels});
});


/* EXPORT */
export default router;
