let form = document.querySelector("form");
let username = document.querySelector("#userName");
let useremail = document.querySelector("#userEmail");
let userbio = document.querySelector("#userBio");
let userUrl = document.querySelector("#imgUrl");

let userManager = {
    users: [],
    init: function () {
        form.addEventListener("submit", this.submitRes.bind(this));
    },
    submitRes: function (e){
        e.preventDefault();
        this.adduser();
    },
    adduser: function () {
        this.users.push({ 
        username: username.value,
        useremail: useremail.value,
        userbio: userbio.value,
        userUrl: userUrl.value,
        });
        form.reset();
        this.detailsincard();
    },
    detailsincard: function () {
document.querySelector(".cards-sec").innerHTML = "";
        this.users.forEach(function (user) {
            // card div
let card = document.createElement("div");
card.className = "card";

// img section
let imgSec = document.createElement("div");
imgSec.className = "img-sec";

// image
let img = document.createElement("img");
img.src = user.userUrl;
img.alt =  "";

// heading
let title = document.createElement("h4");
title.textContent = user.username;

// paragraph
let para = document.createElement("p");
para.textContent = user.userbio;

// structure banana
imgSec.appendChild(img);
card.appendChild(imgSec);
card.appendChild(title);
card.appendChild(para);

// page par add karna
document.querySelector(".cards-sec").appendChild(card);

        })
    },
    removeUser: function () {},
}
userManager.init();