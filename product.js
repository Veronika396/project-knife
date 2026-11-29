const cardMult = document.getElementById("card-multitools");
const cardClassics = document.getElementById("card-classics");
const cardForAHike = document.getElementById("card-for-a-hike");
const cardPromotions = document.getElementById("card-promotions");

fetch('./knife-products.json')
    .then(response => response.json())
    .then(mass => {
        mass.slice(7, 11).forEach(element => {
            cardMult.innerHTML += `
            <div class="cards-sections">
            <div id="knifes-cards" class = "card-multitools">
              <img src="${element.image}">
              <p class="brand-multitools">${element.name}</p>
              <div class="first-part">
                <p>${element.brand}</p>
                <p>${element.descriptionShort}</p>
              </div>
              <div class="second-part">
                <div class="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                </div>
             </div>
              <div class="price-part">
                <p class="price-multitools">${element.priceFormatted}</p>
                <i class="bi bi-heart"></i>
              </div>
              <button class="cart-multitools">
                До кошика
                <i class="bi bi-cart3"></i>
              </button>
            </div>
            </div>`
        });

        mass.slice(11, 15).forEach(element => {
            cardClassics.innerHTML += `
            <div class="cards-sections">
                <div id="knifes-cards" class = "card-classics">
              <img src="${element.image}">
              <p class="brand-classics">${element.name}</p>
              <div class="first-part">
                <p>${element.brand}</p>
                <p>${element.descriptionShort}</p>
              </div>
              <div class="second-part">
                <div class="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                </div>
             </div>
              <div class="price-part">
                <p class="price-classics">${element.priceFormatted}</p>
                <i class="bi bi-heart"></i>
              </div>
              <button class="cart-classics">
                До кошика
                <i class="bi bi-cart3"></i>
              </button>
            </div>
            </div>
            `;
        });
        
        mass.slice(19, 23).forEach(element => {
            cardForAHike.innerHTML += `
            <div class="cards-sections">
                <div id="knifes-cards" class = "card-for-a-hike">
              <img src="${element.image}">
              <p class="brand-for-a-hike">${element.name}</p>
              <div class="first-part">
                <p>${element.brand}</p>
                <p>${element.descriptionShort}</p>
              </div>
              <div class="second-part">
                <div class="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                </div>
             </div>
              <div class="price-part">
                <p class="price-for-a-hike">${element.priceFormatted}</p>
                <i class="bi bi-heart"></i>
              </div>
              <button class="cart-for-a-hike">
                До кошика
                <i class="bi bi-cart3"></i>
              </button>
            </div>
            </div>`;
        });

        mass.slice(26, 30).forEach(element => {
            cardPromotions.innerHTML += `
            <div class="cards-sections">
                <div id="knifes-cards" class = "card-promotions">
              <img src="${element.image}">
              <p class="brand-promotions">${element.name}</p>
              <div class="first-part">
                <p>${element.brand}</p>
                <p>${element.descriptionShort}</p>
              </div>
              <div class="second-part">
                <div class="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                </div>
             </div>
              <div class="price-part">
                <p class="price-promotions">${element.priceFormatted}</p>
                <i class="bi bi-heart"></i>
              </div>
              <button class="cart-promotions">
                До кошика
                <i class="bi bi-cart3"></i>
              </button>
            </div>
            </div>`;
        });
    })