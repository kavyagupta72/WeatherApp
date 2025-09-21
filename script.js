const apiKey = "12d75dfb6084d7761ae35c50bede22f9"
    const apiURL = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q="
    const searchBox = document.querySelector(".search input");
    const searchbtn = document.querySelector(".search button");      
    const weatherIcon = document.querySelector(".weathericon") 
    async function checkWeather(city) {
        const response = await fetch(apiURL + city + `&appId=${apiKey}`);
        var data = await response.json();
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " kmph";
        if(data.weather[0].main == "Clouds"){
            weatherIcon.src = "images/windy.jpeg";
        }
        else if(data.weather[0].main == "Rain"){
            weatherIcon.src = "images/stormy.jpeg";
        }
        else if(data.weather[0].main == "Clear"){
            weatherIcon.src = "images/sunny.jpeg";
        }
        else if(data.weather[0].main == "Drizzle"){
            weatherIcon.src = "images/snowy.jpeg";
        }
        else if(data.weather[0].main == "Mist"){
            weatherIcon.src = "images/breezy.jpeg";
        }
        document.querySelector(".weather").style.display = "block";
    }
    searchbtn.addEventListener("click",()=>{
        checkWeather(searchBox.value);
    })
    