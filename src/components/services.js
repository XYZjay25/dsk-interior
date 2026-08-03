const services = [
    {
        title: "Kitchen Set",
        desc: "Modern kitchen with premium materials."
    },
    {
        title: "Bedroom",
        desc: "Comfortable bedroom designed for relaxation."
    },
    {
        title: "Office",
        desc: "Professional workspace with elegant aesthetics."
    },
    {
        title: "Living Room",
        desc: "Warm and luxurious family gathering space."
    },
    {
        title: "Cafe & Commercial",
        desc: "Interior concepts that strengthen your brand."
    },
    {
        title: "Renovation",
        desc: "Transform existing spaces into something extraordinary."
    }
];

export default function Services() {

    return `

<section class="services section" id="services">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                OUR SERVICES

            </span>

            <h2 class="section-title">

                Design Solutions

                <span>For Every Space</span>

            </h2>

        </div>

        <div class="services__grid">

            ${services.map(service => `

                <article class="services__card">

                    <div class="services__icon">

                        ✦

                    </div>

                    <h3>

                        ${service.title}

                    </h3>

                    <p>

                        ${service.desc}

                    </p>

                </article>

            `).join("")}

        </div>

    </div>

</section>

`;

}