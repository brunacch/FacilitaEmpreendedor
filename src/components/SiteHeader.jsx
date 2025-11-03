import { Link, useLocation, useNavigate } from "react-router-dom";

export default function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const goHash = (hash) => {
    if (pathname === "/") {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/${hash}`);
    }
  };

  return (
    <header>
      <nav>
        <div className="logo">Facilita Empreendedor</div>
        <ul className="nav-links">
          <li><Link to="/">Início</Link></li>
          <li><a href="#sobre" onClick={(e)=>{e.preventDefault(); goHash("#sobre");}}>Sobre</a></li>
          <li><a href="#funcionalidades" onClick={(e)=>{e.preventDefault(); goHash("#funcionalidades");}}>Funcionalidades</a></li>
          <li><a href="#valores" onClick={(e)=>{e.preventDefault(); goHash("#valores");}}>Valores</a></li>
          <li><a href="#contato" onClick={(e)=>{e.preventDefault(); goHash("#contato");}}>Contato</a></li>
          <li><Link to="/login" className="cta-button" style={{ padding: "8px 14px" }}>Entrar</Link></li>
        </ul>
      </nav>
    </header>
  );
}
