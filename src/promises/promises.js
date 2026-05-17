// A Promise is an object that represent a future result
// It can have 3 states. Pending, Fulfilled and Rejected

const myPromise = new Promise((resolve, reject) => {
    const error = false;
    if (!error) {
        resolve("Promise resolved");
    } else {
        reject("Promise rejected: " + error);
    }
});

// console.log(myPromise); // Above is a basic Promise. This will not return the value. We need the value. So Thenables were introduced.
//
// myPromise.then(value => { // This is a Thenable. Now we get the value.
//    console.log(value);
// });

// myPromise.then(value => {
//     return value + " Thenable";
// }).then(newValue => {
//     console.log(newValue); // New value will be printed
// }).catch(error => {
//     console.log("error: ", error); // If the promise is rejected, it will be caught and handled
// })

// const myNextPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Promise resolved");
//     }, 3000);
// });
//
// myNextPromise.then(value => {
//     console.log(value);
// });
//
// myPromise.then(value => { // As expected, this gets executed before myNextPromise
//     console.log(value);
// })

// Fetch API
// const users = fetch("https://jsonplaceholder.typicode.com/users");
//
// console.log(users); // Will print Promise { <pending> } because we ask for a response that hasn't arrived yet
//
// const fetchResult = fetch("https://jsonplaceholder.typicode.com/users") // This is a promise
// .then(res => {
//     console.log(res); // This is a ReadableStream. Not data we can work with yet. So we need to turn this into JSON
//     return res.json(); // This is also a promise. Should wait
// }).then(result => {
//     console.log(result);
// });
//
// console.log(fetchResult); // Will also print Promise { <pending> }

// Thenables can get out of hand sometimes, when you need to use .then over and over again. This is why Async Await exists.

let myUsers = [];

const myAsyncFunction = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users"); // await tells to wait till the data is retrieved
    const json = await response.json(); // await here as well because this is also a promise
    myUsers.push(...json); // Spread operator
    return json;
}

const myOtherAsyncFunction = async () => { // This function also need to be async because we need to use await
    const response = await myAsyncFunction();
    console.log(myUsers);
}

myOtherAsyncFunction();

// async function myAsyncFunction() {} // This is another syntax you can use

const getDadJoke = async () => {
    const response = await fetch("https://icanhazdadjoke.com/",{
        method: "GET", // GET by default
        headers: {
            "Accept": "application/json" // Define the accepted data format
        }
    });

    const jokeJson = await response.json();
    console.log(jokeJson);
}

getDadJoke();

const myDadJoke = {
    id: 'KJmW8h3oWnb',
    joke: 'Did you hear about the scientist who was lab partners with a pot of boiling water? He had a very esteemed colleague.'
}

const postDadJoke = async (jokeObj) => { // A POST function
    const response = await fetch("https://httpbin.org/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json" // Define the content type we're sending
        },
        body: JSON.stringify(jokeObj)
    });

    const json = await response.json();
    console.log(json);
}

postDadJoke(myDadJoke);