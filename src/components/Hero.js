const heroImages = [

    "/images/hero/hero-1.png",
    "/images/hero/hero-2.png",
    "/images/hero/hero-3.png",
    "/images/hero/hero-4.png"

];

export default function Hero(){

    return `

<section class="hero" id="home">

    <div class="container">

        <div class="hero__grid">

            <!-- ===================================
                 LEFT CONTENT
            ==================================== -->

            <div class="hero__content reveal">

                <span class="hero__eyebrow">

                    LUXURY INTERIOR STUDIO

                </span>

                <h1 class="hero__title">

                    Crafting Spaces

                    <span>

                        Beyond Expectations

                    </span>

                </h1>

                <p class="hero__description">

                    DSK INTERIOR menghadirkan solusi desain interior
                    modern yang memadukan estetika, fungsi, dan kualitas
                    pengerjaan premium untuk hunian maupun ruang komersial.

                </p>

                <div class="hero__buttons">

                    <a
                        href="#portfolio"
                        class="btn">

                        Explore Portfolio

                    </a>

                    <a
    href="https://wa.me/6282218625223?text=Halo%20DSK%20Interior,%20saya%20melihat%20website%20Anda%20dan%20ingin%20berkonsultasi%20mengenai%20jasa%20desain%20interior."
    target="_blank"
    rel="noopener noreferrer"
    class="btn btn--outline">

    Free Consultation

</a>

                </div>

                <div class="hero__stats">

                    <div class="hero__stat">

                        <strong>

                            120+

                        </strong>

                        <span>

                            Projects

                        </span>

                    </div>

                    <div class="hero__stat">

                        <strong>

                            98%

                        </strong>

                        <span>

                            Client Satisfaction

                        </span>

                    </div>

                    <div class="hero__stat">

                        <strong>

                            6+

                        </strong>

                        <span>

                            Years Experience

                        </span>

                    </div>

                    <div class="hero__stat">

                        <strong>

                            50+

                        </strong>

                        <span>

                            Design Concepts

                        </span>

                    </div>

                </div>

            </div>

            <!-- ===================================
                 RIGHT VISUAL
            ==================================== -->

            <div class="hero__media reveal reveal--right">

                <div class="hero__slider">                    ${heroImages.map((image, index) => `

                        <div class="hero__slide ${index === 0 ? "hero__slide--active" : ""}">

                            <img
                                src="${image}"
                                alt="DSK Interior Project ${index + 1}"
                                loading="${index === 0 ? "eager" : "lazy"}"
                                decoding="async"
                            >

                        </div>

                    `).join("")}

                </div>

                <!-- ===================================
                     PREMIUM BADGE
                ==================================== -->

                <div class="hero__badge">

                    <div class="hero__badge-icon">

                        ★★★★★

                    </div>

                    <div class="hero__badge-content">

                        <strong>

                            Trusted Interior Studio

                        </strong>

                        <span>

                            More than 50 completed projects

                        </span>

                    </div>

                </div>

                <!-- ===================================
                     SLIDER INDICATOR
                ==================================== -->

                <div class="hero__indicator">

                    ${heroImages.map((_, index) => `

                        <button
                            class="hero__dot ${index === 0 ? "hero__dot--active" : ""}"
                            data-slide="${index}"
                            aria-label="Go to slide ${index + 1}">

                        </button>

                    `).join("")}

                </div>

            </div>

        </div>

    </div>

    <!-- ===================================
         SCROLL DOWN
    ==================================== -->

    <a
        href="#about"
        class="hero__scroll"
        aria-label="Scroll to About">

        <span class="hero__scroll-line"></span>

        <span class="hero__scroll-text">

            Scroll Down

        </span>

    </a></section>

`;

}