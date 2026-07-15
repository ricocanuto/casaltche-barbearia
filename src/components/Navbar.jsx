import { NavLink } from "react-router-dom";
import { business } from "../data/business";

const links = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/servicos", label: "Serviços" },
  { to: "/contato", label: "Contato" },
];

export default function Navbar({ transparent = false }) {
  return (
    <nav className={transparent ? "navbar navbar--transparent" : "navbar"}>
      <NavLink to="/" className="navbar__brand" end>
        {business.name}
        <span className="navbar__brand-segment">{business.segment}</span>
      </NavLink>
      <ul className="navbar__links">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "navbar__link navbar__link--active" : "navbar__link"
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
