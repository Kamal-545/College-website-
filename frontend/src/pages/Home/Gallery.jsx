
import { useRef } from "react";
import { useFx, Bg3D } from "../../components/Fx3D";
import "./Gallery.css";

function Gallery() {
  const ref = useRef(null);
  useFx(ref);
  const images = [
    {
      title: "College Campus",
      image: "/images/gallery/campus.jpg",
    },
    {
      title: "Modern Classrooms",
      image: "/images/gallery/classroom.jpg",
    },
    {
      title: "Computer Laboratory",
      image: "/images/gallery/computer-lab.jpg",
    },
    {
      title: "College Library",
      image: "/images/gallery/library.jpg",
    },
    {
      title: "Sports Activities",
      image: "/images/gallery/sports.jpg",
    },
    {
      title: "Student Activities",
      image: "/images/gallery/students.jpg",
    },
  ];

  return (
    <section className="gallery-section sec3d" id="gallery" ref={ref}>
      <Bg3D />
      <div className="container">

        <div className="gallery-heading" data-r>
          <span>OUR CAMPUS GALLERY</span>
          <h2>Explore Our College Life</h2>
          <p>
            Discover our campus, learning spaces and
            student activities through photographs.
          </p>
        </div>

        <div className="gallery-grid">
          {images.map((item, index) => (
            <div className="gallery-card tcard" key={index} data-r data-tilt style={{ "--i": index }}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="gallery-overlay">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;
