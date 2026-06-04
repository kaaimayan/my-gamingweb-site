import { useState, useEffect, useRef } from "react";
import './HeroSlider.css'
import RDRTWO from '../assets/lonRdr2.webp'
import GTA5 from '../assets/Gta 5.webp'
import GOD from '../assets/godofwar.jpg'
import GHOST1 from '../assets/Ghostofthu.webp'
import { NavLink, useNavigate } from "react-router-dom";

const slides = [
  {
    title: "Red Dead Redemption II",
    desc: "An epic tale of life in America's unforgiving heartland at the dawn of the modern age.",
    badge: "Rockstar Games",
    price: "$59.99",
    image: RDRTWO,
    btnColor: "#c0392b",
    badgeBg: "rgba(180,40,40,0.9)",
    badgeColor: "#ffe0e0",
  },
  {
    title: "GTA 5",
    desc: "Los Santos: a sprawling sun-soaked metropolis full of self-help gurus, starlets and fading celebrities.",
    badge: "Rockstar Games",
    price: "$29.99",
    image: GTA5,
    btnColor: "#1a5aad",
    badgeBg: "rgba(20,80,160,0.9)",
    badgeColor: "#c8e0ff",
  },

  {
    title: "God of War",
    desc: "Kratos and Atreus must survive in a world of Norse gods and monsters. A father and son journey.",
    badge: "Sony Santa Monica",
    price: "$49.99",
    image: GOD,
    btnColor: "#2e7d47",
    badgeBg: "rgba(40,120,60,0.9)",
    badgeColor: "#ccffdd",
  },
  {
    title: "Ghost of Tsushima",
    desc: " Jin Sakai, a samurai on a quest to protect Tsushima Island during the first Mongol invasion of Japan",
    badge: " Sucker Punch",
    price: "$19.99",
    image: GHOST1,
    btnColor: "#7b3f00",
    badgeBg: "rgba(120,60,10,0.9)",
    badgeColor: "#ffe8cc",
  },
];

const INTERVAL = 4500;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [progWidth, setProgWidth] = useState(0);
  const [progReset, setProgReset] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    const next = (idx + slides.length) % slides.length;
    setCurrent(next);
    setProgReset(true);
    setProgWidth(0);
    clearInterval(timerRef.current);

    setTimeout(() => {
      setProgReset(false);
      setProgWidth(100);
    }, 50);

    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
      setProgReset(true);
      setProgWidth(0);
      setTimeout(() => {
        setProgReset(false);
        setProgWidth(100);
      }, 50);
    }, INTERVAL);
  };

  useEffect(() => {
    goTo(0);
    return () => clearInterval(timerRef.current);
  }, []);

  const s = slides[current];

   const Navigate = useNavigate();

  return (
    <div className="slider-wrapper">
      <div className="slider-main">

        {/* Progress Bar */}
        <div
          className={`progress-bar ${progReset ? "reset" : ""}`}
          style={{ width: `${progWidth}%` }}
        />

        {/* Slide Backgrounds */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`slide-bg ${i === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}

        {/* Slide Content */}
        <div className="slide-content">
          <span
            className="slide-badge"
            style={{ background: s.badgeBg, color: s.badgeColor }}
          >
            {s.badge}
          </span>

          <h2 className="slide-title">{s.title}</h2>

          <p className="slide-desc">{s.desc}</p>

          <button onClick={()=>Navigate('/Pay')}
            className="slide-btn"
            style={{ background: s.btnColor }}
          >
            Buy Now — {s.price}
          </button>
        </div>

        {/* Prev / Next */}
        <button className="nav-btn prev" onClick={() => goTo(current - 1)}>‹</button>
        <button className="nav-btn next" onClick={() => goTo(current + 1)}>›</button>

        {/* Dots */}
        <div className="dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === current ? "active" : ""}`}
              style={{ width: i === current ? "24px" : "8px" }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="thumbnail-strip">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`thumb ${i === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            onClick={() => goTo(i)}
          >
            <div className="thumb-label">{slide.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}