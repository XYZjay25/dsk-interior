const testimonials = [

    {
        name: "Budi Santoso",
        role: "Home Owner",
        review: "DSK Interior berhasil mengubah rumah kami menjadi lebih elegan dan nyaman. Seluruh proses berjalan profesional mulai dari desain hingga pemasangan."
    },

    {
        name: "Siti Amelia",
        role: "Business Owner",
        review: "Desain cafe yang dibuat sangat sesuai dengan konsep yang kami inginkan. Hasil akhirnya benar-benar meningkatkan suasana dan daya tarik tempat kami."
    },

    {
        name: "Andi Pratama",
        role: "Office Client",
        review: "Pelayanan sangat komunikatif, pengerjaan rapi, dan hasilnya melebihi ekspektasi. Sangat direkomendasikan untuk proyek interior premium."
    }

];

export default function Testimonials(){

    return `

<section class="testimonials section" id="testimonials">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                TESTIMONIALS

            </span>

            <h2 class="section-title">

                What Our Clients

                <span>Say About Us</span>

            </h2>

        </div>

        <div class="testimonials__grid">

            ${testimonials.map(item => `

                <article class="testimonial">

                    <div class="testimonial__stars">

                        ★★★★★

                    </div>

                    <p class="testimonial__review">

                        "${item.review}"

                    </p>

                    <div class="testimonial__footer">

                        <div class="testimonial__avatar">

                            ${item.name.charAt(0)}

                        </div>

                        <div>

                            <h4>

                                ${item.name}

                            </h4>

                            <span>

                                ${item.role}

                            </span>

                        </div>

                    </div>

                </article>

            `).join("")}

        </div>

    </div>

</section>

`;

}