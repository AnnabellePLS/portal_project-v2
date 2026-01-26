let cardsList = document.querySelector(".cards");

let cards = [
    { title: "Cafe Project", url: "https://annabellepls.github.io/Cafe-Menu/" },
    { title: "Luigi Club", url: "https://annabellepls.github.io/Marioclub/index.html" },
    { title: "Weather and News", url: "https://annabellepls.github.io/WeatherApp/index.html" }
];

// loop
cards.map((item) => {
    
    cardsList.innerHTML += `
        <div class="card">
            <h2>${item.title}</h2>
            <a href="${item.url}" target="_blank">Check it out!</a>
        </div>
    `;
});
