# Food (that) Fights Waiter

## Get it... Waiter is another word for SERVER...

### But this game has to do with FOOD!

This is the Node server that handles the communication layer of Food that
Fights. An Express server serves webpages to phones and other devices acting
as controllers, and then a Socket.IO server takes over to handle the realtime
communication between those webpages and the Unity game client. The project is
written in ES6.

The waiter also uses Electron to package the entire server into single
executable files for execution on Mac, PC, and Linux, though it is entirely
capable of running on its own without the Electron layer.


### Running (without Electron)

To run without Electron, you'll need Webpack to transpile the front-end. Just
do `npm install -g webpack && webpack`. That should handle the whole building
process. Then, `npm install` will install dependencies and `npm start` will
start the server.


### Running (with Electron)

You'll need to have run `webpack` and `npm install` before you can package the
app with Electron, so make sure that's done first. Then
`npm install -g electron electron-packager` will give you everything you need
to package the server. Obviously you don't need the global packages if you
don't want them, but the rest of the instructions assume you've got these
installed with `-g`. Running `package.sh` will package the waiter for all major
platforms and architectures, while `package-darwin.sh` will purely package for
64-bit OSX.


## Change log

See CHANGELOG.md
