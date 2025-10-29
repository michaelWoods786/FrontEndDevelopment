const button = document.getElementById("clickBtn");
const forecastButton = document.getElementById("7dayForeCast");
const message = document.getElementById("message");
const searchButton = document.getElementById("searchButton");
const searchBar = document.getElementById("searchInput");
const getWeatherCard= document.getElementById("weather");
const getForecast = document.getElementById("forecast");



console.log(clickBtn);

async function insertTempTime(temperature, time, day){
   
   console.log("------------------------");
   console.log("THIS IS DAY");
   console.log(day);
   console.log("THIS IS TIME");
   console.log(time);
   console.log("THIS SI DAY");
   console.log(temp);
     console.log("------------------------");
   const dayf = (day + 1).toString();
    console.log("IS IT NULL  ");
    
    console.log("weather" + dayf);
    console.log(getForecast.querySelector("#weather" + dayf)== null);

    if (day + 1 <= 7){
    
    console.log("ENTERED FOR DAT" + day);

    getForecast.querySelector("#weather" + dayf).querySelector("#time" + dayf).textContent = time;
    getForecast.querySelector("#temp" + dayf).textContent = temperature +  "°C"; 

}

}


console.log("HELOO");

async function getWeather(city, hourly){
    
if (city != "" && hourly == false){
    

    console.log("RETRIEVING RESULTS");

    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m" );
    const myfinal =await  res.json();
    //console.log("RETURNING MYFINAL");
    return myfinal.current;

  }

else if (city != "" && hourly == true){
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m" );
    const myfinal =await  res.json();
    //console.log("RETURNING MYFINAL");
    return myfinal.hourly;






}
else{
return null;
}

}




button.addEventListener("click", () => {
message.textContent = "Button clicked";
}
);



searchButton.addEventListener("click", async() =>{
    console.log("YOU HAVE CLICKED THE BUTTON");
    console.log(searchBar.value);


    city = searchBar.value;
    const myResult = await getWeather(city, false);
    console.log("THIS SI MY RESULT");
    console.log(myResult);
    console.log(myResult.time);
    console.log(myResult.temperature_2m);

    if (myResult != null){
    
    getWeatherCard.querySelector("#time").textContent = myResult.time;
    getWeatherCard.querySelector("#temp").textContent = myResult.temperature_2m + "°C";
    getWeatherCard.classList.remove("hidden");
    getWeatherCard.classList.add("visible");


    }
})




forecastButton.addEventListener("click", async() =>{
    console.log("YOU HAVE CLICKED THE BUTTON");
    console.log(searchBar.value);
    city = searchBar.value;

    const myResult = await getWeather(city, true);
    console.log("THIS IS THE RESULT");
    console.log(myResult);
    console.log("THSI S THE PARSED RESPONSE");
  
    

    console.log(myResult.temperatures_2m)
    console.log("LENGTH OF TEMPERATURES BEFORE");
    console.log(myResult.temperature_2m.length)


    const temperatures = myResult.temperature_2m.filter( (x, i ) => {
    	return ( ((i+1) % 24 === 0 || i === 1))
    });
    

    const times = myResult.time.filter( (x, i ) => {
    	return ( ((i+1) % 24 === 0 || i === 1))
	
    });



    console.log("THI SIS TEMP:");
    console.log(temperatures.length);

    console.log("THIS IS times:");
    console.log(times.length);



    for (let i = 0; i < temperatures.length; i++){
    ( insertTempTime(temperatures[i], times[i], i));
    }
    getForecast.classList.remove("hidden");
    getForecast.classList.add("visible");
    
})


