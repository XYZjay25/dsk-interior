export default function scrollProgress(){

    const bar = document.querySelector(".scroll-progress__bar");

    if(!bar) return;

    window.addEventListener("scroll",()=>{

        const height =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percent =
            (window.scrollY / height) * 100;

        bar.style.width = percent + "%";

    });

}