"use client"
import { useState } from "react"

const WA_LINK = "https://wa.me/5532991614407?text=Ol%C3%A1%2C%20Bruna!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20atendimento."
const SERIF = "'Cormorant Garamond', serif"

const LINKS = [
  ["#servicos", "Serviços"],
  ["#atendimento", "Atendimento"],
  ["#sobre", "Sobre"],
  ["#faq", "Perguntas"],
  ["#contato", "Contato"],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(251,247,243,.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid #efe9e2" }}>
      {/* barra principal */}
      <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
        <a href="#topo" style={{ display: "flex", alignItems: "center", gap: "13px" }}>
          <img src="/assets/logo-mark.png" alt="Símbolo Bruna Morone" className="nav-logo-img" style={{ width: "auto", display: "block" }} />
          <span style={{ lineHeight: 1 }}>
            <span className="nav-logo-name" style={{ display: "block", fontFamily: SERIF, fontWeight: 700, color: "#173A7A", whiteSpace: "nowrap" }}>BRUNA MORONE</span>
            <span className="nav-logo-sub" style={{ display: "block", fontWeight: 800, color: "#E11A7C", marginTop: "3px", whiteSpace: "nowrap" }}>ENFERMEIRA · COREN-MG 437521</span>
          </span>
        </a>

        <div className="nav-links">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="navlink">{label}</a>
          ))}
        </div>

        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="wabtn nav-wa" style={{ alignItems: "center", gap: "9px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "14.5px", padding: "11px 21px", borderRadius: "999px", boxShadow: "0 12px 22px -10px rgba(225,26,124,.6)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24"><path d="M3 6.5C3 5 4 4 5.5 4h2c.6 0 1.1.4 1.3 1l.9 3c.1.5 0 1-.4 1.3l-1.2 1a11 11 0 0 0 5 5l1-1.2c.3-.4.8-.5 1.3-.4l3 .9c.6.2 1 .7 1 1.3v2c0 1.5-1 2.5-2.5 2.5A15.5 15.5 0 0 1 3 6.5Z" fill="#fff" /></svg>
          WhatsApp
        </a>

        <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#173A7A" strokeWidth={2.2} strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#173A7A" strokeWidth={2.2} strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* menu mobile — dentro do sticky, acompanha o site */}
      {open && (
        <div className="mobile-menu">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="mobile-navlink" onClick={close}>{label}</a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="wabtn"
            onClick={close}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "16px", padding: "15px 28px", borderRadius: "999px", marginTop: "8px" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 6.5C3 5 4 4 5.5 4h2c.6 0 1.1.4 1.3 1l.9 3c.1.5 0 1-.4 1.3l-1.2 1a11 11 0 0 0 5 5l1-1.2c.3-.4.8-.5 1.3-.4l3 .9c.6.2 1 .7 1 1.3v2c0 1.5-1 2.5-2.5 2.5A15.5 15.5 0 0 1 3 6.5Z" fill="#fff" /></svg>
            Falar no WhatsApp
          </a>
        </div>
      )}
    </div>
  )
}
