import { Link } from "react-router-dom";
import { auth } from "../auth";

export default function Dashboard(){
  return (
    <section className="container" style={{padding:24}}>
      <h2 className="section-title" style={{textAlign:"left"}}>Dashboard</h2>
      <p>Bem-vinda! Escolha uma área:</p>
      <div style={{display:"grid", gap:16, gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", marginTop:16}}>
        <Link className="cta-button" to="/accounts">Contas</Link>
        <Link className="cta-button" to="/categories">Categorias</Link>
        <Link className="cta-button" to="/transactions">Transações</Link>
        <button className="cta-button" onClick={()=>{auth.logout(); location.href="/";}}>Sair</button>
      </div>
    </section>
  );
}
