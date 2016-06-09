/* eslint no-console: 0 */

/* IMPORTS */
import express from 'express';
import webpack from 'webpack';
import hbs from 'express-hbs';

import devConfig from './webpack.config.js';
import prodConfig from './webpack.production.config.js';
import mainRouter from './app/routes/main.js';

/* CONSTANTS */
const isDeveloping = process.env.NODE_ENV !== 'production';
const config = isDeveloping ? devConfig : prodConfig;
const port = isDeveloping ? 3000 : process.env.PORT;
const app = express();

/* CONFIG */
app.use(express.static(__dirname + '/app/public'));
app.engine('hbs', hbs.express4({
  partialsDir: __dirname + '/app/views/partials',
  layoutsDir: __dirname + '/app/views/layouts',
  defaultLayout: __dirname + '/app/views/layouts/main'
}));
app.set('view engine', 'hbs');
app.set('views', __dirname + '/app/views');


/* SCRIPT */
webpack(config, function(err, stats) {
  if(err) console.error(err);

  app.use('/', mainRouter);

  app.get('*', function response(req, res) {
    res.render('404');
  });
});

app.listen(port, '0.0.0.0', function onStart(err) {
  if (err) console.error(err);
  console.info(`==> Listening on port ${port}.`);
});
