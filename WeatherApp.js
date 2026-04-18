
/*  let showbtn = document.getElementById("showbtn");
let closebtn = document.getElementById("closebtn");
let popup = document.querySelector(".popup");
let subp = document.getElementById("sub-p");


showbtn.addEventListener("click", () => {
    popup.style.display = "block";
    showbtn.style.display = "none";
    document.body.style.backgroundColor = "#9EA9B1";
    subp.style.display = "none";
});


closebtn.addEventListener("click", () => {
    popup.style.display = "none";
    showbtn.style.display = "block";
    document.body.style.backgroundColor = "#09dbd450";
    subp.style.display = "block";
});  */

const input=document.querySelector(".input-box");
const searchBtn=document.getElementById("searchBtn");
const weatherImg=document.querySelector(".weather-img");
const temperature=document.querySelector(".temperature");
const description=document.querySelector(".description");
const humidity=document.getElementById("humidity");
const windSpeed=document.getElementById("wind-speed");

const location_not_found=document.querySelector(".location-not-found");
const weather_body=document.querySelector(".weather-body");

async function checkWeather(city){
    const api_key="758036df080f0ab55f8250543babb3d3";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`

    const weather_data=await fetch(`${url}`).then(response =>response.json());

    if(weather_data.cod==404){
        location_not_found.style.display="flex";
        weather_body.style.display="none";
        console.log("error");
        return;
    }
    location_not_found.style.display="none";
    weather_body.style.display="flex";
     temperature.innerHTML=`${Math.round (weather_data.main.temp-273.15)}°C`;

     description.innerHTML=`${weather_data.weather[0].description}`;

     humidity.innerHTML=`${weather_data.main.humidity}%`;
     windSpeed.innerHTML=`${weather_data.wind.speed}Km/H`;

     switch(weather_data.weather[0].main){
        case 'Clouds':
            weatherImg.src="Weather_images/cloud.png";
            break;

        case 'Clear':
            weatherImg.src="Weather_images/clear.png";
            break;
        case 'Rain':
            weatherImg.src="Weather_images/rain.png";
            break;
        case 'Mist':
            weatherImg.src="Weather_images/mist.png";
            break;
        case 'Snow':
            weatherImg.src="Weather_images/snow.png";
            break;
     }


   


}
searchBtn.addEventListener('click',()=>{
    checkWeather(input.value);
});
