import "./css/main.css";
import App from "./app";
import heroSlider from "./js/heroSlider";
import navbar from "./js/navbar";
import scrollProgress from "./js/scrollProgress";
import animation from "./js/animation";
import contactForm from "./js/contact";
import portfolioModal from "./js/portfolio";
import galleryLightbox from "./js/gallery";
const app = document.querySelector("#app");

app.innerHTML = App();

document.addEventListener("DOMContentLoaded", () => {

    navbar();

    heroSlider();

    animation();

    scrollProgress();

    contactForm();

    portfolioModal();

    galleryLightbox();

});