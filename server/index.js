const http = require('http');
const { WebSocketServer } = require('ws');
const url = require('url');
const { v4: uuidv4 } = require('uuid');
const { type } = require('os');

const server = http.createServer();
const wss = new WebSocketServer({ server });
const PORT = 8000;

const connections = {};
const users = {};
const BroadcastUsers=()=>{
  Object.keys(connections).forEach(uuid=>{
    const connection=connections[uuid];
    const message=JSON.stringify(users)
    connection.send(message);
  })
}
const handleMessage = (bytes, userId) => {
    const message = JSON.parse(bytes.toString());
    console.log(`Received message from user ${users[userId]?.username}:`, message);
    const user = users[userId];
    user.state = message
    BroadcastUsers();
    console.log(`${user.username} updated their state:${JSON.stringify(user.state)}`)
};

const handleClose = (userId) => {
  console.log(`User ${users[userId]?.username || userId} disconnected.`);
  delete connections[userId];
  delete users[userId];
  // BroadcastUsers();
};

wss.on("connection", (connection, request) => {
  const { username } = url.parse(request.url, true).query;
  const userId = uuidv4();

  console.log(`New connection from user: ${username} with ID: ${userId}`);

  connections[userId] = connection;
  users[userId] = {
    username,
    state: {},
  };

  connection.on("message", (message) => handleMessage(message, userId));
  connection.on("close", () => handleClose(userId));
});

server.listen(PORT, () => {
  console.log(`✅ Server is listening on port ${PORT}`);
});
