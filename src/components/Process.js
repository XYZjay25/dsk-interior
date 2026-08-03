const steps = [

    {
        number: "01",
        title: "Consultation",
        desc: "Memahami kebutuhan, gaya, fungsi ruang, dan anggaran proyek."
    },

    {
        number: "02",
        title: "Design Concept",
        desc: "Menyusun konsep desain, layout, material, dan visualisasi 3D."
    },

    {
        number: "03",
        title: "Production",
        desc: "Seluruh furniture diproduksi dengan material pilihan dan kontrol kualitas."
    },

    {
        number: "04",
        title: "Installation",
        desc: "Tim kami melakukan instalasi hingga ruang siap digunakan."
    }

];

export default function Process(){

    return `

<section class="process section" id="process">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                OUR PROCESS

            </span>

            <h2 class="section-title">

                From Concept

                <span>To Completion</span>

            </h2>

        </div>

        <div class="process__grid">

            ${steps.map(step => `

                <article class="process__card">

                    <span class="process__number">

                        ${step.number}

                    </span>

                    <h3>

                        ${step.title}

                    </h3>

                    <p>

                        ${step.desc}

                    </p>

                </article>

            `).join("")}

        </div>

    </div>

</section>

`;

}