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
                    class="footer__logo"
                >

                <p class="footer__description">

                    DSK INTERIOR menghadirkan solusi interior modern,
                    elegan, dan fungsional untuk hunian maupun ruang
                    komersial dengan kualitas pengerjaan terbaik.

                </p>

            </div>

            <!-- MENU -->

            <div class="footer__column">

                <h3>Quick Links</h3>

                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#portfolio">Portfolio</a>
                <a href="#contact">Contact</a>

            </div>

            <!-- SERVICES -->

            <div class="footer__column">

                <h3>Services</h3>

                <a href="#">Kitchen Set</a>
                <a href="#">Bedroom</a>
                <a href="#">Office</a>
                <a href="#">Living Room</a>
                <a href="#">Renovation</a>

            </div>

            <!-- CONTACT -->

            <div class="footer__column">

                <h3>Contact</h3>

                <p>Banjaran, Bandung, Jawa Barat</p>

                <p>+62 822-1862-5223</p>

                <p>dskinterior@gmail.com</p>

            </div>

        </div>

        <div class="footer__bottom">

            <p>

                © ${year} DSK INTERIOR. All Rights Reserved.

            </p>

        </div>

    </div>

</footer>

`;

}