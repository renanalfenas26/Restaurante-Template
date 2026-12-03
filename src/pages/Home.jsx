import Header from "../components/Header";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import MenuPreview from "../components/MenuPreview";
import Reviews from "../components/Reviews";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import StatusBar from "../components/StatusBar";

function Home() {
    return (
        <>
        <StatusBar/>

            <Header />

            <main>

                <Hero />

                <Stats />

                <About />

                <MenuPreview />

                <Reviews />

                <CTA />

            </main>

            <Footer />

        </>
    );
}

export default Home;