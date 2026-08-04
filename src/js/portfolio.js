const projectData = {

    1: {

        title: "Luxury Kitchen Set",

        category: "Kitchen Set",

        image: "/images/portfolio/portfolio-1.jpeg",

        description:
            "Kitchen Set premium dengan konsep Modern Luxury menggunakan material berkualitas tinggi dan finishing yang rapi untuk menciptakan ruang memasak yang elegan dan nyaman.",

        location: "Bandung",

        style: "Modern Luxury",

        material: "HPL Taco",

        status: "Completed",

        video: "/videos/kitchen-set.mp4",

        gallery: [

            "/images/portfolio/portfolio-1.jpeg",

            "/images/portfolio/portfolio-1.jpeg",

            "/images/portfolio/portfolio-1.jpeg",

            "/images/portfolio/portfolio-1.jpeg"

        ]

    },

    2: {

        title: "Modern Bedroom",

        category: "Bedroom",

        image: "/images/portfolio/portfolio-2.jpeg",

        description:
            "Bedroom modern dengan desain minimalis yang mengutamakan kenyamanan dan estetika.",

        location: "Bandung",

        style: "Modern",

        material: "Multiplek + HPL",

        status: "Completed",

        video: "",

        gallery: [

            "/images/portfolio/portfolio-2.jpeg"

        ]

    },

    3: {

        title: "Executive Office",

        category: "Office",

        image: "/images/portfolio/portfolio-3.jpeg",

        description:
            "Interior kantor modern dengan desain profesional.",

        location: "Bandung",

        style: "Modern Office",

        material: "HPL",

        status: "Completed",

        video: "",

        gallery: [

            "/images/portfolio/portfolio-3.jpeg"

        ]

    },

    4: {

        title: "Elegant Living Room",

        category: "Living Room",

        image: "/images/portfolio/portfolio-4.jpeg",

        description:
            "Living room elegan dengan nuansa hangat.",

        location: "Bandung",

        style: "Luxury",

        material: "Premium",

        status: "Completed",

        video: "",

        gallery: [

            "/images/portfolio/portfolio-4.jpeg"

        ]

    },

    5: {

        title: "Cafe Interior",

        category: "Commercial",

        image: "/images/portfolio/portfolio-5.jpeg",

        description:
            "Interior cafe modern dengan konsep industrial.",

        location: "Bandung",

        style: "Industrial",

        material: "Custom",

        status: "Completed",

        video: "",

        gallery: [

            "/images/portfolio/portfolio-5.jpeg"

        ]

    },

    6: {

        title: "Luxury Residence",

        category: "Residential",

        image: "/images/portfolio/portfolio-6.jpeg",

        description:
            "Interior rumah mewah dengan sentuhan modern luxury.",

        location: "Bandung",

        style: "Modern Luxury",

        material: "Premium",

        status: "Completed",

        video: "",

        gallery: [

            "/images/portfolio/portfolio-6.jpeg"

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

    ${
        project.video
            ? `
            <div class="portfolio-detail__video">

                <h3>

                    Video Finishing

                </h3>

                <video
                    controls
                    autoplay
                    muted
                    loop
                    playsinline>

                    <source
                        src="${project.video}"
                        type="video/mp4">

                </video>

            </div>
            `
            : ""
    }

    <div class="portfolio-detail__gallery-wrapper">

        <h3>

            Project Gallery

        </h3>

        <div class="portfolio-detail__gallery">

            ${project.gallery
                .map(image => `
                    <img
                        src="${image}"
                        alt="${project.title}">
                `)
                .join("")}

        </div>

    </div>

</div>

`;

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