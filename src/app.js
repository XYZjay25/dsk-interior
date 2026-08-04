import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/about";
import Services from "./components/services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import VideoSection from "./components/VideoSection";
import TrustedBy from "./components/TrustedBy";
import ScrollProgress from "./components/ScrollProgress";
import FloatingWhatsapp from "./components/FloatingWhatsapp";

export default function App() {

    return `

        ${Navbar()}
        ${ScrollProgress()}
        ${FloatingWhatsapp()}

        <main>

            ${Hero()}

            ${About()}

            ${Services()}

            ${Portfolio()}

            ${VideoSection()}

            ${Process()}

            ${Testimonials()}

            ${Contact()}

            ${Footer()}

            ${TrustedBy()}

        </main>

    `;

}