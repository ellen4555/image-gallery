const images = [
    "https://picsum.photos/id/1015/800/500",
    "https://picsum.photos/id/1025/800/500",
    "https://picsum.photos/id/1035/800/500",
    "https://picsum.photos/id/1043/800/500",
    "https://picsum.photos/id/1050/800/500",
    "https://picsum.photos/id/1069/800/500",
    "https://picsum.photos/id/1074/800/500",
    "https://picsum.photos/id/1084/800/500"
];

const gallery = document.querySelector(".gallery");
const largeImage = document.getElementById("largeImage");
const toggleBtn = document.getElementById("toggleBtn");

images.forEach(image => {

    const img = document.createElement("img");

    img.src = image;
    img.alt = "Gallery Image";

    img.addEventListener("click", () => {
        largeImage.src = image;
        largeImage.style.filter = "brightness(100%)";
        toggleBtn.textContent = "Darken";
    });

    gallery.appendChild(img);

});

largeImage.src = images[0];

toggleBtn.addEventListener("click", () => {

    if(toggleBtn.textContent === "Darken"){
        largeImage.style.filter = "brightness(40%)";
        toggleBtn.textContent = "Lighten";
    }else{
        largeImage.style.filter = "brightness(100%)";
        toggleBtn.textContent = "Darken";
    }

});