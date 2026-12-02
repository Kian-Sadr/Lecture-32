//Create a "url" variable for our site's url
var output = document.getElementById("message");
var l_b = document.getElementById("l_b");
var r_b = document.getElementById("r_b");
var game_area = document.getElementById("g_area");
let change_seen = false;
//Can put references to WebSocket in a function, so it only runs if/when PvP game is being played
//OR can use modules (lecture 20) to hold game logic, and have two different .js
//    files for computer battle without a websocket, & one for PvP with a websocket
let websocket = new WebSocket(url);

websocket.onmessage = (event) => {
   //Define what the websocket does when it gets a message
};


//Set of three functions for handling button click functionality
//In other words, this is where the game play logic goes
//If no effect is in place, will add an effect for 2 sec, before letting the effect fade
function click_done(b_id, class_choice){
   b_id.classList.remove(class_choice);
   change_seen = false;
}
function other_click(b_id){
   user_click(b_id, false);
}
function user_click(b_id, curr_player=true){
   //Only make a change if no other change is in progress,
   //    or if the site is not properly connected
   //INCOMPLETE- add conditional check
   change_seen = true;
   let class_choice = curr_player == true ? "clicked" : "opp_clicked";

   b_id.classList.add(class_choice);
   if (curr_player) {
      //Send a message for every player action, reporting what action they take
      //If the game is not always multiplayer, modify the conditional to only
      //    run this report-to-socket statement when it is a PvP game
      //INCOMPLETE- send Websocket message
   }
   setTimeout(() => click_done(b_id, class_choice), 2000);
}
