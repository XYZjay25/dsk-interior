export default function contactForm() {

    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const whatsappMessage =
`Halo DSK Interior,

Nama : ${name}
Email : ${email}
No. HP : ${phone}

Detail Proyek:
${message}`;

        window.open(
            `https://wa.me/6282218625223?text=${encodeURIComponent(whatsappMessage)}`,
            "_blank"
        );

    });

}