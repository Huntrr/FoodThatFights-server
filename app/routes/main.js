/* IMPORTS */
import express from 'express';

/* CONSTANTS */
const router = express.Router();


/* SCRIPT */
router.get('/', function(req, res) {
  res.render('index');
});


/* EXPORT */
export default router;
