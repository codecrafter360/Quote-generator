let quotes = [

   "Success comes from consistency.",

   "Believe in yourself.",

   "Small steps matter.",

   "Stay focused and keep learning.",

   "Dream big and work hard."

];


function generateQuote(){

   let randomIndex = Math.floor(Math.random() * quotes.length);

   document.getElementById("quote").innerHTML = quotes[randomIndex];

}