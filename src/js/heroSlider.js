const heroImages = [
    "/images/hero/hero-1.png",
    "/images/hero/hero-2.png",
    "/images/hero/hero-3.png",
    "/images/hero/hero-4.png"
];

export default function heroSlider() {

    const slides = document.querySelectorAll(".hero__slide");
    const preview = document.querySelector(".hero__preview-image img");

    if (!slides.length) return;

    let current = 0;

    function changeSlide(index){

        slides.forEach(slide=>{

            slide.classList.remove("hero__slide--active");

        });

        slides[index].classList.add("hero__slide--active");

        if(preview){

            preview.style.opacity = 0;

            setTimeout(()=>{

                preview.src = heroImages[index];

                preview.style.opacity = 1;

            },250);

        }

    }

    changeSlide(current);

    setInterval(()=>{

        current++;

        if(current >= slides.length){

            current = 0;

        }

        changeSlide(current);

    },7000);

}