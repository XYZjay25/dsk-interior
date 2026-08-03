import "./css/main.css";
import App from "./app";
import heroSlider from "./js/heroSlider";
import navbar from "./js/navbar";
import animation from "./js/animation";
import contactForm from "./js/contact";
const app = document.querySelector("#app");

app.innerHTML = App();

document.addEventListener("DOMContentLoaded", () => {

    navbar();

    heroSlider();

    animation();

    contactForm();

});