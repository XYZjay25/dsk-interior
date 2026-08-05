export default function Footer() {

    const year = new Date().getFullYear();

    return `

<footer class="footer">

    <div class="container">

        <div class="footer__grid">

            <!-- COMPANY -->

            <div class="footer__company">

                <img
                    src="/images/logo/logo.png"
                    alt="DSK Interior"
                    class="footer__logo">

                <p class="footer__description">

                    DSK Interior menghadirkan solusi desain interior,
                    custom furniture, dan renovasi untuk hunian maupun
                    ruang komersial dengan kualitas pengerjaan premium
                    sejak tahun 2012.

                </p>

                <div class="footer__social">

    <a
        href="https://www.instagram.com/dsk__interior"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram">

        Instagram

    </a>

    <a
        href="https://wa.me/6282218625223"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp">

        WhatsApp

    </a>

    <a
        href="https://www.tiktok.com/@deposinarkusen1"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok">

        TikTok

    </a>

    <a
        href="https://www.facebook.com/qie.moeng"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook">

        Facebook

    </a>

</div>

            </div>

            <!-- QUICK LINKS -->

            <div class="footer__column">

                <h3>

                    Quick Links

                </h3>

                <a href="#home">Home</a>

                <a href="#about">About</a>

                <a href="#services">Services</a>

                <a href="#portfolio">Portfolio</a>

                <a href="#process">Process</a>

                <a href="#testimonials">Testimonials</a>

                <a href="#contact">Contact</a>

            </div>

            <!-- SERVICES -->

            <div class="footer__column">

                <h3>

                    Our Services

                </h3>

                <a href="#">Interior Design</a>

                <a href="#">Kitchen Set</a>

                <a href="#">Bedroom Interior</a>

                <a href="#">Office Interior</a>

                <a href="#">Custom Furniture</a>

                <a href="#">Renovation</a>

            </div>

            <!-- CONTACT -->

            <div class="footer__column">

                <h3>

                    Contact

                </h3>

                <p>

                    📍 Banjaran, Bandung, Jawa Barat

                </p>

                <p>

                    📞 +62 822-1862-5223

                </p>

                <p>

                    ✉ groupdsk82@gmail.com

                </p>

                <p>

                    🕒 Monday - Saturday

                </p>

                <p>

                    08.00 - 17.00 WIB

                </p>

            </div>

        </div>

        <div class="footer__bottom">

            <p>

                © ${year} DSK Interior. All Rights Reserved.

            </p>

            <p>

                Designed & Developed by

                <strong>

                    Kusuma Technologies

                </strong>

            </p>

        </div>

    </div>

</footer>

`;

}