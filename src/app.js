import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/about";
import Services from "./components/services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {

    return `

        ${Navbar()}

        <main>

            ${Hero()}

            ${About()}

            ${Services()}

            ${Portfolio()}

            ${Process()}

            ${Testimonials()}

            ${Contact()}

            ${Footer()}

        </main>

    `;

}