const cityInput = document.getElementById('cityInput');


const searchBtn = document.getElementById('searchBtn');

const weatherCard = document.getElementById('weatherCard');

const forecastSection = document.getElementById('forecastSection');




const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');


const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');

const description = document.getElementById('description');
const weatherIcon = document.getElementById('weatherIcon');


const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');




const windSpeed = document.getElementById('windSpeed');


const pressure = document.getElementById('pressure');


const recentList = document.getElementById('recentList');



const localWeatherData = {
    "gaza": {
        name: "Gaza, PS", temp: 28, desc: "sunny", icon: "01d", feels: 30, humidity: 65, wind: 4.5, pressure: 1012,
        forecast: [
            { day: "Tue", temp: 29, icon: "01d" },
            { day: "Wed", temp: 30, icon: "01d" },
            { day: "Thu", temp: 28, icon: "02d" },
            { day: "Fri", temp: 27, icon: "03d" },
            { day: "Sat", temp: 28, icon: "01d" }
        ]
    },
    "london": {
        name: "London, GB", temp: 15, desc: "light rain", icon: "10d", feels: 14, humidity: 80, wind: 6.2, pressure: 1008,
        forecast: [
            { day: "Tue", temp: 14, icon: "10d" },
            { day: "Wed", temp: 13, icon: "09d" },
            { day: "Thu", temp: 16, icon: "04d" },
            { day: "Fri", temp: 15, icon: "10d" },
            { day: "Sat", temp: 17, icon: "02d" }
        ]
    },
    "tokyo": {
        name: "Tokyo, JP", temp: 22, desc: "cloudy", icon: "03d", feels: 22, humidity: 55, wind: 3.1, pressure: 1015,
        forecast: [
            { day: "Tue", temp: 23, icon: "03d" },
            { day: "Wed", temp: 21, icon: "04d" },
            { day: "Thu", temp: 24, icon: "01d" },
            { day: "Fri", temp: 22, icon: "02d" },
            { day: "Sat", temp: 20, icon: "10d" }
        ]
    }
};

let recentSearches = JSON.parse(localStorage.getItem('recentCities')) || [];
displayRecentSearches();

searchBtn.addEventListener('click', function () {
    const city = cityInput.value.trim().toLowerCase();
    if (city) {
        searchWeather(city);
    }
});

function searchWeather(cityKey) {
    errorMessage.style.display = 'none';
    weatherCard.style.display = 'none';
    forecastSection.style.display = 'none';
    loading.style.display = 'block';

    setTimeout(function () {
        loading.style.display = 'none';

        if (localWeatherData[cityKey]) {
            const data = localWeatherData[cityKey];

            cityName.textContent = data.name;
            temperature.textContent = data.temp;
            description.textContent = data.desc;
            weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
            feelsLike.textContent = data.feels;
            humidity.textContent = data.humidity;
            windSpeed.textContent = data.wind;
            pressure.textContent = data.pressure;

            weatherCard.style.display = 'block';

            const forecastRow = document.getElementById('forecastRow');
            forecastRow.innerHTML = '';
            data.forecast.forEach(item => {
                forecastRow.innerHTML += `
                    <div class="forecast-item">
                        <div class="day">${item.day}</div>
                        <img class="forecast-icon" src="https://openweathermap.org/img/wn/${item.icon}.png">
                        <div class="forecast-temp">${item.temp}&deg;C</div>
                        <div class="forecast-low">${item.temp - 3}&deg;C</div>
                    </div>
                `;
            });
            forecastSection.style.display = 'block';

            saveCity(data.name);
        } else {
            errorMessage.style.display = 'block';
            errorMessage.textContent = "City not found! Try Gaza, London, or Tokyo.";
        }
    }, 400);
}

function saveCity(city) {
    if (!recentSearches.includes(city)) {
        recentSearches.unshift(city);
        if (recentSearches.length > 5) {
            recentSearches.pop();
        }
        localStorage.setItem('recentCities', JSON.stringify(recentSearches));
        displayRecentSearches();
    }
}

function displayRecentSearches() {
    recentList.innerHTML = '';
    recentSearches.forEach(city => {
        const btn = document.createElement('div');
        btn.className = 'recent-item';
        btn.textContent = city;
        btn.addEventListener('click', function () {
            cityInput.value = city.split(',')[0].toLowerCase().trim();
            searchWeather(cityInput.value);
        });
        recentList.appendChild(btn);
    });
}