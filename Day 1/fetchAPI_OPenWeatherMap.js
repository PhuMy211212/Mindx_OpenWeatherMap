const API_KEY = "1784eaf8809167746afc4bed5cc5ae92";

const cityInput = document.getElementById("cityInput");

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){
        getWeather(cityInput.value);
    }

});

async function getWeather(city){

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("city").textContent =
            data.name;

        document.getElementById("temp").textContent =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            `${data.main.humidity}%`;

        document.getElementById("wind").textContent =
            `${data.wind.speed} m/s`;

    }
    catch(error){

        alert("City not found!");

    }
    {tsParticles}
const weather = data.weather[0].main;

const adviceList =
document.getElementById("adviceList");

let advice = [];
if(weather === "Clear"){

    advice = [
        "🧴 Wear sunscreen",
        "🧢 Bring a hat",
        "💧 Drink plenty of water"
    ];

}
else if(weather === "Rain"){

    advice = [
        "☔ Bring an umbrella",
        "🧥 Wear a raincoat",
        "👟 Watch out for slippery roads"
    ];

}
else if(weather === "Clouds"){

    advice = [
        "🌤 Nice weather for a walk",
        "📷 Great day for photos",
        "😎 Comfortable outdoor conditions"
    ];

}
else if(weather === "Snow"){

    advice = [
        "🧣 Wear warm clothes",
        "🧤 Use gloves",
        "⚠️ Be careful on icy roads"
    ];

}
else{

    advice = [
        "🌎 Check local weather updates",
        "😊 Have a great day"
    ];

}
adviceList.innerHTML = "";

advice.forEach(item => {

    adviceList.innerHTML +=
    `<li>${item}</li>`;

});
}
const data = await response.json();
const weather = data.weather[0].main;

document.body.classList.remove(
    "sunny",
    "rainy",
    "night"
);

if(weather === "Rain" || weather === "Drizzle"){
    document.body.classList.add("rainy");
}
else if(data.weather[0].icon.includes("n")){
    document.body.classList.add("night");
}
else{
    document.body.classList.add("sunny");
}
const adviceList =
document.getElementById("adviceList");

let advice = [];
switch(weather){

    case "Clear":
        advice = [
            "🧴 Wear sunscreen",
            "💧 Drink more water",
            "🕶 Bring sunglasses"
        ];
        break;

    case "Rain":
        advice = [
            "☔ Bring an umbrella",
            "🧥 Wear a raincoat",
            "⚠ Be careful on slippery roads"
        ];
        break;

    case "Clouds":
        advice = [
            "🌤 Great weather for walking",
            "📸 Nice day for photos",
            "😌 Comfortable outdoor conditions"
        ];
        break;

    case "Thunderstorm":
        advice = [
            "⛈ Stay indoors if possible",
            "⚡ Avoid open areas",
            "🔌 Unplug sensitive electronics"
        ];
        break;

    default:
        advice = [
            "😊 Have a great day",
            "🌎 Check local weather updates"
        ];
}
adviceList.innerHTML = "";

advice.forEach(item => {

    const li =
    document.createElement("li");

    li.textContent = item;

    adviceList.appendChild(li);

});
console.log(data.weather[0].main);
console.log(data.weather[0].icon);