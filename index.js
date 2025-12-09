const quotes = [
    "Believe you can and you're halfway there.",
    "Do one thing everyday that scares you.",
    "Success is not final, failure is not fatal",
    "Dream big and dare to fail",
    "The best way to predict the future is to create it."
];

const quote = document.getElementById("quote");
const btn = document.getElementById("btn");

 async function getQuote() {
        quote.style.opacity = 0;
        quote.innerText = "Loading...";

    // const res = await fetch("https://api.quotable.io/random");
    const res = await fetch("https://dummyjson.com/quotes/random")

    const data = await res.json();
    setTimeout(()=> {
        quote.innerText = data.quote;
        quote.style.opacity = 1;
    }, 200);

 }


// function getQuote() {
//     quote.style.opacity = 0;
//     setTimeout(() => {

//         let random = Math.floor(Math.random() * quotes.length);
//         quote.innerText = quotes[random];
//         quote.style.opacity=1;
//     }, 200);

// }

//change quotes when button is clicked

btn.addEventListener("click", getQuote);

getQuote();
