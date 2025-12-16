const btn = document.querySelector('#flpBtn');
const output = document.querySelector('#output');

function flipCoin() {
    const options = ["Heads", "Tails"];
    const result = options[Math.floor(Math.random() * options.length)];

    output.style.transform = "rotateY(360deg)";
    output.textContent = result;

    setTimeout(() => {
        output.style.transform = "rotateY(0deg)";
    }, 400);
}

btn.addEventListener('click', flipCoin);
