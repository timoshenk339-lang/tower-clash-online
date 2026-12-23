const express = require('express');
const http = require('http');
const { PeerServer } = require('peer');

const app = express();
const server = http.createServer(app);

app.get('/health', (_req, res) => res.status(200).send('TOWER CLASH server is running'));
app.use(express.static(__dirname));

PeerServer({
  server,
  path: '/peerjs',
  proxied: true
});

const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => {
  console.log(`TOWER CLASH listening on port ${port}`);
});
