function getWeather(){
console.log("in get weather function");
const city = document.getElementById("city").value;
console.log("in get weather function :  "+city);

if(city === ""){
alert("Enter city name");
return;
}

// show loader
const loader = document.getElementById("loader");

if (loader) {
  loader.classList.remove("hidden");
}
document.getElementById("weather-result").innerHTML = "";

fetch("weather.php?city="+city)
.then(response => response.json())
.then(data => {

  console.log("data", data);

  const loader = document.getElementById("loader");
  if (loader) loader.classList.add("hidden");

  if (!data || !data.current) {
    document.getElementById("weather-result").innerHTML = "City not found";
    return;
  }

  const temp = data.current.temp_c;
  const weather = data.current.condition.text;
  const icon = data.current.condition.icon;
  const humidity = data.current.humidity;
  const wind = data.current.wind_kph;

  changeBackground(weather);

  document.getElementById("weather-result").innerHTML = `
    <h2>${data.location.name}</h2>
    <img src="https:${icon}">
    <p>🌡 Temperature: ${temp} °C</p>
    <p>☁ Weather: ${weather}</p>
    <p>💧 Humidity: ${humidity}%</p>
    <p>🌬 Wind: ${wind} kph</p>
  `;
})
.catch(() => {
const loader = document.getElementById("loader");

if (loader) {
loader.classList.add("hidden"); // hide loader on error
}
document.getElementById("weather-result").innerHTML="Error fetching data";
});

}

// 🌈 Dynamic Background
function changeBackground(weather){

const body = document.body;

if(weather.includes("Sunny") || weather.includes("Clear")){
body.style.background = "linear-gradient(135deg,#fbbf24,#f59e0b)";
}
else if(weather.includes("Cloud")){
body.style.background = "linear-gradient(135deg,#6b7280,#374151)";
}
else if(weather.includes("Rain")){
body.style.background = "linear-gradient(135deg,#0ea5e9,#1e3a8a)";
}
else{
body.style.background = "linear-gradient(135deg,#0b0f1a,#111827,#020617)";
}

}