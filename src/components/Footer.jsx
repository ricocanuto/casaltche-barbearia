import { business } from "../data/business";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__values">{business.values.join(" · ")}</p>
    </footer>
  );
}
