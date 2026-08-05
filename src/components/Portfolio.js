const projects = [

    {
        id: 1,
        image: "/images/portfolio/kitchen/cover.jpeg",
        title: "Luxury Kitchen Set",
        category: "Kitchen Set",

        gallery: [
            "/images/portfolio/kitchen/1.jpeg",
            "/images/portfolio/kitchen/2.jpeg",
            "/images/portfolio/kitchen/3.jpeg",
            "/images/portfolio/kitchen/4.jpeg",
            "/images/portfolio/kitchen/5.jpeg",
            "/images/portfolio/kitchen/6.jpeg"
        ]
    },

    {
        id: 2,
        image: "/images/portfolio/bedroom/cover.jpeg",
        title: "Modern Bedroom",
        category: "Bedroom",

        gallery: [
            "/images/portfolio/bedroom/1.jpeg",
            "/images/portfolio/bedroom/2.jpeg",
            "/images/portfolio/bedroom/3.jpeg",
            "/images/portfolio/bedroom/4.jpeg",
            "/images/portfolio/bedroom/5.jpeg"
        ]
    },

    {
        id: 3,
        image: "/images/portfolio/office/cover.jpeg",
        title: "Executive Office",
        category: "Office",

        gallery: [
            "/images/portfolio/office/1.png",
            "/images/portfolio/office/2.png",
            "/images/portfolio/office/3.png"
        ]
    },

    {
        id: 4,
        image: "/images/portfolio/living-room/cover.jpeg",
        title: "Elegant Living Room",
        category: "Living Room",

        gallery: [
            "/images/portfolio/living-room/1.jpeg",
            "/images/portfolio/living-room/2.jpeg",
            "/images/portfolio/living-room/3.jpeg",
            "/images/portfolio/living-room/4.jpeg",
            "/images/portfolio/living-room/5.jpeg",
            "/images/portfolio/living-room/6.jpeg"
        ]
    },

    {
        id: 5,
        image: "/images/portfolio/cafe/cover.jpeg",
        title: "Cafe Interior",
        category: "Commercial",

        gallery: [
            "/images/portfolio/cafe/1.jpeg",
            "/images/portfolio/cafe/2.jpeg",
            "/images/portfolio/cafe/3.jpeg",
            "/images/portfolio/cafe/4.jpeg"
        ]
    },

    {
        id: 6,
        image: "/images/portfolio/residence/cover.jpeg",
        title: "Luxury Residence",
        category: "Residential",

        gallery: [
            "/images/portfolio/residence/1.jpeg",
            "/images/portfolio/residence/2.jpeg",
            "/images/portfolio/residence/3.jpeg",
            "/images/portfolio/residence/4.jpeg",
            "/images/portfolio/residence/5.jpeg"
        ]
    }

];

export default function Portfolio() {

    return `

<section class="portfolio section" id="portfolio">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                FEATURED PROJECTS

            </span>

            <h2 class="section-title">

                Selected Works

                <span>That Define Our Quality</span>

            </h2>

        </div>

        <div class="portfolio__grid">

            ${projects.map(project => `

                <article class="portfolio__card">

                    <img
                        src="${project.image}"
                        alt="${project.title}"
                    >

                    <div class="portfolio__overlay">

                        <span>

                            ${project.category}

                        </span>

                        <h3>

                            ${project.title}

                        </h3>

                        <button
    class="portfolio__button portfolio__view"
    data-project="${project.id}">

    View Project →

</button>

                    </div>

                </article>

            `).join("")}

        </div>

    </div>
<div class="portfolio-modal">

    <div class="portfolio-modal__overlay"></div>

    <div class="portfolio-modal__content">

        <button
            class="portfolio-modal__close">

            ✕

        </button>

        <div id="portfolio-detail">

        </div>

    </div>

</div>
<div class="image-viewer">

    <div class="image-viewer__overlay"></div>

    <button class="image-viewer__close">

        ✕

    </button>

    <button class="image-viewer__prev">

        ❮

    </button>

    <img
        class="image-viewer__image"
        src=""
        alt="Gallery">

    <button class="image-viewer__next">

        ❯

    </button>

</div>
</section>

`;

}