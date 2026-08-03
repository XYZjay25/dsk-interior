export default function Navbar() {

    return `

<header class="navbar" id="navbar">

    <div class="container">

        <div class="navbar__wrapper">

            <!-- Logo -->

            <a href="#home" class="navbar__logo">

                <img
                    src="/images/logo/logo.png"
                    alt="DSK Interior">

            </a>

            <!-- Desktop Menu -->

            <nav class="navbar__menu">

                <a href="#home" class="navbar__link navbar__link--active">
                    Home
                </a>

                <a href="#about" class="navbar__link">
                    About
                </a>

                <a href="#services" class="navbar__link">
                    Services
                </a>

                <a href="#portfolio" class="navbar__link">
                    Portfolio
                </a>

                <a href="#contact" class="navbar__link">
                    Contact
                </a>

            </nav>

            <!-- CTA -->

            <a
                href="https://wa.me/6282218625223?text=Halo%20DSK%20Interior,%20saya%20tertarik%20dengan%20layanan%20Anda%20dan%20ingin%20berkonsultasi."
                target="_blank"
                rel="noopener noreferrer"
                class="btn navbar__button">

                Free Consultation

            </a>

            <!-- Hamburger -->

            <button
                class="navbar__toggle"
                aria-label="Open Menu"
                type="button">

                <span></span>
                <span></span>
                <span></span>

            </button>

            <!-- Overlay -->

            <div class="navbar__overlay"></div>

            <!-- Mobile Menu -->

            <aside class="navbar__mobile">

                <!-- Close -->

                <button
                    class="navbar__close"
                    type="button"
                    aria-label="Close Menu">

                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg">

                        <path
                            d="M6 6L18 18"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"/>

                        <path
                            d="M18 6L6 18"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"/>

                    </svg>

                </button>

                <!-- Mobile Navigation -->

                <nav class="navbar__mobile-menu">

                    <a href="#home" class="navbar__mobile-link">
                        Home
                    </a>

                    <a href="#about" class="navbar__mobile-link">
                        About
                    </a>

                    <a href="#services" class="navbar__mobile-link">
                        Services
                    </a>

                    <a href="#portfolio" class="navbar__mobile-link">
                        Portfolio
                    </a>

                    <a href="#contact" class="navbar__mobile-link">
                        Contact
                    </a>

                </nav>

                <!-- Mobile CTA -->

                <div class="navbar__mobile-footer">

                    <a
                        href="https://wa.me/6282218625223?text=Halo%20DSK%20Interior,%20saya%20tertarik%20dengan%20layanan%20Anda%20dan%20ingin%20berkonsultasi."
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn navbar__mobile-button">

                        Free Consultation

                    </a>

                </div>

            </aside>

        </div>

    </div>

</header>

`;

}