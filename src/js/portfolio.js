const projectData = {

    1: {

    title: "Luxury Kitchen Set",

    category: "Kitchen Set",

    image: "/images/portfolio/kitchen/cover.jpeg",

    description:
        "Kitchen Set premium dengan konsep Modern Luxury menggunakan material berkualitas tinggi dan finishing yang rapi untuk menciptakan ruang memasak yang elegan dan nyaman.",

    location: "Bandung",

    style: "Modern Luxury",

    material: "HPL Taco",

    status: "Completed",

    gallery: [

        "/images/portfolio/kitchen/1.jpeg",

        "/images/portfolio/kitchen/2.jpeg",

        "/images/portfolio/kitchen/3.jpeg",

        "/images/portfolio/kitchen/4.jpeg",

        "/images/portfolio/kitchen/5.jpeg",

        "/images/portfolio/kitchen/6.jpeg"

    ]

},

    2: {

        title: "Modern Bedroom",

        category: "Bedroom",

        image: "/images/portfolio/bedroom/cover.jpeg",

        description:
            "Bedroom modern dengan desain minimalis yang mengutamakan kenyamanan dan estetika.",

        location: "Bandung",

        style: "Modern",

        material: "Multiplek + HPL",

        status: "Completed",

gallery: [

    "/images/portfolio/bedroom/1.jpeg",

    "/images/portfolio/bedroom/2.jpeg",

    "/images/portfolio/bedroom/3.jpeg",

    "/images/portfolio/bedroom/4.jpeg",

    "/images/portfolio/bedroom/5.jpeg",


]

    },

    3: {

        title: "Executive Office",

        category: "Office",

        image: "/images/portfolio/office/cover.jpeg",

        description:
            "Interior kantor modern dengan desain profesional.",

        location: "Bandung",

        style: "Modern Office",

        material: "HPL",

        status: "Completed",

gallery: [

    "/images/portfolio/office/1.png",

    "/images/portfolio/office/2.png",

    "/images/portfolio/office/3.png",



]

    },

    4: {

        title: "Elegant Living Room",

        category: "Living Room",

        image: "/images/portfolio/living-room/cover.jpeg",

        description:
            "Living room elegan dengan nuansa hangat.",

        location: "Bandung",

        style: "Luxury",

        material: "Premium",

        status: "Completed",

gallery: [

    "/images/portfolio/living-room/1.jpeg",

    "/images/portfolio/living-room/2.jpeg",

    "/images/portfolio/living-room/3.jpeg",

    "/images/portfolio/living-room/4.jpeg",

    "/images/portfolio/living-room/5.jpeg",

    "/images/portfolio/living-room/6.jpeg"

]

    },

    5: {

        title: "Cafe Interior",

        category: "Commercial",

        image: "/images/portfolio/cafe/cover.jpeg",

        description:
            "Interior cafe modern dengan konsep industrial.",

        location: "Bandung",

        style: "Industrial",

        material: "Custom",

        status: "Completed",



        gallery: [

            "/images/portfolio/cafe/1.jpeg",
            "/images/portfolio/cafe/2.jpeg",
            "/images/portfolio/cafe/3.jpeg",
            "/images/portfolio/cafe/4.jpeg",

        ]

    },

    6: {

        title: "Luxury Residence",

        category: "Residential",

        image: "/images/portfolio/residence/cover.jpeg",

        description:
            "Interior rumah mewah dengan sentuhan modern luxury.",

        location: "Bandung",

        style: "Modern Luxury",

        material: "Premium",

        status: "Completed",



        gallery: [

            "/images/portfolio/residence/1.jpeg",

            "/images/portfolio/residence/2.jpeg",

            "/images/portfolio/residence/3.jpeg",

            "/images/portfolio/residence/4.jpeg",

            "/images/portfolio/residence/5.jpeg",

        ]

    }

};

export default function portfolioModal() {

    const modal = document.querySelector(".portfolio-modal");

    if (!modal) return;

    const overlay = modal.querySelector(".portfolio-modal__overlay");

    const closeBtn = modal.querySelector(".portfolio-modal__close");

    const detail = document.querySelector("#portfolio-detail");

    const buttons = document.querySelectorAll(".portfolio__view");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const project = projectData[button.dataset.project];

            detail.innerHTML = `

<div class="portfolio-detail">

    <div class="portfolio-detail__top">

        <div class="portfolio-detail__left">

            <img
                id="portfolioHero"
                class="portfolio-detail__hero"
                src="${project.image}"
                alt="${project.title}">

        </div>

        <div class="portfolio-detail__right">

            <span class="portfolio-detail__category">

                ${project.category}

            </span>

            <h2>

                ${project.title}

            </h2>

            <p>

                ${project.description}

            </p>

            <div class="portfolio-detail__info">

                <div>

                    <strong>Location</strong>

                    <span>${project.location}</span>

                </div>

                <div>

                    <strong>Style</strong>

                    <span>${project.style}</span>

                </div>

                <div>

                    <strong>Material</strong>

                    <span>${project.material}</span>

                </div>

                <div>

                    <strong>Status</strong>

                    <span>${project.status}</span>

                </div>

            </div>

            <a

                href="https://wa.me/6282218625223"

                target="_blank"

                class="btn">

                Free Consultation

            </a>

        </div>

    </div>



    <div class="portfolio-detail__gallery-wrapper">

        <h3>

            Project Gallery

        </h3>

        <div class="portfolio-detail__gallery">

            ${project.gallery.map(image => `

                <img
                    class="portfolio-thumb"
                    src="${image}"
                    data-image="${image}"
                    alt="${project.title}">

            `).join("")}

        </div>

    </div>

</div>

`;
const hero = detail.querySelector("#portfolioHero");

const thumbs = detail.querySelectorAll(".portfolio-thumb");

if (thumbs.length) {

    thumbs[0].classList.add("active");

}

thumbs.forEach((thumb) => {

    thumb.addEventListener("click", () => {

        hero.src = thumb.dataset.image;

        thumbs.forEach(t => t.classList.remove("active"));

        thumb.classList.add("active");

    });

});

// =====================
// IMAGE VIEWER
// =====================

const viewer = document.querySelector(".image-viewer");

const viewerImage = viewer.querySelector(".image-viewer__image");

const viewerOverlay = viewer.querySelector(".image-viewer__overlay");

const viewerClose = viewer.querySelector(".image-viewer__close");

const viewerPrev = viewer.querySelector(".image-viewer__prev");

const viewerNext = viewer.querySelector(".image-viewer__next");

let currentIndex = 0;

hero.addEventListener("click", () => {

    currentIndex = project.gallery.indexOf(hero.src.replace(window.location.origin, ""));

    if(currentIndex < 0){

        currentIndex = 0;

    }

    viewerImage.src = project.gallery[currentIndex];

    viewer.classList.add("image-viewer--show");

    document.body.style.overflow = "hidden";

});

function closeViewer(){

    viewer.classList.remove("image-viewer--show");

    document.body.style.overflow = "";

}

viewerNext.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= project.gallery.length){

        currentIndex = 0;

    }

    viewerImage.src = project.gallery[currentIndex];

});

viewerPrev.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = project.gallery.length - 1;

    }

    changeViewerImage(project.gallery[currentIndex]);

    function changeViewerImage(src){

    viewerImage.classList.add("is-changing");

    setTimeout(()=>{

        viewerImage.src = src;

        viewerImage.classList.remove("is-changing");

    },180);

}

let touchStartX = 0;

let touchEndX = 0;

viewerImage.addEventListener("touchstart",(e)=>{

    touchStartX = e.changedTouches[0].screenX;

});

viewerImage.addEventListener("touchend",(e)=>{

    touchEndX = e.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe(){

    const distance = touchStartX - touchEndX;

    if(Math.abs(distance) < 50){

        return;

    }

    if(distance > 0){

        viewerNext.click();

    }else{

        viewerPrev.click();

    }

}

});

viewerOverlay.addEventListener("click", closeViewer);

viewerClose.addEventListener("click", closeViewer);

modal.classList.add("portfolio-modal--show");

document.body.classList.add("portfolio-open");

        });

    });

    function closeModal() {

        modal.classList.remove("portfolio-modal--show");

        document.body.classList.remove("portfolio-open");

    }

    overlay.addEventListener("click", closeModal);

    closeBtn.addEventListener("click", closeModal);

}