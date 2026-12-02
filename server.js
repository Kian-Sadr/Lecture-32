const express = require('express');
const http = require('http');
//Import Websocket Server tools
const { WebSocketServer } = require("ws");
const app = express();

const web_files = express.static("public");
app.use(web_files);

//Create server for site and websockets here
const server = http.createServer(app);
const websocket = new WebsocketServer({server});

function broadcastStatus() {
//This function is called on a routine basis
//It is used to check/update the number of devices with a websocket connection
//  open to the server
//Finish it
    let players = 0;
    websocket.clients.forEach((c) => {if (c.readyState === 1) {players++;}});
    // We are creating a new attribute with "players" for the message
    const msg = JSON.stringify({type: "status", players: players});
    websocket.clients.forEach((c) => {
        //If readyState is 1, it is connected. This is a feature of client object
        if (c.readyState === 1)
            {c.send(msg);}
    });
}

websocket.on('connection', (socket) => {
    //Create a function to control how the server handles each websocket
    //  connecting client
    broadcastStatus();
    socket.on('message', (data) => {
        // Forward message from any client to all other clients
        websocket.clients.forEach((client) => {
            if (client !== socket && client.readyState === 1){
                client.send(data.toString());
            }
        })
    })
    socket.on('close', broadcaastStatus);
});

server.listen(process.env.PORT || 3000, function() {
    console.log("Listening on port 3000...");
});
