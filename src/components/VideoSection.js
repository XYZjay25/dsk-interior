export default function VideoSection() {

    return `

<section class="video-section section">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                OUR WORK PROCESS

            </span>

            <h2 class="section-title">

                Watch Our

                <span>Interior Finishing Process</span>

            </h2>

            <p class="section-description">

                Setiap proyek dikerjakan dengan ketelitian tinggi oleh tim profesional
                DSK Interior, mulai dari proses produksi hingga tahap finishing untuk
                menghasilkan interior yang berkualitas dan tahan lama.

            </p>

        </div>

        <div class="video-section__wrapper">

            <video

                autoplay

                muted

                loop

                playsinline

                controls

                preload="metadata">

                <source
                    src="/videos/interior.mp4"
                    type="video/mp4">

            </video>

        </div>

        <div class="video-section__bottom">

            <div class="video-section__stat">

                <h3>

                    120+

                </h3>

                <span>

                    Interior Projects Completed

                </span>

            </div>

            <a

                href="https://wa.me/6282218625223"

                target="_blank"

                class="btn">

                Free Consultation

            </a>

        </div>

    </div>

</section>

`;

}