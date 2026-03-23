const consoleBox = document.getElementById("consoleLog");

function log(message){
consoleBox.innerHTML += message + "<br>";
}

async function searchWeather(){

const city = document.getElementById("cityInput").value;

log("Sync Start");
log("Start fetching...");

try{

const response = await fetch(`https://wttr.in/${city}?format=j1`);

log("API Request sent");

const data = await response.json();

log("API Data received");

const temp = data.current_condition[0].temp_C;
const weather = data.current_condition[0].weatherDesc[0].value;
const humidity = data.current_condition[0].humidity;
const wind = data.current_condition[0].windspeedKmph;

document.getElementById("weatherResult").innerHTML = `
City: ${city} <br>
Temp: ${temp}°C <br>
Weather: ${weather} <br>
Humidity: ${humidity}% <br>
Wind: ${wind} km/h
`;

saveHistory(city);

log("Async Task finished");

}

catch(error){

log("Error fetching data");

}

}

function saveHistory(city){

let history = JSON.parse(localStorage.getItem("cities")) || [];

if(!history.includes(city)){
history.push(city);
localStorage.setItem("cities",JSON.stringify(history));
}

loadHistory();

}

function loadHistory(){

let history = JSON.parse(localStorage.getItem("cities")) || [];

const historyBox = document.getElementById("history");

historyBox.innerHTML="";

history.forEach(city=>{

const btn=document.createElement("span");

btn.innerText=city;

btn.onclick=()=>{

document.getElementById("cityInput").value=city;

searchWeather();

};

historyBox.appendChild(btn);

});

}

loadHistory();