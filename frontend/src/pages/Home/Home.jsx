
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Hero from "./Hero";
import AboutCollege from "./AboutCollege";
import CollegeStats from "./CollegeStats";
import Departments from "./Departments";
import Facilities from "./Facilities";
import Gallery from "./Gallery";
import "./Home.css";
import "./Blue3D.css";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <AboutCollege />
      <CollegeStats />
      <Departments />
      <Facilities />
      <Gallery />

      <Footer />
    </>
  );
}

export default Home;
