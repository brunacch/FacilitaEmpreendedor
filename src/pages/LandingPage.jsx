import { Link } from "react-router-dom";

import { useEffect, useRef } from "react";
import "../styles/style.css";

export default function LandingPage() {
  const heroRef = useRef(null);

  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    const onClick = (e) => {
      e.preventDefault();
      const href = e.currentTarget.getAttribute("href");
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    links.forEach((a) => a.addEventListener("click", onClick));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    const fadables = document.querySelectorAll(".fade-in");
    fadables.forEach((el) => io.observe(el));

    const header = document.querySelector("header");
    const onScroll = () => {
      if (!header) return;
      if (window.scrollY > 100) {
        header.style.background = "rgba(30, 58, 138, 0.95)";
      } else {
        header.style.background =
          "linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)";
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll(); 

    if (!document.querySelector("#particle-style")) {
      const style = document.createElement("style");
      style.id = "particle-style";
      style.textContent = `
        @keyframes float {
          to { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    const makeParticle = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const p = document.createElement("div");
      p.style.cssText = `
        position:absolute;width:4px;height:4px;background:rgba(255,255,255,.6);
        border-radius:50%;pointer-events:none;animation:float 6s linear infinite;
        left:${Math.random() * 100}%;top:100%;
      `;
      hero.appendChild(p);
      setTimeout(() => p.remove(), 6000);
    };
    const particleTimer = setInterval(makeParticle, 300);

    return () => {
      links.forEach((a) => a.removeEventListener("click", onClick));
      fadables.forEach((el) => io.unobserve(el));
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearInterval(particleTimer);
    };
  }, []);

  return (
    <>
     
      <section className="hero" id="inicio" ref={heroRef}>
        <div className="hero-content">
          <h1>Facilita Empreendedor</h1>
          <p className="subtitle">Sua Gestão Financeira e Contábil, Simplificada 🚀</p>
          <a href="#contato" className="cta-button">Comece Agora</a>
        </div>
      </section>

      <section className="about" id="sobre">
        <div className="container">
          <h2 className="section-title fade-in">Sobre a Facilita</h2>
          <div className="about-content">
            <div className="about-text fade-in">
              <p>
                A Facilita Empreendedor nasceu com um propósito claro: tornar a gestão
                financeira e contábil dos pequenos e médios empreendedores mais fácil, ágil e acessível.
              </p>
              <p>
                Sabemos que o dono de um negócio precisa de tempo e foco para vender, atender e crescer.
                Por isso, nossa plataforma integra tudo o que o empreendedor precisa em um só lugar.
              </p>
              <p>
                Com uma linguagem simples, interface intuitiva e um time que fala a língua do pequeno
                empreendedor, a Facilita é mais que uma fintech: é o braço direito da empresa no dia a dia financeiro.
              </p>
            </div>
            <div className="about-visual fade-in">📊💼</div>
          </div>
        </div>
      </section>

      <section className="features" id="funcionalidades">
        <div className="container">
          <h2 className="section-title fade-in">Funcionalidades</h2>
          <div className="features-grid">
            <div className="feature-card fade-in">
              <div className="feature-icon">💰</div>
              <h3>Controle de Caixa</h3>
              <p>Monitore suas entradas e saídas em tempo real com relatórios detalhados e intuitivos.</p>
            </div>

            <div className="feature-card fade-in">
              <div className="feature-icon">📄</div>
              <h3>Emissão de Notas Fiscais</h3>
              <p>Emita notas fiscais de forma rápida e automática, sempre em conformidade com a legislação.</p>
            </div>

            <div className="feature-card fade-in">
              <div className="feature-icon">📈</div>
              <h3>Gestão de Despesas e Receitas</h3>
              <p>Organize e categorize todas as suas movimentações financeiras de forma simples.</p>
            </div>

            <div className="feature-card fade-in">
              <div className="feature-icon">🏦</div>
              <h3>Conciliação Bancária Automática</h3>
              <p>Sincronize automaticamente com seus bancos e meios de pagamento.</p>
            </div>

            <div className="feature-card fade-in">
              <div className="feature-icon">📊</div>
              <h3>Relatórios DRE e Fluxo de Caixa</h3>
              <p>Tenha acesso a relatórios profissionais para tomada de decisões estratégicas.</p>
            </div>

            <div className="feature-card fade-in">
              <div className="feature-icon">👨‍💼</div>
              <h3>Suporte Contábil Online</h3>
              <p>Conte com nossa equipe especializada para esclarecer dúvidas contábeis.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="values" id="valores">
        <div className="container">
          <h2 className="section-title2">Nossos Valores</h2>
          <div className="values-grid">
            <div className="value-item fade-in">
              <h3>🎯 Missão</h3>
              <p>Simplificar a vida de quem empreende</p>
            </div>

            <div className="value-item fade-in">
              <h3>🔮 Visão</h3>
              <p>Ser a plataforma de gestão financeira preferida entre os pequenos negócios no Brasil</p>
            </div>

            <div className="value-item fade-in">
              <h3>⚡ Simplicidade</h3>
              <p>Transformamos processos complexos em soluções intuitivas</p>
            </div>

            <div className="value-item fade-in">
              <h3>🤝 Proximidade</h3>
              <p>Falamos a língua do pequeno empreendedor</p>
            </div>

            <div className="value-item fade-in">
              <h3>🚀 Inovação</h3>
              <p>Sempre buscando novas formas de facilitar sua gestão</p>
            </div>

            <div className="value-item fade-in">
              <h3>📈 Resultado</h3>
              <p>Focamos no crescimento e sucesso do seu negócio</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="container">
          <div className="contact-content">
            <h2 className="section-title fade-in">Pronto para Simplificar sua Gestão?</h2>
            <p className="fade-in">
              Junte-se a milhares de empreendedores que já escolheram a Facilita para cuidar de suas finanças.
            </p>
            <Link to="/login" className="cta-button">
              Experimente Grátis por 30 dias
            </Link>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Facilita Empreendedor. Todos os direitos reservados.</p>
          <p>Simplificando a vida de quem empreende 💜</p>
        </div>
      </footer>
    </>
  );
}
