export default function Contact() {

    return `

<section class="contact section" id="contact">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                CONTACT US

            </span>

            <h2 class="section-title">

                Let's Discuss

                <span>Your Dream Interior</span>

            </h2>

        </div>

        <div class="contact__grid">

            <!-- LEFT -->

            <div class="contact__info">

                <div class="contact__card">

                    <h3>Address</h3>

                    <p>

                        Sindangpanon, Banjaran, Bandung, Jawa Barat<br>

                        Indonesia

                    </p>

                </div>

                <div class="contact__card">

                    <h3>Phone</h3>

                    <p>

                        +62 822-1862-5223

                    </p>

                </div>

                <div class="contact__card">

                    <h3>Email</h3>

                    <p>

                        dskinterior@gmail.com

                    </p>

                </div>

                <div class="contact__card">

                    <h3>Working Hours</h3>

                    <p>

                        Monday - Saturday<br>

                        08.00 - 17.00 WIB

                    </p>

                </div>

            </div>

            <!-- RIGHT -->

            <form
                class="contact__form"
                id="contactForm">

                <div class="contact__group">

                    <input
                        type="text"
                        id="contactName"
                        placeholder="Full Name"
                        required>

                </div>

                <div class="contact__group">

                    <input
                        type="email"
                        id="contactEmail"
                        placeholder="Email Address"
                        required>

                </div>

                <div class="contact__group">

                    <input
                        type="tel"
                        id="contactPhone"
                        placeholder="Phone Number">

                </div>

                <div class="contact__group">

                    <textarea
                        id="contactMessage"
                        rows="6"
                        placeholder="Tell us about your project..."
                        required></textarea>

                </div>

                <button
                    class="btn btn--primary"
                    type="submit">

                    Send Inquiry

                </button>

            </form>

        </div>

    </div>

</section>

`;

}