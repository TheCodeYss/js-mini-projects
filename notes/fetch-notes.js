// FETCH + JSON NOTES (small version)

// ---------- 1. GET: ask a server for data ----------
async function getData() {                       // async = I can use await inside
    let url = "https://geocoding-api.open-meteo.com/v1/search?name=Mumbai&count=1";

    let res = await fetch(url);       // fetch = the request (like pressing Enter in the address bar)
                                      // res = the envelope (raw reply: status + body)
    let data = await res.json();      // res.json() = open the envelope, JSON text -> JS object
    console.log(data);                // ALWAYS look at the data before using it

    console.log(data.results[0].latitude);   // results is an ARRAY [] -> use [0]
                                             // {} object -> use .name   |   [] array -> use [index]
}
// await = wait until the answer is ready (the server takes time, so fetch gives a Promise)
// Promise = "I don't have the answer yet, I will give it later" (pending -> done or error)


// ---------- 2. Same thing with .then (older style) ----------
function getDataThen() {
    fetch("https://geocoding-api.open-meteo.com/v1/search?name=Mumbai&count=1")
        .then(res => res.json())
        .then(data => console.log(data));
}

// ---------- 3. Error handling ----------
async function safeGet(url) {
    try {
        let res = await fetch(url);
        if (!res.ok) {                        // 404, 500 etc. do NOT throw by themselves
            console.log("Server error:", res.status);
            return;
        }
        let data = await res.json();
        console.log(data);
    } catch (err) {                           // network down, bad URL
        console.log("Something went wrong:", err);
    }
}

// ---------- 4. POST: SEND data to a server ----------
async function sendData() {
    let user = { name: "Rahul", age: 20 };    // a JS object

    await fetch("/users", {
        method: "POST",                                   // default is GET
        headers: { "Content-Type": "application/json" }, // tell the server: this is JSON
        body: JSON.stringify(user)                        // object -> JSON text (only text can travel)
    });
}

// ---------- 5. JSON.parse / JSON.stringify (no server needed) ----------
let user = { name: "Rahul", age: 20 };            // JS object (lives in my code)

let text = JSON.stringify(user);                  // object -> text (a string)
console.log(text);                                // {"name":"Rahul","age":20}
console.log(typeof text);                         // string

let back = JSON.parse(text);                      // text -> object
console.log(back.name);                           // Rahul

// res.json() reads the response body and parses JSON into a JavaScript value. That is why I don't write JSON.parse after fetch.
// JSON.stringify is only needed when MY JavaScript sends an object. A <form> does it by itself.