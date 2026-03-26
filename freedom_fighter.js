document.addEventListener("DOMContentLoaded", () => {
    let pictures = document.getElementById("pics");
    let fav_pictures = document.getElementById("favorites");
    let actions = document.getElementById("actions");

})
let pic_count = Array.from(pictures);
let total_pics = pic_count.length;
let count = 0;

pictures.style.width = "150px";
pictures.style.height = "150px";
pictures.addEventListener("click", () => moveToFavourites(pictures));


let confirmation = document.createElement("div");
confirmation.id = "Confirmed";
confirmation.style.color = "darkgreen";
confirmation.style.fontWeight = "bold";
confirmation.style.margin = "10px";

let counter = document.createElement("div");
counter.id = "Counter";
counter.style.color = "darkblue";
counter.style.margin = "10px";

actions.parentNode.appendChild(Confirmed);
actions.parentNode.appendChild(Counter);

function moveToFavourites(pictures) {
    if (pictures.moved === "true") return;
    pictures.style.border = "3px solid green";
    fav_pictures.appendChild(pictures);

    if (count === pic_count) {
      confirmation.textContent = "All images have been selected!";
    }
}
//practice questions please :(



