const projects = [
    {
        image: "/images/portfolio/portfolio-1.jpeg",
        title: "Luxury Kitchen Set",
        category: "Kitchen Set"
    },
    {
        image: "/images/portfolio/portfolio-2.jpeg",
        title: "Modern Bedroom",
        category: "Bedroom"
    },
    {
        image: "/images/portfolio/portfolio-3.jpeg",
        title: "Executive Office",
        category: "Office"
    },
    {
        image: "/images/portfolio/portfolio-4.jpeg",
        title: "Elegant Living Room",
        category: "Living Room"
    },
    {
        image: "/images/portfolio/portfolio-5.jpeg",
        title: "Cafe Interior",
        category: "Commercial"
    },
    {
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

                        <a href="#contact" class="portfolio__button">

                            View Project →

                        </a>

                    </div>

                </article>

            `).join("")}

        </div>

    </div>

</section>

`;

}