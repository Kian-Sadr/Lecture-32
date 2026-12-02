const express = require('express');
const http = require('http');
//Import Websocket Server tools
const { WebSocketServer } = require("ws");
const app = express();

const web_files = express.static("public");
app.use(web_files);

//Create server for site and websockets here

function broadcastStatus() {
//This function is called on a routine basis
//It is used to check/update the number of devices with a websocket connection
//  open to the server
//Finish it
}

websocket.on('connection', (socket) => {
    //Create a function to control how the server handles each websocket
    //  connecting client
});

server.listen(process.env.PORT || 3000, function() {
    console.log("Listening on port 3000...");
});