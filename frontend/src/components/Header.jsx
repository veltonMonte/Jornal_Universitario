import { useEffect, useState } from "react";
import "../styles/header.css";

const navItems = [
  { label: "Início", id: "inicio" },
  { label: "Proposta", id: "proposta" },
  { label: "Para Universidades", id: "beneficios" },
  { label: "Cadastrar", id: "acesso" },
];

const Header = ({ onOpenLogin }) => {
  const [activeId, setActiveId] = useState("inicio");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const smoothScrollTo = (targetY) => {
    const startY = window.scrollY || window.pageYOffset;
    const distance = targetY - startY;
    const duration = 650;
    const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      window.scrollTo(0, startY + distance * ease(progress));
      if (progress < 1) window.requestAnimationFrame(step);
    };

    window.requestAnimationFrame(step);
  };

  const handleNavClick = (event, id) => {
    event.preventDefault();
    const section = document.getElementById(id);
    if (!section) return;

    const header = document.querySelector(".header");
    const headerHeight = header ? header.offsetHeight : 70;
    const top = section.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    smoothScrollTo(top);
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="header">
      <div className="header-content">
        <h2>UniJornal</h2>

        <nav>
          {navItems.map((item) => (
            <a
              key={item.id}
              className={activeId === item.id ? "active" : ""}
              href={`#${item.id}`}
              onClick={(event) => handleNavClick(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="auth">
          <button className="btn-dark" onClick={onOpenLogin}>
            Acessar
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
