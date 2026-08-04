export default function galleryLightbox() {

    const galleryImages = document.querySelectorAll(".portfolio-detail__gallery img");

    if (!galleryImages.length) return;

    const lightbox = document.createElement("div");

    lightbox.className = "gallery-lightbox";

    lightbox.innerHTML = `

        <button class="gallery-lightbox__close">

            ✕

        </button>

        <img>

    `;

    document.body.appendChild(lightbox);

    const image = lightbox.querySelector("img");

    const close = lightbox.querySelector(".gallery-lightbox__close");

    galleryImages.forEach(img=>{

        img.addEventListener("click",()=>{

            image.src = img.src;

            lightbox.classList.add("gallery-lightbox--show");

        });

    });

    close.addEventListener("click",()=>{

        lightbox.classList.remove("gallery-lightbox--show");

    });

    lightbox.addEventListener("click",(e)=>{

        if(e.target===lightbox){

            lightbox.classList.remove("gallery-lightbox--show");

        }

    });

}