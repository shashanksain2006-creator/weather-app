const API_KEY = "YOUR_API_KEY";

const cityInput = document.querySelector("#search-city");
const form = document.querySelector("form");

const weatherBox = document.querySelector("#fetched-data-box");

const historyBox = document.querySelector("#searched-cities-box");

const clearBtn = document.querySelector("#clear-history");

let searchHistory =
JSON.parse(localStorage.getItem("weatherSearchHistory")) || [];

updateHistory();

async function getWeather(city){

    if(city.trim()==="") return;

    weatherBox.innerHTML="<p class='placeholder'>Loading...</p>";

    try{

        const response=await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

        if(!response.ok){

            throw new Error("City not found");
        }

        const data=await response.json();

        weatherBox.innerHTML=`

<div class="weather-grid">

<div class="info">
<h2>City</h2>
<p>${data.name}</p>
</div>

<div class="info">
<h2>Temperature</h2>
<p>${Math.round(data.main.temp)}°C</p>
</div>

<div class="info">
<h2>Feels Like</h2>
<p>${Math.round(data.main.feels_like)}°C</p>
</div>

<div class="info">
<h2>Humidity</h2>
<p>${data.main.humidity}%</p>
</div>

<div class="info">
<h2>Weather</h2>
<p>${data.weather[0].main}</p>
</div>

<div class="info">
<h2>Wind</h2>
<p>${data.wind.speed} m/s</p>
</div>

<div class="info">
<h2>Pressure</h2>
<p>${data.main.pressure} hPa</p>
</div>

<div class="info">
<h2>Country</h2>
<p>${data.sys.country}</p>
</div>

</div>

`;

        if(!searchHistory.includes(data.name)){

            searchHistory.unshift(data.name);

            if(searchHistory.length>8){

                searchHistory.pop();
            }

            localStorage.setItem(
                "weatherSearchHistory",
                JSON.stringify(searchHistory)
            );

            updateHistory();
        }

    }

    catch(error){

        weatherBox.innerHTML=
        `<p class="error">${error.message}</p>`;
    }

}

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    getWeather(cityInput.value);

    cityInput.value="";
});

function updateHistory(){

    historyBox.innerHTML="";

    if(searchHistory.length===0){

        historyBox.innerHTML="<p>No Search History</p>";

        return;
    }

    searchHistory.forEach(city=>{

        const div=document.createElement("div");

        div.className="history-item";

        div.innerText=city;

        div.onclick=()=>{

            cityInput.value=city;

            getWeather(city);
        }

        historyBox.appendChild(div);

    });

}

clearBtn.addEventListener("click",()=>{

    searchHistory=[];

    localStorage.removeItem("weatherSearchHistory");

    updateHistory();

});