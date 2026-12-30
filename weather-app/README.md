# Weather App
 
A small JavaScript app. Type a city and see its current temperature.
 
It uses two free APIs from [Open-Meteo](https://open-meteo.com) (no API key needed):
 
1. **Geocoding API**: city name -> latitude and longitude
2. **Forecast API**: latitude and longitude -> current temperature
 
## How it works
 
```
User types city
   -> button click (addEventListener)
   -> getWeather(city)                 (async function)
   -> fetch geocoding API              -> latitude, longitude
   -> fetch forecast API               -> temperature
   -> show it on the page              (innerText)
```
 
## What I practiced
 
- `fetch`, `async/await`, `res.json()`
- Reading nested JSON from an API (`data.results[0].latitude`: an array inside an object)
- Template literals to build URLs
- Handling "city not found" before using the data
- `console.log` at every step to see what the data looks like
 
## My notes
 
1. JSON is text. A JavaScript object is what I use in code.
2. `fetch` sends the request. The response has a body (JSON text).
3. `res.json()` turns the body into an object.
4. `JSON.stringify` turns an object into text, needed when I send an object with `fetch`.
5. Browser -> Server -> Database, and back.
 
## How to run
 
Open `index.html` in a browser.
 
## Next improvements
 
- Add `try/catch` for network errors
- Show humidity and wind speed
- Style the page with flexbox
 

More fetch and JSON notes: [notes/fetch-notes.js](../notes/fetch-notes.js)