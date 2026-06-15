const WA_LINK = "https://wa.me/5532991614407?text=Ol%C3%A1%2C%20Bruna!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20atendimento.";
const WA_DUVIDA = "https://wa.me/5532991614407?text=Ol%C3%A1%2C%20Bruna!%20Vim%20pelo%20site%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.";
const SERIF = "'Cormorant Garamond', serif";
const EMAIL = "bruna.neves.morone@gmail.com";

function PhoneIcon({ size = 14, color = "#FBCFE0" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M6.6 10.8a13 13 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-2.2 2.3Z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 16, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M3 6.5C3 5 4 4 5.5 4h2c.6 0 1.1.4 1.3 1l.9 3c.1.5 0 1-.4 1.3l-1.2 1a11 11 0 0 0 5 5l1-1.2c.3-.4.8-.5 1.3-.4l3 .9c.6.2 1 .7 1 1.3v2c0 1.5-1 2.5-2.5 2.5A15.5 15.5 0 0 1 3 6.5Z" fill={color} />
    </svg>
  );
}

export default function Home() {
  return (
    <div style={{ overflowX: "hidden" }}>

      {/* ============ TOP STRIP ============ */}
      <div style={{ background: "#173A7A", color: "#dfe6f2", fontSize: "13px", fontWeight: 600 }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "9px 24px", display: "flex", flexWrap: "wrap", gap: "10px 26px", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FBCFE0" strokeWidth={2}>
              <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.2" />
            </svg>
            Av. Barão do Rio Branco, 2595 · Centro · Juiz de Fora–MG
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "18px" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
              <PhoneIcon />
              (32) 99161-4407
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FBCFE0" strokeWidth={2}>
                <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.3" fill="#FBCFE0" stroke="none" />
              </svg>
              @enfbrunamorone
            </span>
          </span>
        </div>
      </div>

      {/* ============ NAV ============ */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(251,247,243,.88)", backdropFilter: "blur(10px)", borderBottom: "1px solid #efe9e2" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
          <a href="#topo" style={{ display: "flex", alignItems: "center", gap: "13px" }}>
            <img src="/assets/logo-mark.png" alt="Símbolo Bruna Morone" style={{ height: "46px", width: "auto", display: "block" }} />
            <span style={{ lineHeight: 1 }}>
              <span style={{ display: "block", fontFamily: SERIF, fontWeight: 700, fontSize: "21px", letterSpacing: ".16em", color: "#173A7A", whiteSpace: "nowrap" }}>BRUNA MORONE</span>
              <span style={{ display: "block", fontSize: "10px", fontWeight: 800, letterSpacing: ".32em", color: "#E11A7C", marginTop: "3px", whiteSpace: "nowrap" }}>ENFERMEIRA · COREN-MG 437521</span>
            </span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
            <a href="#servicos" className="navlink">Serviços</a>
            <a href="#atendimento" className="navlink">Atendimento</a>
            <a href="#sobre" className="navlink">Sobre</a>
            <a href="#faq" className="navlink">Perguntas</a>
            <a href="#contato" className="navlink">Contato</a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="wabtn" style={{ display: "inline-flex", alignItems: "center", gap: "9px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "14.5px", padding: "11px 21px", borderRadius: "999px", boxShadow: "0 12px 22px -10px rgba(225,26,124,.6)" }}>
              <WhatsAppIcon size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ============ HERO ============ */}
      <div id="topo" style={{ background: "#FBF7F3", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-140px", right: "-120px", width: "420px", height: "420px", borderRadius: "50%", background: "#FCEEF3" }} />
        <div style={{ position: "absolute", bottom: "-110px", left: "-90px", width: "280px", height: "280px", borderRadius: "50%", background: "#EEF3FB" }} />
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "clamp(48px,6vw,84px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "clamp(36px,5vw,56px)", alignItems: "center", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "9px", background: "#fff", border: "1px solid #f0dce6", borderRadius: "999px", padding: "8px 16px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#23a455" }} />
              <span style={{ fontSize: "12.5px", fontWeight: 800, letterSpacing: ".04em", color: "#173A7A" }}>Juiz de Fora e região da Zona da Mata · MG</span>
            </div>
            <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(32px,4.1vw,48px)", lineHeight: 1.1, color: "#173A7A", marginTop: "22px", letterSpacing: "-.01em" }}>
              Tratamento de Feridas em <span style={{ fontStyle: "italic", color: "#E11A7C" }}>Juiz de Fora</span> com Atendimento Domiciliar
            </h1>
            <p style={{ fontSize: "clamp(16px,1.6vw,18.5px)", lineHeight: 1.6, color: "#5c616d", marginTop: "20px", maxWidth: "500px" }}>
              Enfermeira especialista em tratamento de feridas, escaras, pé diabético, lesão por pressão e laserterapia em Juiz de Fora. <span style={{ color: "#173A7A", fontWeight: 800 }}>Seguro, eficaz e indolor.</span>
            </p>
            <div style={{ display: "flex", gap: "14px", marginTop: "32px", flexWrap: "wrap" }}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="wabtn" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "16px", padding: "16px 28px", borderRadius: "999px", boxShadow: "0 14px 26px -10px rgba(225,26,124,.6)" }}>
                <WhatsAppIcon size={18} />
                Falar no WhatsApp
              </a>
              <a href="#servicos" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#fff", color: "#173A7A", border: "1.5px solid #d9d2ca", fontWeight: 800, fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>Ver serviços</a>
            </div>
            <div style={{ display: "flex", gap: "28px", marginTop: "38px", flexWrap: "wrap" }}>
              <div>
                <div style={{ fontFamily: SERIF, fontSize: "28px", fontWeight: 700, color: "#173A7A", whiteSpace: "nowrap" }}>Domiciliar</div>
                <div style={{ fontSize: "13px", color: "#868b96", fontWeight: 600 }}>no conforto do seu lar</div>
              </div>
              <div style={{ width: "1px", background: "#e6ddd4" }} />
              <div>
                <div style={{ fontFamily: SERIF, fontSize: "28px", fontWeight: 700, color: "#173A7A", whiteSpace: "nowrap" }}>Consultório</div>
                <div style={{ fontSize: "13px", color: "#868b96", fontWeight: 600 }}>Ed. Lux · sala 1504</div>
              </div>
              <div style={{ width: "1px", background: "#e6ddd4" }} />
              <div>
                <div style={{ fontFamily: SERIF, fontSize: "28px", fontWeight: 700, color: "#173A7A", whiteSpace: "nowrap" }}>Laser &amp; ILIB</div>
                <div style={{ fontSize: "13px", color: "#868b96", fontWeight: 600 }}>terapias modernas</div>
              </div>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: "22px", height: "clamp(380px,46vw,470px)", border: "1px solid #e6ddd4", position: "relative", overflow: "hidden", boxShadow: "0 30px 56px -30px rgba(23,58,122,.4)" }}>
              <img src="/assets/bruna-retrato.png" alt="Bruna Morone, enfermeira" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%", display: "block" }} />
            </div>
            <div style={{ position: "absolute", left: "-16px", bottom: "-22px", background: "#fff", borderRadius: "16px", padding: "15px 19px", boxShadow: "0 22px 38px -18px rgba(23,58,122,.45)", display: "flex", alignItems: "center", gap: "13px", maxWidth: "300px" }}>
              <img src="/assets/logo-mark.png" style={{ height: "38px" }} alt="" />
              <div style={{ fontSize: "13px", lineHeight: 1.35, color: "#3a4250" }}><b style={{ color: "#173A7A" }}>Enfermeira · Coren-MG 437521</b><br />Atendimento ético e qualificado</div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ TRUST STRIP ============ */}
      <div style={{ background: "#fff", borderTop: "1px solid #efe9e2", borderBottom: "1px solid #efe9e2" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "30px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: "24px" }}>
          {[
            {
              bg: "#FCEEF3", stroke: "#E11A7C",
              icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={2} strokeLinecap="round"><path d="M20 6 9 17l-5-5" /></svg>,
              text: <><b style={{ color: "#173A7A" }}>Seguro, eficaz<br />e indolor</b></>
            },
            {
              bg: "#EEF3FB", stroke: "#1E5BB8",
              icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E5BB8" strokeWidth={2}><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10v9h14v-9" /><path d="M10 19v-5h4v5" /></svg>,
              text: <><b style={{ color: "#173A7A" }}>Atendimento domiciliar<br />e em consultório</b></>
            },
            {
              bg: "#FCEEF3", stroke: "#E11A7C",
              icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={2}><path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Z" /></svg>,
              text: <><b style={{ color: "#173A7A" }}>Enfermeira registrada<br />Coren-MG 437521</b></>
            },
            {
              bg: "#EEF3FB", stroke: "#1E5BB8",
              icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E5BB8" strokeWidth={2}><path d="m12 3 2.5 5.5L20 9l-4 4 1 5.5-5-2.7-5 2.7 1-5.5-4-4 5.5-.5L12 3Z" /></svg>,
              text: <><b style={{ color: "#173A7A" }}>Laserterapia e<br />terapia ILIB</b></>
            },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "13px" }}>
              <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "12px", background: item.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {item.icon}
              </span>
              <div style={{ fontSize: "14.5px", lineHeight: 1.35 }}>{item.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ============ SOBRE ============ */}
      <div id="sobre" style={{ background: "#FBF7F3" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "clamp(56px,7vw,90px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "clamp(36px,5vw,60px)", alignItems: "start" }}>
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ borderRadius: "22px", height: "clamp(340px,40vw,430px)", border: "1px solid #e6ddd4", position: "relative", overflow: "hidden", boxShadow: "0 30px 56px -30px rgba(23,58,122,.4)" }}>
                <img src="/assets/bruna-sobre.png" alt="Retrato de Bruna Morone" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%", display: "block" }} />
              </div>
              <div style={{ borderRadius: "22px", height: "clamp(413px,47vw,533px)", border: "1px solid #e6ddd4", position: "relative", overflow: "hidden", boxShadow: "0 24px 48px -28px rgba(23,58,122,.4)" }}>
                <img src="/assets/bruna-congresso.png" alt="Bruna Morone no Congresso de Feridas da Zona da Mata Mineira" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "53% 48%", display: "block" }} />
                <div style={{ position: "absolute", left: "14px", bottom: "14px", right: "14px", background: "rgba(23,58,122,.9)", color: "#fff", borderRadius: "11px", padding: "9px 14px", fontSize: "12.5px", fontWeight: 700, lineHeight: 1.3 }}>1º Congresso de Feridas da Zona da Mata Mineira</div>
              </div>
            </div>
            <img src="/assets/logo-mark.png" style={{ position: "absolute", right: "-14px", top: "-18px", height: "72px", filter: "drop-shadow(0 10px 18px rgba(23,58,122,.25))" }} alt="" />
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "#E11A7C" }}>Sobre a Bruna</div>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(34px,4.4vw,50px)", lineHeight: 1.12, color: "#173A7A", marginTop: "14px" }}>Especialista em feridas,<br />do começo ao fim da cicatrização.</h2>
            <p style={{ fontSize: "16.5px", lineHeight: 1.7, color: "#5c616d", marginTop: "22px", maxWidth: "540px" }}>
              Enfermeira formada pela <b style={{ color: "#173A7A" }}>UFJF (2015)</b> e registrada no <b style={{ color: "#173A7A" }}>Coren-MG 437521</b>, Bruna Morone é especialista em tratamento avançado de feridas e laserterapia, com atendimento domiciliar em Juiz de Fora e região da Zona da Mata.
            </p>
            <p style={{ fontSize: "15.5px", lineHeight: 1.72, color: "#5c616d", marginTop: "16px", maxWidth: "540px", fontStyle: "italic", borderLeft: "3px solid #FBCFE0", paddingLeft: "18px" }}>
              &ldquo;Me formei em enfermagem em 2015 e, desde lá, venho construindo conhecimento na área. Já fui professora de curso técnico de enfermagem e atuei em uma clínica de endoscopia, até me apaixonar pelas feridas em 2020. Fiz minha especialização e resolvi me dedicar a cuidar de pessoas com feridas. Hoje carrego muitos cursos, pacientes, sucessos, altas e muitas alegrias na bagagem — e é muito gratificante poder dar qualidade de vida e dignidade aos meus pacientes.&rdquo;
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginTop: "24px", maxWidth: "560px" }}>
              {["Tratamento avançado de feridas","Pacientes acamados","Curativos especiais","Escaras","Pé diabético","Feridas pós-cirúrgicas","Lesões por pressão"].map((chip) => (
                <span key={chip} style={{ fontSize: "13px", fontWeight: 700, color: "#173A7A", background: "#fff", border: "1px solid #e6ddd4", borderRadius: "999px", padding: "8px 15px" }}>{chip}</span>
              ))}
            </div>
            <div style={{ marginTop: "24px", background: "#fff", border: "1px solid #efe9e2", borderRadius: "18px", padding: "22px 24px", maxWidth: "560px" }}>
              <div style={{ fontSize: "12px", fontWeight: 800, letterSpacing: ".18em", textTransform: "uppercase", color: "#E11A7C", marginBottom: "14px" }}>Formação &amp; Titulação</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
                {[
                  <>Graduação em <b style={{ color: "#173A7A" }}>Enfermagem — UFJF (2015)</b></>,
                  <>Pós-graduação em <b style={{ color: "#173A7A" }}>Dermatologia</b> · especialização em Feridas (2021)</>,
                  <>Capacitação em <b style={{ color: "#173A7A" }}>Laserterapia</b></>,
                  <>Cursos e congressos de feridas · <b style={{ color: "#173A7A" }}>Coren-MG 437521</b></>,
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "11px", alignItems: "flex-start", fontSize: "14.5px", lineHeight: 1.4, color: "#3a4250" }}>
                    <span style={{ color: "#E11A7C", fontWeight: 900, lineHeight: 1.3 }}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: "13px", marginTop: "28px", flexWrap: "wrap" }}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="wabtn" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#173A7A", color: "#fff", fontWeight: 800, fontSize: "15px", padding: "14px 24px", borderRadius: "999px" }}>
                <WhatsAppIcon size={17} />
                Agendar atendimento
              </a>
              <a href="https://instagram.com/enfbrunamorone" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "9px", background: "#fff", color: "#173A7A", border: "1.5px solid #d9d2ca", fontWeight: 800, fontSize: "15px", padding: "14px 22px", borderRadius: "999px" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={2}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="#E11A7C" stroke="none" /></svg>
                @enfbrunamorone
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ============ SERVIÇOS ============ */}
      <div id="servicos" style={{ background: "#fff", borderTop: "1px solid #efe9e2" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "clamp(56px,7vw,90px) 24px" }}>
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto" }}>
            <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "#E11A7C" }}>Serviços &amp; Especialidades</div>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(34px,4.6vw,52px)", lineHeight: 1.05, color: "#173A7A", marginTop: "14px" }}>Tratamentos para cada necessidade</h2>
            <p style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#5c616d", marginTop: "14px" }}>Da cicatrização de feridas às terapias com laser, um cuidado completo e personalizado — com atendimento domiciliar em Juiz de Fora e região da Zona da Mata, ou no consultório.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: "24px", marginTop: "46px" }}>

            <div className="svc" style={{ background: "#FBF7F3", border: "1px solid #efe9e2", borderRadius: "20px", padding: "30px 26px" }}>
              <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#FCEEF3", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={1.9}><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="M9.5 9.5 14.5 14.5M12 8.5 8.5 12M15.5 11.5 12 15" /></svg>
              </span>
              <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "25px", color: "#173A7A", marginTop: "18px" }}>Feridas &amp; Cicatrização</h3>
              <ul style={{ listStyle: "none", marginTop: "14px", display: "flex", flexDirection: "column", gap: "9px" }}>
                {["Feridas agudas e crônicas","Úlceras venosas e arteriais","Pé diabético","Lesão por pressão","Feridas ortopédicas","Cicatriz hipertrófica e queloide","Coberturas específicas"].map((item) => (
                  <li key={item} style={{ display: "flex", gap: "9px", fontSize: "14.5px", color: "#4a505c", lineHeight: 1.4 }}><span style={{ color: "#E11A7C", fontWeight: 900 }}>·</span>{item}</li>
                ))}
              </ul>
            </div>

            <div className="svc" style={{ background: "#FBF7F3", border: "1px solid #efe9e2", borderRadius: "20px", padding: "30px 26px" }}>
              <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#EEF3FB", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1E5BB8" strokeWidth={1.9} strokeLinecap="round"><path d="m12 2 2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2Z" /></svg>
              </span>
              <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "25px", color: "#173A7A", marginTop: "18px" }}>Laserterapia &amp; ILIB</h3>
              <ul style={{ listStyle: "none", marginTop: "14px", display: "flex", flexDirection: "column", gap: "9px" }}>
                {["Pós-operatório: cicatriz, dor e edema","Dores articulares e lombares","Herpes simples e zóster","Mucosite e afta","Sono, humor, ansiedade, TPM e estresse","Apoio em diabetes, hipertensão, Alzheimer e Parkinson"].map((item) => (
                  <li key={item} style={{ display: "flex", gap: "9px", fontSize: "14.5px", color: "#4a505c", lineHeight: 1.4 }}><span style={{ color: "#1E5BB8", fontWeight: 900 }}>·</span>{item}</li>
                ))}
              </ul>
            </div>

            <div className="svc" style={{ background: "#FBF7F3", border: "1px solid #efe9e2", borderRadius: "20px", padding: "30px 26px" }}>
              <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#FCEEF3", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={1.9}><path d="M12 20S4 14.5 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11Z" /></svg>
              </span>
              <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "25px", color: "#173A7A", marginTop: "18px" }}>Saúde da Mulher &amp; Pós-parto</h3>
              <ul style={{ listStyle: "none", marginTop: "14px", display: "flex", flexDirection: "column", gap: "9px" }}>
                {["Fissuras de amamentação e mastite","Episiotomia e laceração","Recuperação de cesária","Apoio à depressão pós-parto"].map((item) => (
                  <li key={item} style={{ display: "flex", gap: "9px", fontSize: "14.5px", color: "#4a505c", lineHeight: 1.4 }}><span style={{ color: "#E11A7C", fontWeight: 900 }}>·</span>{item}</li>
                ))}
              </ul>
            </div>

            <div className="svc" style={{ background: "#FBF7F3", border: "1px solid #efe9e2", borderRadius: "20px", padding: "30px 26px" }}>
              <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#EEF3FB", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1E5BB8" strokeWidth={1.9}><path d="M8 4c2 0 3 1.5 3 4 0 2 .5 3 .5 5.5S10 19 7.5 19 4 17 4 14.5c0-2 1-3 1-6.5C5 5.5 6 4 8 4Z" /><path d="M11 8c1.5.5 3 .5 4.5 0M13 11c1.5.4 3 .4 4.5-.2M14 14c1.4.3 2.8.2 4-.4" /></svg>
              </span>
              <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "25px", color: "#173A7A", marginTop: "18px" }}>Pés &amp; Pele</h3>
              <ul style={{ listStyle: "none", marginTop: "14px", display: "flex", flexDirection: "column", gap: "9px" }}>
                {["Onicomicose","Micoses","Pé de atleta (frieira)","Cuidados com pé diabético"].map((item) => (
                  <li key={item} style={{ display: "flex", gap: "9px", fontSize: "14.5px", color: "#4a505c", lineHeight: 1.4 }}><span style={{ color: "#1E5BB8", fontWeight: 900 }}>·</span>{item}</li>
                ))}
              </ul>
            </div>

            <div className="svc" style={{ background: "#FBF7F3", border: "1px solid #efe9e2", borderRadius: "20px", padding: "30px 26px" }}>
              <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#FCEEF3", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={1.9}><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10v9h14v-9" /><path d="M10 19v-4h4v4" /></svg>
              </span>
              <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "25px", color: "#173A7A", marginTop: "18px" }}>Procedimentos em Domicílio</h3>
              <ul style={{ listStyle: "none", marginTop: "14px", display: "flex", flexDirection: "column", gap: "9px" }}>
                {["Passagem de sonda","Coleta de urina","Administração de medicamentos","Atendo todos os tipos de público"].map((item) => (
                  <li key={item} style={{ display: "flex", gap: "9px", fontSize: "14.5px", color: "#4a505c", lineHeight: 1.4 }}><span style={{ color: "#E11A7C", fontWeight: 900 }}>·</span>{item}</li>
                ))}
              </ul>
            </div>

          </div>

          <div style={{ marginTop: "30px", background: "linear-gradient(120deg,#173A7A,#21509e)", borderRadius: "20px", padding: "clamp(26px,3.4vw,38px)", display: "flex", flexWrap: "wrap", gap: "22px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ maxWidth: "560px" }}>
              <div style={{ fontFamily: SERIF, fontSize: "clamp(26px,3vw,34px)", fontWeight: 600, color: "#fff", lineHeight: 1.1 }}>Não encontrou o que procura?</div>
              <p style={{ fontSize: "15.5px", color: "#cdd8ee", marginTop: "8px", lineHeight: 1.5 }}>Cada caso é único. Me chame no WhatsApp para conversarmos sobre o seu tratamento e avaliarmos juntos a melhor conduta.</p>
            </div>
            <a href={WA_DUVIDA} target="_blank" rel="noopener noreferrer" className="wabtn" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "16px", padding: "16px 28px", borderRadius: "999px", whiteSpace: "nowrap" }}>
              <WhatsAppIcon size={18} />
              Tirar dúvidas
            </a>
          </div>
        </div>
      </div>

      {/* ============ ATENDIMENTO ============ */}
      <div id="atendimento" style={{ background: "#FBF7F3", borderTop: "1px solid #efe9e2" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "clamp(56px,7vw,90px) 24px" }}>
          <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto" }}>
            <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "#E11A7C" }}>Como funciona o atendimento</div>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(34px,4.6vw,52px)", lineHeight: 1.05, color: "#173A7A", marginTop: "14px" }}>Onde for melhor para você</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "24px", marginTop: "44px" }}>
            <div style={{ background: "#fff", border: "1px solid #efe9e2", borderRadius: "22px", overflow: "hidden", position: "relative" }}>
              <div style={{ height: "clamp(210px,27vw,260px)", position: "relative", overflow: "hidden" }}>
                <img src="/assets/atend-domiciliar.png" alt="Bruna realizando atendimento domiciliar com laserterapia em Juiz de Fora" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 32%", display: "block" }} />
              </div>
              <div style={{ padding: "30px 30px 34px" }}>
                <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#FCEEF3", alignItems: "center", justifyContent: "center", marginTop: "-56px", position: "relative", border: "4px solid #fff" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E11A7C" strokeWidth={1.9}><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10v9h14v-9" /><path d="M10.5 13.5h3v5.5h-3z" /></svg>
                </span>
                <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "28px", color: "#173A7A", marginTop: "14px" }}>Atendimento domiciliar</h3>
                <p style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#5c616d", marginTop: "10px" }}>Atendimento domiciliar em Juiz de Fora e região da Zona da Mata, no conforto e na segurança do seu lar. Ideal para curativos, pós-operatório, pacientes acamados, idosos e quem tem dificuldade de locomoção — com toda a estrutura e cuidado.</p>
              </div>
            </div>
            <div style={{ background: "#fff", border: "1px solid #efe9e2", borderRadius: "22px", overflow: "hidden", position: "relative" }}>
              <div style={{ height: "clamp(210px,27vw,260px)", position: "relative", overflow: "hidden" }}>
                <img src="/assets/atend-consultorio.png" alt="Bruna realizando tratamento de ferida no consultório em Juiz de Fora" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 28%", display: "block" }} />
              </div>
              <div style={{ padding: "30px 30px 34px" }}>
                <span style={{ display: "inline-flex", width: "52px", height: "52px", borderRadius: "14px", background: "#EEF3FB", alignItems: "center", justifyContent: "center", marginTop: "-56px", position: "relative", border: "4px solid #fff" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1E5BB8" strokeWidth={1.9}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7h6M9 11h6M9 15h3" /></svg>
                </span>
                <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "28px", color: "#173A7A", marginTop: "14px" }}>Consultório</h3>
                <p style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#5c616d", marginTop: "10px" }}>Av. Barão do Rio Branco, 2595 — Edifício Lux, sala 1504, Centro de Juiz de Fora. Ambiente preparado e acolhedor para a sua consulta e tratamentos.</p>
              </div>
            </div>
          </div>
          <div style={{ marginTop: "30px", background: "#fff", border: "1px solid #efe9e2", borderRadius: "22px", padding: "clamp(24px,3vw,34px)", display: "flex", flexWrap: "wrap", gap: "18px 30px", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <span style={{ fontSize: "13px", fontWeight: 800, letterSpacing: ".16em", textTransform: "uppercase", color: "#868b96" }}>Parcerias</span>
            <span style={{ fontSize: "16px", fontWeight: 800, color: "#173A7A" }}>Associação dos Aposentados, Pensionistas e Idosos de Juiz de Fora</span>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E11A7C" }} />
            <span style={{ fontSize: "16px", fontWeight: 800, color: "#173A7A" }}>Plan Minas</span>
          </div>
        </div>
      </div>

      {/* ============ FAQ ============ */}
      <div id="faq" style={{ background: "#FBF7F3", borderTop: "1px solid #efe9e2" }}>
        <div style={{ maxWidth: "840px", margin: "0 auto", padding: "clamp(56px,7vw,90px) 24px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "#E11A7C" }}>Perguntas frequentes</div>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(34px,4.6vw,52px)", lineHeight: 1.05, color: "#173A7A", marginTop: "14px" }}>Dúvidas sobre o tratamento<br />de feridas em Juiz de Fora</h2>
          </div>
          <div style={{ marginTop: "42px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {[
              {
                q: "Quanto custa o tratamento de feridas em Juiz de Fora?",
                a: "O valor varia conforme o tipo e a gravidade da ferida, a frequência das trocas de curativo e as coberturas necessárias — por isso cada caso recebe uma avaliação individual. Me chame no WhatsApp para conversarmos e montar um plano de cuidado sob medida para você, no consultório ou com atendimento domiciliar em Juiz de Fora e região da Zona da Mata.",
              },
              {
                q: "O atendimento é domiciliar?",
                a: "Sim. Ofereço atendimento domiciliar em Juiz de Fora e região da Zona da Mata, indo até o conforto e a segurança da sua casa — ideal para pacientes acamados, idosos e quem está em pós-operatório. Também atendo no consultório, no Edifício Lux (sala 1504), no Centro de Juiz de Fora.",
              },
              {
                q: "O que são escaras?",
                a: "Escaras, ou lesões por pressão, são feridas que se formam na pele e nos tecidos quando uma região do corpo fica muito tempo sob pressão — comuns em pacientes acamados ou com mobilidade reduzida. Com avaliação adequada, curativos especiais e mudanças de cuidado, é possível tratar e prevenir o seu agravamento.",
              },
              {
                q: "O tratamento de feridas dói?",
                a: "O cuidado é planejado para ser o mais confortável possível. Com técnica adequada, coberturas modernas e o apoio da laserterapia, o tratamento é seguro, eficaz e indolor, respeitando sempre o seu bem-estar.",
              },
              {
                q: "A laserterapia ajuda na cicatrização?",
                a: "Sim. A laserterapia estimula a regeneração dos tecidos, reduz a inflamação, alivia a dor e acelera a cicatrização. É um recurso seguro e indolor, usado tanto no tratamento de feridas quanto na recuperação de pós-operatório e em diversas outras condições.",
              },
            ].map((faq) => (
              <details key={faq.q} style={{ background: "#fff", border: "1px solid #efe9e2", borderRadius: "16px", overflow: "hidden" }}>
                <summary style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "22px 24px", fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(19px,2.2vw,23px)", color: "#173A7A" }}>
                  {faq.q}
                  <span className="faqplus" style={{ flex: "none", fontWeight: 400, fontSize: "26px", color: "#E11A7C", lineHeight: 1 }}>+</span>
                </summary>
                <div style={{ padding: "0 24px 24px", fontSize: "15.5px", lineHeight: 1.65, color: "#5c616d" }}>{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* ============ CONTATO ============ */}
      <div id="contato" style={{ background: "#173A7A", color: "#fff", position: "relative", overflow: "hidden" }}>
        <img src="/assets/logo-mark.png" style={{ position: "absolute", right: "-90px", top: "-60px", width: "360px", opacity: 0.08 }} alt="" />
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "clamp(56px,7vw,90px) 24px", position: "relative", zIndex: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "clamp(36px,5vw,56px)" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "#FBCFE0" }}>Vamos conversar?</div>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(34px,4.6vw,52px)", lineHeight: 1.04, marginTop: "14px" }}>Agende o seu<br />atendimento</h2>
              <p style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#cdd8ee", marginTop: "16px", maxWidth: "440px" }}>Tire suas dúvidas e marque um horário pelo WhatsApp. Será um prazer cuidar de você.</p>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="wabtn" style={{ display: "inline-flex", alignItems: "center", gap: "11px", background: "#E11A7C", color: "#fff", fontWeight: 800, fontSize: "17px", padding: "17px 30px", borderRadius: "999px", marginTop: "26px", boxShadow: "0 16px 30px -10px rgba(225,26,124,.6)" }}>
                <WhatsAppIcon size={20} />
                (32) 99161-4407
              </a>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "34px" }}>
                <div style={{ display: "flex", gap: "13px", alignItems: "flex-start" }}>
                  <span style={{ flex: "none", width: "40px", height: "40px", borderRadius: "11px", background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#FBCFE0" strokeWidth={2}><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.2" /></svg>
                  </span>
                  <div style={{ fontSize: "14.5px", lineHeight: 1.45 }}><b>Endereço</b><br /><span style={{ color: "#cdd8ee" }}>Av. Barão do Rio Branco, 2595 — Ed. Lux, sala 1504 · Centro, Juiz de Fora–MG · 36070-120</span></div>
                </div>
                <div style={{ display: "flex", gap: "13px", alignItems: "flex-start" }}>
                  <span style={{ flex: "none", width: "40px", height: "40px", borderRadius: "11px", background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#FBCFE0" strokeWidth={2}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  </span>
                  <div style={{ fontSize: "14.5px", lineHeight: 1.45 }}><b>E-mail</b><br /><a href={`mailto:${EMAIL}`} style={{ color: "#cdd8ee" }}>{EMAIL}</a></div>
                </div>
                <div style={{ display: "flex", gap: "13px", alignItems: "flex-start" }}>
                  <span style={{ flex: "none", width: "40px", height: "40px", borderRadius: "11px", background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#FBCFE0" strokeWidth={2}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="#FBCFE0" stroke="none" /></svg>
                  </span>
                  <div style={{ fontSize: "14.5px", lineHeight: 1.45 }}><b>Instagram</b><br /><a href="https://instagram.com/enfbrunamorone" target="_blank" rel="noopener noreferrer" style={{ color: "#cdd8ee" }}>@enfbrunamorone</a></div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ background: "#fff", color: "#233244", borderRadius: "20px", padding: "30px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "11px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#173A7A" strokeWidth={2}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  <h3 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "25px", color: "#173A7A" }}>Horário de atendimento</h3>
                </div>
                <div style={{ marginTop: "18px", display: "flex", flexDirection: "column" }}>
                  {[
                    { day: "Segunda-feira", hours: "09:00 – 17:00", closed: false },
                    { day: "Terça-feira", hours: "09:00 – 17:00", closed: false },
                    { day: "Quarta-feira", hours: "09:00 – 17:00", closed: false },
                    { day: "Quinta-feira", hours: "09:00 – 17:00", closed: false },
                    { day: "Sexta-feira", hours: "09:00 – 17:00", closed: false },
                    { day: "Sábado", hours: "Fechado", closed: true },
                    { day: "Domingo", hours: "Fechado", closed: true },
                  ].map((row, i, arr) => (
                    <div key={row.day} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: i < arr.length - 1 ? "1px solid #f0eef1" : undefined, fontSize: "15px" }}>
                      <span style={{ fontWeight: 700, color: row.closed ? "#a6abb5" : undefined }}>{row.day}</span>
                      <span style={{ color: row.closed ? "#E11A7C" : "#3a4250", fontWeight: row.closed ? 700 : undefined }}>{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ borderRadius: "20px", height: "170px", marginTop: "18px", overflow: "hidden" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.402265996201!2d-43.35120372383781!3d-21.76468699805614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x989b5fd806281b%3A0x499b2ab11e35f413!2sCondom%C3%ADnio%20do%20Edif%C3%ADcio%20Lux%20Avenida!5e0!3m2!1spt-BR!2sbr!4v1781487950095!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ FOOTER ============ */}
      <footer style={{ background: "#0d2348", color: "#aebbd6" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "56px 24px 40px", display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.4fr", gap: "40px", flexWrap: "wrap" }}>

          {/* marca */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <img src="/assets/logo-mark.png" style={{ height: "44px" }} alt="" />
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "18px", letterSpacing: ".14em", color: "#fff" }}>BRUNA MORONE</div>
                <div style={{ fontSize: "10px", fontWeight: 800, letterSpacing: ".24em", color: "#FBCFE0", marginTop: "3px" }}>ENFERMEIRA · COREN-MG 437521</div>
              </div>
            </div>
            <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#8b9abd", marginTop: "20px", maxWidth: "260px" }}>
              Especialista em tratamento de feridas, laserterapia e atendimento domiciliar em Juiz de Fora e região da Zona da Mata.
            </p>
          </div>

          {/* navegação */}
          <div>
            <div style={{ fontSize: "11px", fontWeight: 800, letterSpacing: ".18em", textTransform: "uppercase", color: "#FBCFE0", marginBottom: "18px" }}>Navegação</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[["#topo","Início"],["#servicos","Serviços"],["#atendimento","Atendimento"],["#sobre","Sobre"],["#faq","Perguntas"],["#contato","Contato"]].map(([href, label]) => (
                <a key={href} href={href} className="footerlink">{label}</a>
              ))}
            </div>
          </div>

          {/* atendimento */}
          <div>
            <div style={{ fontSize: "11px", fontWeight: 800, letterSpacing: ".18em", textTransform: "uppercase", color: "#FBCFE0", marginBottom: "18px" }}>Atendimento</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="footerlink">Agendar pelo WhatsApp</a>
              <a href="https://instagram.com/enfbrunamorone" target="_blank" rel="noopener noreferrer" className="footerlink">Instagram</a>
            </div>
          </div>

          {/* contato */}
          <div>
            <div style={{ fontSize: "11px", fontWeight: 800, letterSpacing: ".18em", textTransform: "uppercase", color: "#FBCFE0", marginBottom: "18px" }}>Contato</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px" }}>
              <span>(32) 99161-4407</span>
              <a href={`mailto:${EMAIL}`} style={{ color: "#aebbd6" }}>{EMAIL}</a>
              <span style={{ lineHeight: 1.5 }}>Av. Barão do Rio Branco, 2595<br />Ed. Lux, sala 1504 · Centro<br />Juiz de Fora – MG</span>
            </div>
          </div>

        </div>

        {/* rodapé */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,.08)" }}>
          <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "18px 24px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "#5a6f94" }}>
            <span>© {new Date().getFullYear()} Bruna Morone · Todos os direitos reservados</span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span>COREN-MG 437521</span>
              <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "#5a6f94", display: "inline-block" }} />
              <a href="https://avelonmed.com.br/" target="_blank" rel="noopener noreferrer" style={{ color: "#7a9fd4", fontWeight: 700 }}>Criado por @AvelonMed</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ FLOATING WHATSAPP ============ */}
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" title="Falar no WhatsApp" style={{ position: "fixed", right: "22px", bottom: "22px", zIndex: 80, width: "60px", height: "60px", borderRadius: "50%", background: "#25A455", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 28px -8px rgba(37,164,85,.7)", animation: "floaty 3.5s ease-in-out infinite" }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#fff">
          <path d="M3 6.5C3 5 4 4 5.5 4h2c.6 0 1.1.4 1.3 1l.9 3c.1.5 0 1-.4 1.3l-1.2 1a11 11 0 0 0 5 5l1-1.2c.3-.4.8-.5 1.3-.4l3 .9c.6.2 1 .7 1 1.3v2c0 1.5-1 2.5-2.5 2.5A15.5 15.5 0 0 1 3 6.5Z" />
        </svg>
      </a>

    </div>
  );
}
