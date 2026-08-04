const clients = [

    "Sindangsari Residence",

    "Cluster Hillary",

    "BSB Residence",

    "Summarecon",

    "SMA Pemuda",

    "Yayasan Mubarokul Huda",

    "Luxury Residential",

    "Commercial Project"

];

export default function TrustedBy(){

    return `

<section class="trusted section">

    <div class="container">

        <div class="section-heading">

            <span class="section-subtitle">

                TRUSTED BY

            </span>

            <h2 class="section-title">

                Companies & Residential Projects

                <span>That Trust DSK Interior</span>

            </h2>

            <p class="section-description">

                Selama lebih dari satu dekade, DSK Interior telah dipercaya
                mengerjakan berbagai proyek interior hunian,
                komersial, institusi pendidikan,
                hingga proyek pengembangan kawasan.

            </p>

        </div>

        <div class="trusted__grid">

            ${clients.map(client=>`

                <div class="trusted__card">

                    <span>

                        ${client}

                    </span>

                </div>

            `).join("")}

        </div>

    </div>

</section>

`;

}