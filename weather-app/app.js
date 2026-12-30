let input = document.querySelector("input");
let btn = document.querySelector("button");
let result = document.querySelector("#result")

btn.addEventListener("click", () => {
    let val = input.value.trim();
    result.innerText = "Loading...";
    getWeather(val);
});


async function getWeather(city) {

    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
    let res = await fetch(url);
    let data = await res.json();
    console.log(data);



    if (!data.results) {
        result.innerText = "City not found";
        return;
    }

    console.log(data.results[0].latitude);
    console.log(data.results[0].longitude);

    let lat = data.results[0].latitude;
    let lon = data.results[0].longitude;

    let url2 = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    let res2 = await fetch(url2);
    let data2 = await res2.json();

    console.log(data2);
    let temp = data2.current_weather.temperature;
    result.innerText = `${city}: ${temp}°C`;


}


