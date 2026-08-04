const projects = [
    {
        id: 1,
        image: "/images/portfolio/portfolio-1.jpeg",
        title: "Luxury Kitchen Set",
        category: "Kitchen Set"
    },
    {
        id: 2,
        image: "/images/portfolio/portfolio-2.jpeg",
        title: "Modern Bedroom",
        category: "Bedroom"
    },
    {
        id: 3,
        image: "/images/portfolio/portfolio-3.jpeg",
        title: "Executive Office",
        category: "Office"
    },
    {
        id: 4,
        image: "/images/portfolio/portfolio-4.jpeg",
        title: "Elegant Living Room",
        category: "Living Room"
    },
    {
        id: 5,
        image: "/images/portfolio/portfolio-5.jpeg",
        title: "Cafe Interior",
        category: "Commercial"
    },
    {
        id: 6,
        image: "/images/portfolio/portfolio-6.jpeg",
        title: "Luxury Residence",
        category: "Residential"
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
</section>

`;

}