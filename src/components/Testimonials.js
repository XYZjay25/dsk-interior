const testimonials = [

    {
        name: "Budi Santoso",
        role: "Home Owner",
        location: "Bandung",
        rating: 5,
        review: "DSK Interior berhasil mengubah rumah kami menjadi lebih elegan dan nyaman. Seluruh proses berjalan profesional mulai dari desain hingga pemasangan."
    },

    {
        name: "Siti Amelia",
        role: "Business Owner",
        location: "Bandung",
        rating: 5,
        review: "Desain cafe yang dibuat sangat sesuai dengan konsep yang kami inginkan. Hasil akhirnya benar-benar meningkatkan suasana dan daya tarik tempat kami."
    },

    {
        name: "Andi Pratama",
        role: "Office Client",
        location: "Sumedang",
        rating: 5,
        review: "Pelayanan sangat komunikatif, pengerjaan rapi, dan hasilnya melebihi ekspektasi. Sangat direkomendasikan untuk proyek interior premium."
    },

    {
        name: "Management Sindangsari Residence",
        role: "Residential Project",
        location: "Bandung",
        rating: 5,
        review: "DSK Interior memberikan hasil pengerjaan yang rapi, tepat waktu, dan sesuai dengan konsep interior yang telah direncanakan untuk unit hunian kami."
    },

    {
        name: "Cluster Hillary",
        role: "Residential Cluster",
        location: "Bandung",
        rating: 5,
        review: "Kualitas finishing sangat memuaskan dengan detail pengerjaan yang presisi. Komunikasi tim juga sangat baik selama proses proyek berlangsung."
    },

    {
        name: "BSB Residence",
        role: "Housing Project",
        location: "Bandung",
        rating: 5,
        review: "Mulai dari konsultasi desain hingga instalasi, seluruh proses berjalan profesional. Hasil interior memberikan nilai tambah bagi hunian kami."
    },

    {
        name: "Rizky Hidayat",
        role: "Kitchen Set Client",
        location: "Cimahi",
        rating: 5,
        review: "Kitchen set yang dibuat sangat presisi, material berkualitas, dan finishing sangat rapi. Hasilnya bahkan lebih bagus dari desain awal."
    },

    {
        name: "Dewi Lestari",
        role: "Bedroom Interior",
        location: "Bandung",
        rating: 5,
        review: "Sangat puas dengan pelayanan DSK Interior. Timnya responsif, hasil pengerjaannya elegan, dan benar-benar memperhatikan setiap detail."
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

                Trusted By

                <span>Our Happy Clients</span>

            </h2>

            <p class="section-description">

                Kepuasan pelanggan menjadi prioritas kami dalam setiap proyek interior
                yang kami kerjakan, mulai dari hunian hingga ruang komersial.

            </p>

        </div>

        <div class="testimonials__grid">

            ${testimonials.map(item => `

                <article class="testimonial">

                    <div class="testimonial__quote">

                        “

                    </div>

                    <div class="testimonial__stars">

                        ${"★".repeat(item.rating)}

                    </div>

                    <p class="testimonial__review">

                        ${item.review}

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

                            <small>

                                📍 ${item.location}

                            </small>

                        </div>

                    </div>

                </article>

            `).join("")}

        </div>

    </div>

</section>

`;

}