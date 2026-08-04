export default function ProjectTemplate(project) {

    return `

<section class="project-hero">

    <div class="container">

        <div class="project-hero__content">

            <span class="project-hero__category">

                ${project.category}

            </span>

            <h1>

                ${project.title}

            </h1>

            <p>

                ${project.description}

            </p>

        </div>

    </div>

</section>


<section class="project-gallery section">

    <div class="container">

        <div class="project-gallery__grid">

            ${project.images.map(image => `

                <img
                    src="${image}"
                    alt="${project.title}"
                    loading="lazy">

            `).join("")}

        </div>

    </div>

</section>


<section class="project-detail section">

    <div class="container">

        <div class="project-detail__grid">

            <div>

                <h3>

                    Project Overview

                </h3>

                <p>

                    ${project.overview}

                </p>

            </div>

            <div class="project-detail__card">

                <ul>

                    <li>

                        <strong>Location</strong>

                        <span>${project.location}</span>

                    </li>

                    <li>

                        <strong>Category</strong>

                        <span>${project.category}</span>

                    </li>

                    <li>

                        <strong>Style</strong>

                        <span>${project.style}</span>

                    </li>

                    <li>

                        <strong>Material</strong>

                        <span>${project.material}</span>

                    </li>

                    <li>

                        <strong>Status</strong>

                        <span>${project.status}</span>

                    </li>

                </ul>

            </div>

        </div>

    </div>

</section>


<section class="project-video section">

    <div class="container">

        <video
            autoplay
            muted
            loop
            playsinline
            controls>

            <source
                src="${project.video}"
                type="video/mp4">

        </video>

    </div>

</section>


<section class="project-cta section">

    <div class="container">

        <h2>

            Ready To Build Your Dream Interior?

        </h2>

        <p>

            Contact DSK Interior today for a free consultation.

        </p>

        <a

            href="https://wa.me/6282218625223"

            target="_blank"

            class="btn">

            Free Consultation

        </a>

    </div>

</section>

`;

}