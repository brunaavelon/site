"use client"
import { useState } from "react"

const WA_LINK = "https://wa.me/5532991614407?text=Ol%C3%A1%2C%20Bruna!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20atendimento."

const LINKS = [
  ["#servicos", "Serviços"],
  ["#atendimento", "Atendimento"],
  ["#sobre", "Sobre"],
  ["#faq", "Perguntas"],
  ["#contato", "Contato"],
]

export default function NavMobile() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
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
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "16px", padding: "15px 28px", borderRadius: "999px", marginTop: "8px", justifyContent: "center" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M3 6.5C3 5 4 4 5.5 4h2c.6 0 1.1.4 1.3 1l.9 3c.1.5 0 1-.4 1.3l-1.2 1a11 11 0 0 0 5 5l1-1.2c.3-.4.8-.5 1.3-.4l3 .9c.6.2 1 .7 1 1.3v2c0 1.5-1 2.5-2.5 2.5A15.5 15.5 0 0 1 3 6.5Z" fill="#fff" />
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      )}
    </>
  )
}
