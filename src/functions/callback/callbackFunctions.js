// Callback functions are functions that are passed to other functions as parameters to be executed at the end of that function

function firstFunction(params, callback) {
    // do Stuff
    callback();
}

// This is called a Callback hell
firstFunction(param, function () {
    secondFunction(param, function () {
        thirdFunction(param, function () {
            // And so on
        })
    })
});

// This is why Promises were invented