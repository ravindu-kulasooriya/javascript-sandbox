// alert can only be used to display a message to the user
alert("A message");

//confirm has 2 buttons. Ok and Cancel. Ok returns true and Cancel returns False
let boolean = confirm("Ok is True \n Cancel is False"); // \n is line break

// prompt can be used to take String input from users. It provides the user an input field and 2 buttons (Ok and Cancel)
let answer = prompt("Please enter a valid answer");

// IMPORTANT: All 3 of these functions are provided by Web APIs (Browser). They are not part of JS itself. So they won't work in Node.