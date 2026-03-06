import { useState, useEffect, useRef } from "react";

/* ── Fonts + global CSS ── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Clash+Display:wght@500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #060D1A; overflow-x: hidden; cursor: none; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-thumb { background: #14B8A6; border-radius: 2px; }

    .jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
    .clash   { font-family: 'Clash Display', 'Plus Jakarta Sans', sans-serif; }

    /* ── Keyframes ── */
    @keyframes floatA   { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-20px) rotate(3deg)} }
    @keyframes floatB   { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(-2deg)} }
    @keyframes ticker   { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
    @keyframes scanline { 0%{top:-2px} 100%{top:100%} }
    @keyframes pulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.15)} }
    @keyframes ring     { 0%{transform:scale(.8);opacity:1} 100%{transform:scale(1.8);opacity:0} }
    @keyframes fadeUp   { from{opacity:0;transform:translateY(50px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes borderGlow { 0%,100%{border-color:rgba(20,184,166,.25)} 50%{border-color:rgba(20,184,166,.6)} }

    /* ── Ticker ── */
    .ticker-wrap { overflow:hidden; }
    .ticker-inner { display:flex; width:max-content; animation:ticker 22s linear infinite; }
    .ticker-inner:hover { animation-play-state:paused; }

    /* ── Card hovers ── */
    .proj-card {
      transition: transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s ease, border-color .3s ease;
    }
    .proj-card:hover {
      transform: translateY(-10px) scale(1.015);
      box-shadow: 0 28px 80px rgba(20,184,166,.18);
      border-color: rgba(20,184,166,.45) !important;
    }
    .proj-card:hover .proj-icon { color: #14B8A6; transform: scale(1.2); }
    .proj-icon { transition: color .3s, transform .3s; }
    .view-btn {
      transition: background .25s, color .25s, border-color .25s, transform .2s;
    }
    .view-btn:hover { background:#14B8A6 !important; color:#060D1A !important; border-color:#14B8A6 !important; transform:scale(1.04); }

    /* ── Service rows ── */
    .svc-row { transition: background .3s, border-color .3s, transform .3s; }
    .svc-row:hover { background:rgba(20,184,166,.06) !important; border-color:rgba(20,184,166,.4) !important; transform:translateX(6px); }

    /* ── Skill bars ── */
    .skill-fill { transition: width 1.4s cubic-bezier(.16,1,.3,1); }

    /* ── Exp timeline dots ── */
    .timeline-dot { transition: background .3s, box-shadow .3s; }
    .timeline-item:hover .timeline-dot { background:#14B8A6; box-shadow:0 0 16px rgba(20,184,166,.6); }
    .timeline-item { transition: background .3s; }
    .timeline-item:hover { background:rgba(20,184,166,.04) !important; }

    /* ── Nav links ── */
    .nav-a { position:relative; transition:color .2s; }
    .nav-a::after { content:''; position:absolute; bottom:-3px; left:0; right:0; height:2px; background:#14B8A6; transform:scaleX(0); transition:transform .25s ease; }
    .nav-a:hover::after { transform:scaleX(1); }
    .nav-a:hover { color:#14B8A6 !important; }

    /* ── Social ── */
    .soc-btn { transition:background .2s, color .2s, border-color .2s, transform .2s; }
    .soc-btn:hover { background:#14B8A6 !important; color:#060D1A !important; border-color:#14B8A6 !important; transform:translateY(-4px); }

    /* ── CTA glow ── */
    .cta-main { transition:box-shadow .25s, transform .2s; }
    .cta-main:hover { box-shadow:0 0 48px rgba(20,184,166,.55), 0 0 80px rgba(20,184,166,.2); transform:translateY(-3px); }

    /* ── Shimmer text ── */
    .shimmer-text {
      background: linear-gradient(90deg, #E2F8F5 0%, #14B8A6 30%, #5EEAD4 50%, #14B8A6 70%, #E2F8F5 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 4s linear infinite;
    }

    /* ── AI badge animation ── */
    .ai-badge { animation: borderGlow 2.5s ease-in-out infinite; }

    /* Noise */
    body::after {
      content:''; position:fixed; inset:0;
      background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      opacity:.025; pointer-events:none; z-index:9997;
    }

    @media (max-width:768px) {
      .hide-md { display:none !important; }
      .grid-2 { grid-template-columns:1fr !important; }
      .hero-h1 { font-size:clamp(2.8rem,10vw,5rem) !important; }
    }
  `}</style>
);

/* ── Scroll reveal ── */
function Reveal({ children, delay = 0, dir = "up", className = "", style: extraStyle = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const map = { up:"translateY(40px)", left:"translateX(-40px)", right:"translateX(40px)", scale:"scale(0.9)" };
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : (map[dir] || map.up),
      transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${delay}s, transform .75s cubic-bezier(.16,1,.3,1) ${delay}s`,
      ...extraStyle,
    }}>{children}</div>
  );
}

/* ── Animated counter ── */
function Counter({ to, suffix = "" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        let cur = 0; const step = to / 60;
        const t = setInterval(() => { cur += step; if (cur >= to) { setN(to); clearInterval(t); } else setN(Math.floor(cur)); }, 16);
      }
    }, { threshold: .5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ── Animated skill bar ── */
function SkillBar({ label, pct, color = "#14B8A6", delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: .4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ marginBottom: "1.1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: ".82rem", fontWeight: 600, color: "#CBD5E1" }}>{label}</span>
        <span style={{ fontSize: ".78rem", color, fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: 5, background: "rgba(255,255,255,0.07)", borderRadius: 99, overflow: "hidden" }}>
        <div className="skill-fill" style={{
          height: "100%", borderRadius: 99,
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          width: vis ? `${pct}%` : "0%",
          transitionDelay: `${delay}s`,
          boxShadow: `0 0 10px ${color}55`,
        }} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const PROJECTS = [
  { title:"Brochures",            tag:"Print · B2B Collateral", emoji:"📄", desc:"Multi-page sales brochures crafted for U.S. B2B enterprises — clear messaging, premium layout.", link:"https://drive.google.com/drive/folders/1n2Fh5CLcaOHZu0OLjExh1PWt6AgtP5eB?usp=sharing" },
  { title:"High-Impact Flyers",   tag:"Print · Direct Response", emoji:"⚡", desc:"Attention-stopping flyers built to drive immediate action and measurable results.", link:"https://drive.google.com/drive/folders/1SitY2QyAG1RTafTFRGCszooE_J3hXPKr?usp=drive_link" },
  { title:"Social Ad Suites",     tag:"Digital · Social Media",  emoji:"📱", desc:"Full ad kits for FB, IG & LinkedIn — sized, branded, and conversion-optimised.", link:"https://drive.google.com/drive/folders/1HdAGACshgVjiwBj58ftLMbe-wTsMb636?usp=drive_link" },
  { title:"Motion Graphics Reel", tag:"Motion · Video",          emoji:"🎬", desc:"Animated brand content, product explainers & social reels for tech companies.", link:"https://drive.google.com/drive/folders/1S8faxwL1C1QQb-_W2KOPYaC4uNCtmd_k?usp=drive_link" },
  { title:"Trade Show Signage",   tag:"Print · Events",          emoji:"🏛️", desc:"Booth systems, pull-up banners & large-format displays that own the show floor.", link:"https://drive.google.com/drive/folders/1_0fSmU3emhrgJHfJ40PkNbFr4ZrqJMg3?usp=drive_link" },
  { title:"Poster Design",        tag:"Print · Brand Art",       emoji:"🎨", desc:"Event & campaign posters with bold visual hierarchy and unforgettable impact.", link:"https://drive.google.com/drive/folders/1oJfOCpEYjvuAhfKchTylKmqzZfd-8WFh?usp=drive_link" },
  { title:"WordPress Websites",   tag:"Web · Development",       emoji:"🌐", desc:"Custom WP sites for B2B & service brands — fast, responsive, conversion-first.", link:"https://drive.google.com/drive/folders/1VHg6bE3pYV7Mit62sR1VfZg0_K6Mv2WF?usp=drive_link" },
];

const EXPERIENCE = [
  { co:"The D2D Experts",         role:"Senior Graphic Designer",            period:"Jan 2024 – Jan 2026", color:"#14B8A6", desc:"Delivered high-impact designs across print, digital & social. Created Instagram posts, motion graphics, signature cards, value recognition graphics & event materials. Produced responsive visual assets for web projects, ensuring brand consistency. Contributed brochures, flyers & trade show signage." },
  { co:"AdBuddy",                 role:"Lead Designer & Visual Strategist",  period:"Jun 2021 – Jan 2024", color:"#38BDF8", desc:"Led visual strategy, branding & layout development for print and digital media. Drove team collaboration to deliver impactful marketing collateral. Committed to client business growth through innovative design and strategic creativity." },
  { co:"Supremo INDIA P. Limited",role:"Graphic Designer & Digital Marketer",period:"Dec 2015 – May 2021", color:"#818CF8", desc:"Created compelling designs for logos, websites, social media & marketing materials. Developed digital marketing strategies to boost brand awareness. Proficient WordPress customisation delivering seamless user experiences." },
  { co:"Unlockstore (SpaceHash)",  role:"Graphic Designer",                   period:"Jan 2013 – Sep 2013", color:"#34D399", desc:"Logo design, web banners, app layouts for Locatier & SpotMyBike, Facebook covers and ad banners." },
  { co:"Expert Computer",          role:"Part-Time Computer Faculty",         period:"Jun 2012 – Dec 2012", color:"#FB923C", desc:"Delivered engaging instruction in MS Office, Corel Draw, Photoshop & Tally. Empowered students with practical digital skills." },
];

const SKILLS = [
  { label:"Photoshop",      pct:90, color:"#31A8FF" },
  { label:"CorelDRAW",      pct:90, color:"#14B8A6" },
  { label:"After Effects",  pct:70, color:"#9999FF" },
  { label:"WordPress",      pct:75, color:"#38BDF8" },
  { label:"Illustrator",    pct:60, color:"#FF9A00" },
  { label:"Microsoft Office",pct:70, color:"#34D399" },
];

const SERVICES = [
  { num:"01", icon:"◈", title:"Brand Evolution",       desc:"Complete identity systems — logos, guidelines & collateral that scale with your business." },
  { num:"02", icon:"⬡", title:"B2B Sales Collateral",  desc:"Brochures, pitch decks & kits engineered for enterprise sales cycles." },
  { num:"03", icon:"▷", title:"Motion Graphics",       desc:"Animated reels, social ads & product explainers that command attention." },
  { num:"04", icon:"◻", title:"Trade Show & Print",    desc:"Large-format signage, booth systems & event design that dominate physical spaces." },
];

const TECH_TAGS = [
  "Digital Design","Print Media","Logo Design","Branding","SEO","Social Media",
  "Video Editing","Google Ads","Facebook Ads","LinkedIn Ads","SMM","PPC",
  "Google Analytics","Facebook Pixel","WordPress","UI/UX Design","App Design",
  "JavaScript","ReactJs","NodeJs","jQuery","Bootstrap","SQL","MongoDB","PHP","Git",
];

const AI_TOOLS = [
  { name:"ChatGPT / GPT-4",  use:"Copywriting, content strategy, brief writing" },
  { name:"Adobe Firefly",    use:"AI-assisted image generation & brand assets" },
  { name:"Midjourney",       use:"Concept art, mood boards & visual ideation" },
  { name:"Canva AI",         use:"Rapid design iteration & client presentations" },
  { name:"Kling / RunwayML", use:"AI video & motion graphics acceleration" },
  { name:"Claude AI",        use:"Research, workflow automation & strategy" },
];

const CERTS = [
  { name:"Google Ads Display Certification",  issuer:"Google",          year:"2022" },
  { name:"Digital Marketing Course",          issuer:"Digital Deepak",  year:"2021" },
  { name:"Bachelor of Computer Application",  issuer:"V.N.S.G.U Surat", year:"2015" },
  { name:"Diploma — Computer Office Expert",  issuer:"S.K. Computer Academy", year:"2011" },
];

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
export default function Portfolio() {
  const [mouse, setMouse]   = useState({ x: -200, y: -200 });
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const mv = (e) => setMouse({ x: e.clientX, y: e.clientY });
    const sc = () => setScrollY(window.scrollY);
    window.addEventListener("mousemove", mv);
    window.addEventListener("scroll", sc, { passive: true });
    return () => { window.removeEventListener("mousemove", mv); window.removeEventListener("scroll", sc); };
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  /* colour tokens */
  const C = {
    bg:      "#060D1A",
    surface: "#0C1628",
    card:    "#0F1E35",
    border:  "rgba(20,184,166,.15)",
    teal:    "#14B8A6",
    tealL:   "#5EEAD4",
    sky:     "#38BDF8",
    navy:    "#1E3A5F",
    text:    "#E2E8F0",
    muted:   "#64748B",
    dim:     "#334155",
  };

  return (
    <div className="jakarta" style={{ background: C.bg, color: C.text, minHeight: "100vh", overflowX: "hidden" }}>
      <GlobalStyles />

      {/* ── Custom cursor ── */}
      <div style={{ position:"fixed", zIndex:10000, pointerEvents:"none", left: mouse.x, top: mouse.y, transform:"translate(-50%,-50%)" }}>
        <div style={{ width:10, height:10, borderRadius:"50%", background: C.teal, boxShadow:`0 0 18px ${C.teal}, 0 0 36px rgba(20,184,166,.4)` }} />
      </div>
      <div style={{
        position:"fixed", zIndex:9999, pointerEvents:"none",
        left: mouse.x, top: mouse.y, transform:"translate(-50%,-50%)",
        width:38, height:38, border:`1px solid rgba(20,184,166,.4)`, borderRadius:"50%",
        transition:"left .12s ease, top .12s ease",
      }} />

      {/* ── Background ── */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
        {/* grid */}
        <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(rgba(20,184,166,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,.04) 1px, transparent 1px)`, backgroundSize:"72px 72px" }} />
        {/* orbs */}
        <div style={{ position:"absolute", top:"5%", right:"-8%", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle, rgba(20,184,166,.10) 0%, transparent 65%)", animation:"floatA 10s ease-in-out infinite" }} />
        <div style={{ position:"absolute", bottom:"0%", left:"-10%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(56,189,248,.07) 0%, transparent 65%)", animation:"floatB 13s ease-in-out infinite" }} />
        <div style={{ position:"absolute", top:"55%", left:"45%", width:350, height:350, borderRadius:"50%", background:"radial-gradient(circle, rgba(129,140,248,.07) 0%, transparent 65%)", animation:"floatA 16s ease-in-out infinite reverse" }} />
        {/* floating shapes */}
        {[[80,"8%","18%","rgba(20,184,166,.12)"],[50,"82%","12%","rgba(56,189,248,.14)"],[70,"68%","60%","rgba(129,140,248,.10)"],[45,"18%","72%","rgba(20,184,166,.12)"]].map(([s,l,t,c],i)=>(
          <div key={i} style={{ position:"absolute", left:l, top:t, width:s, height:s, border:`1px solid ${c}`, borderRadius: i%2===0 ? "30% 70% 70% 30%/30% 30% 70% 70%" : "50%", animation:`floatB ${15+i*3}s ease-in-out ${i*2}s infinite` }} />
        ))}
      </div>

      {/* ══════════ NAV ══════════ */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:500,
        padding:"1rem 2.5rem", display:"flex", alignItems:"center", justifyContent:"space-between",
        background: scrollY>70 ? "rgba(6,13,26,.92)" : "transparent",
        backdropFilter: scrollY>70 ? "blur(20px)" : "none",
        borderBottom: scrollY>70 ? `1px solid ${C.border}` : "none",
        transition:"all .4s ease",
      }}>
        <div className="clash" style={{ fontSize:"1.5rem", fontWeight:700, letterSpacing:"-.01em" }}>
          KJ<span style={{ color: C.teal }}>.</span>
        </div>
        <div className="hide-md" style={{ display:"flex", gap:"2.5rem" }}>
          {[["work","Work"],["experience","Experience"],["skills","Skills"],["services","Services"],["contact","Contact"]].map(([id,lb])=>(
            <button key={id} className="nav-a" onClick={()=>go(id)} style={{ background:"none",border:"none",cursor:"pointer",fontSize:".84rem",fontWeight:600,color:"rgba(226,232,240,.6)",letterSpacing:".04em" }}>{lb}</button>
          ))}
        </div>
        <a href="https://www.upwork.com/freelancers/kition" target="_blank" rel="noreferrer"
           className="cta-main" style={{ background:`linear-gradient(135deg,${C.teal},${C.sky})`,color:"#060D1A",padding:".6rem 1.4rem",borderRadius:7,fontSize:".82rem",fontWeight:700,letterSpacing:".03em",textDecoration:"none",display:"inline-block" }}>
          Hire on Upwork ↗
        </a>
      </nav>

      {menuOpen && (
        <div style={{ position:"fixed",inset:0,zIndex:499,background:"rgba(6,13,26,.97)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"2.5rem" }}>
          {[["work","Work"],["experience","Experience"],["skills","Skills"],["contact","Contact"]].map(([id,lb])=>(
            <button key={id} onClick={()=>go(id)} className="clash" style={{ background:"none",border:"none",cursor:"pointer",fontSize:"3rem",color:C.text,fontWeight:700 }}>{lb}</button>
          ))}
        </div>
      )}

      {/* ══════════ HERO ══════════ */}
      <section style={{ minHeight:"100vh",display:"flex",alignItems:"center",padding:"8rem 2.5rem 4rem",position:"relative",zIndex:1,overflow:"hidden" }}>
        {/* scan line */}
        <div style={{ position:"absolute",left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${C.teal}66,transparent)`,animation:"scanline 5s linear infinite",pointerEvents:"none",zIndex:2 }} />

        <div style={{ maxWidth:1200,margin:"0 auto",width:"100%",position:"relative",zIndex:3 }}>
          {/* Badge */}
          <div style={{ animation:"fadeIn .6s ease .1s both", display:"inline-flex",alignItems:"center",gap:10,border:`1px solid rgba(20,184,166,.3)`,background:"rgba(20,184,166,.06)",borderRadius:6,padding:".4rem 1rem",marginBottom:"2rem" }}>
            <div style={{ position:"relative",width:8,height:8 }}>
              <div style={{ width:8,height:8,borderRadius:"50%",background:"#4ADE80",boxShadow:"0 0 10px #4ADE80" }} />
              <div style={{ position:"absolute",inset:-4,borderRadius:"50%",border:"1px solid rgba(74,222,128,.5)",animation:"ring 1.8s ease-out infinite" }} />
            </div>
            <span style={{ fontSize:".72rem",letterSpacing:".16em",textTransform:"uppercase",color:"#4ADE80",fontWeight:700 }}>Available · IST UTC+5:30 · USD Pricing Accepted</span>
          </div>

          {/* Headline */}
          <h1 className="clash hero-h1" style={{ fontSize:"clamp(3.5rem,9.5vw,9rem)",lineHeight:.92,letterSpacing:"-.03em",marginBottom:"1rem",animation:"fadeUp .8s cubic-bezier(.16,1,.3,1) .15s both" }}>
            <span style={{ display:"block" }}>10 YEARS OF</span>
            <span className="shimmer-text" style={{ display:"block" }}>DESIGNING</span>
            <span style={{ display:"block" }}>MARKET <span style={{ color: C.teal }}>LEADERS.</span></span>
          </h1>

          {/* Sub + CTAs */}
          <div style={{ display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:"2rem",marginTop:"2.5rem",animation:"fadeUp .8s cubic-bezier(.16,1,.3,1) .35s both" }}>
            <p style={{ fontSize:"clamp(.95rem,1.8vw,1.15rem)",color:"rgba(226,232,240,.6)",fontWeight:300,lineHeight:1.7,maxWidth:500 }}>
              Senior Visual Strategist specialising in<br/>
              <strong style={{ color: C.text, fontWeight:600 }}>U.S. Tech &amp; B2B Brands.</strong>{" "}
              Brand systems, motion, print &amp; web — end-to-end.
            </p>
            <div style={{ display:"flex",gap:"1rem",flexWrap:"wrap" }}>
              <a href="https://www.upwork.com/freelancers/kition" target="_blank" rel="noreferrer"
                 className="cta-main" style={{ display:"inline-flex",alignItems:"center",gap:8,background:`linear-gradient(135deg,${C.teal},${C.sky})`,color:"#060D1A",padding:"1rem 2rem",borderRadius:7,fontSize:".92rem",fontWeight:700,textDecoration:"none" }}>
                View My Upwork ↗
              </a>
              <button onClick={()=>go("work")} style={{ background:"transparent",border:`1px solid rgba(20,184,166,.35)`,color: C.teal,padding:"1rem 2rem",borderRadius:7,fontSize:".92rem",fontWeight:600,cursor:"pointer",transition:"background .2s" }}
                onMouseOver={e=>e.currentTarget.style.background="rgba(20,184,166,.1)"} onMouseOut={e=>e.currentTarget.style.background="transparent"}>
                See Work ↓
              </button>
            </div>
          </div>

          {/* Stats strip */}
          <div style={{ display:"flex",flexWrap:"wrap",gap:"3rem",marginTop:"5rem",animation:"fadeUp .8s cubic-bezier(.16,1,.3,1) .5s both" }}>
            {[["10+","Years Experience"],["100%","Job Success"],["500+","Projects"],["5","Companies Served"]].map(([n,l])=>(
              <div key={l} style={{ borderLeft:`2px solid ${C.teal}`,paddingLeft:"1rem" }}>
                <div className="clash" style={{ fontSize:"2.2rem",color: C.teal,lineHeight:1,fontWeight:700 }}>{n}</div>
                <div style={{ fontSize:".75rem",color: C.muted,letterSpacing:".1em",textTransform:"uppercase",marginTop:3 }}>{l}</div>
              </div>
            ))}
            <div style={{ flex:1,height:1,background:`linear-gradient(90deg,rgba(20,184,166,.35),transparent)`,alignSelf:"center",minWidth:60 }} />
            <span style={{ fontSize:".73rem",color: C.dim,letterSpacing:".1em",alignSelf:"center" }}>SURAT · INDIA</span>
          </div>
        </div>
      </section>

      {/* ══════════ TICKER ══════════ */}
      <div className="ticker-wrap" style={{ borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`,padding:"1rem 0",background:"rgba(20,184,166,.03)",position:"relative",zIndex:1 }}>
        <div className="ticker-inner">
          {["Brand Identity","Motion Graphics","B2B Collateral","Trade Show Design","WordPress Dev","Social Ads","Poster Design","Print Media","UI/UX Design","Digital Marketing","AI-Powered Design"].flatMap((t,i)=>[
            <span key={`a${i}`} style={{ padding:"0 2.5rem",fontSize:".75rem",letterSpacing:".18em",textTransform:"uppercase",color:"rgba(226,232,240,.2)",fontWeight:600 }}>{t}</span>,
            <span key={`s${i}`} style={{ color: C.teal,fontSize:".9rem" }}>✦</span>,
          ]).concat(
            ["Brand Identity","Motion Graphics","B2B Collateral","Trade Show Design","WordPress Dev","Social Ads","Poster Design","Print Media","UI/UX Design","Digital Marketing","AI-Powered Design"].flatMap((t,i)=>[
              <span key={`b${i}`} style={{ padding:"0 2.5rem",fontSize:".75rem",letterSpacing:".18em",textTransform:"uppercase",color:"rgba(226,232,240,.2)",fontWeight:600 }}>{t}</span>,
              <span key={`t${i}`} style={{ color: C.teal,fontSize:".9rem" }}>✦</span>,
            ])
          )}
        </div>
      </div>

      {/* ══════════ STATS CARDS ══════════ */}
      <section style={{ padding:"6rem 2.5rem",position:"relative",zIndex:1 }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal><div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} /><p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:32 }}>Verified Numbers</p></Reveal>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1px",background: C.border,borderRadius:16,overflow:"hidden",border:`1px solid ${C.border}` }}>
            {[["10+","Years","Industry since 2015"],["100%","Job Success","Upwork Top Rated"],["500+","Projects","Across 15+ industries"],["4","Countries","U.S., UK, AUS & IN"]].map(([n,l,s],i)=>(
              <Reveal key={l} delay={i*.1}>
                <div style={{ background: C.bg,padding:"2.5rem 2rem",transition:"background .3s" }}
                  onMouseOver={e=>e.currentTarget.style.background="rgba(20,184,166,.05)"} onMouseOut={e=>e.currentTarget.style.background= C.bg}>
                  <div className="clash" style={{ fontSize:"clamp(3rem,6vw,4.5rem)",color: C.teal,lineHeight:1,marginBottom:8 }}>
                    <Counter to={parseInt(n)} suffix={n.replace(/\d/g,"")} />
                  </div>
                  <div style={{ fontWeight:700,fontSize:".92rem",marginBottom:4 }}>{l}</div>
                  <div style={{ fontSize:".75rem",color: C.muted }}>{s}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section id="services" style={{ padding:"2rem 2.5rem 6rem",position:"relative",zIndex:1 }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal style={{ marginBottom:"3rem" }}>
            <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
            <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:16 }}>What I Do</p>
            <h2 className="clash" style={{ fontSize:"clamp(2rem,5vw,4rem)",letterSpacing:"-.02em",lineHeight:.95 }}>
              FOCUSED ON WHAT<br/><span style={{ color: C.teal }}>MOVES THE NEEDLE.</span>
            </h2>
          </Reveal>
          {SERVICES.map((s,i)=>(
            <Reveal key={s.title} delay={i*.07}>
              <div className="svc-row" style={{ display:"flex",alignItems:"center",gap:"1.5rem",border:`1px solid ${C.border}`,borderRadius:10,padding:"1.6rem 2rem",background:"rgba(255,255,255,.01)",marginBottom:".75rem",cursor:"default" }}>
                <span style={{ fontSize:".72rem",color: C.teal,fontWeight:800,fontFamily:"monospace",minWidth:28 }}>{s.num}</span>
                <span style={{ fontSize:"1.6rem",minWidth:32 }}>{s.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700,fontSize:".98rem",marginBottom:4 }}>{s.title}</div>
                  <div style={{ fontSize:".82rem",color: C.muted,lineHeight:1.6 }}>{s.desc}</div>
                </div>
                <span style={{ color: C.teal,opacity:.5,fontSize:"1.1rem" }}>→</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════ PORTFOLIO ══════════ */}
      <section id="work" style={{ padding:"2rem 2.5rem 6rem",position:"relative",zIndex:1 }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal>
            <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"3rem",flexWrap:"wrap",gap:"1rem" }}>
              <div>
                <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
                <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:10 }}>Selected Work</p>
                <h2 className="clash" style={{ fontSize:"clamp(2rem,5vw,4rem)",letterSpacing:"-.02em",lineHeight:.95 }}>THE WORK<span style={{ color: C.teal }}>.</span></h2>
              </div>
              <a href="https://www.upwork.com/freelancers/kition" target="_blank" rel="noreferrer"
                 style={{ fontSize:".82rem",color: C.teal,borderBottom:`1px solid rgba(20,184,166,.4)`,paddingBottom:2,textDecoration:"none",transition:"opacity .2s" }}
                 onMouseOver={e=>e.currentTarget.style.opacity=".7"} onMouseOut={e=>e.currentTarget.style.opacity="1"}>
                All work on Upwork ↗
              </a>
            </div>
          </Reveal>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:"1.1rem" }}>
            {PROJECTS.map((p,i)=>(
              <Reveal key={p.title} delay={(i%3)*.08}>
                <div className="proj-card" style={{ background: C.card,border:`1px solid rgba(255,255,255,.06)`,borderRadius:14,overflow:"hidden",display:"flex",flexDirection:"column",height:"100%" }}>
                  {/* header */}
                  <div style={{ padding:"2rem 1.8rem 1.4rem",background:`linear-gradient(135deg,rgba(20,184,166,.07),transparent)`,borderBottom:`1px solid rgba(20,184,166,.1)`,position:"relative",overflow:"hidden" }}>
                    <div style={{ position:"absolute",top:0,right:0,width:70,height:70,background:"radial-gradient(circle at top right,rgba(20,184,166,.12),transparent)" }} />
                    <span style={{ fontSize:"2.2rem",display:"block",marginBottom:".8rem" }}>{p.emoji}</span>
                    <p style={{ fontSize:".68rem",letterSpacing:".14em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:5 }}>{p.tag}</p>
                    <h3 style={{ fontSize:"1.05rem",fontWeight:700 }}>{p.title}</h3>
                  </div>
                  {/* body */}
                  <div style={{ padding:"1.4rem 1.8rem 1.8rem",flex:1,display:"flex",flexDirection:"column",gap:"1rem" }}>
                    <p style={{ fontSize:".83rem",color: C.muted,lineHeight:1.65 }}>{p.desc}</p>
                    <a href={p.link} target="_blank" rel="noreferrer"
                       className="view-btn" style={{ marginTop:"auto",display:"inline-flex",alignItems:"center",gap:7,border:`1px solid rgba(20,184,166,.3)`,color: C.teal,padding:".6rem 1.1rem",borderRadius:6,fontSize:".8rem",fontWeight:700,textDecoration:"none",alignSelf:"flex-start",background:"transparent" }}>
                      ↗ View Project
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ EXPERIENCE ══════════ */}
      <section id="experience" style={{ padding:"2rem 2.5rem 6rem",position:"relative",zIndex:1,background:"rgba(20,184,166,.02)" }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal>
            <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
            <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:10 }}>Career</p>
            <h2 className="clash" style={{ fontSize:"clamp(2rem,5vw,4rem)",letterSpacing:"-.02em",lineHeight:.95,marginBottom:"3rem" }}>
              WORK <span style={{ color: C.teal }}>EXPERIENCE.</span>
            </h2>
          </Reveal>
          <div style={{ position:"relative",paddingLeft:40 }}>
            {/* timeline line */}
            <div style={{ position:"absolute",left:8,top:12,bottom:12,width:2,background:`linear-gradient(to bottom,${C.teal},rgba(20,184,166,.1))` }} />
            {EXPERIENCE.map((e,i)=>(
              <Reveal key={e.co} delay={i*.08}>
                <div className="timeline-item" style={{ position:"relative",marginBottom:"1.5rem",padding:"1.6rem 1.8rem",border:`1px solid rgba(255,255,255,.05)`,borderRadius:12,background: C.card,transition:"background .3s" }}>
                  {/* dot */}
                  <div className="timeline-dot" style={{ position:"absolute",left:-38,top:"50%",transform:"translateY(-50%)",width:14,height:14,borderRadius:"50%",background: C.dim,border:`2px solid ${e.color}`,boxShadow:`0 0 10px ${e.color}40`,transition:"background .3s,box-shadow .3s" }} />
                  <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem",marginBottom:8 }}>
                    <div>
                      <h3 style={{ fontWeight:700,fontSize:"1rem",marginBottom:3 }}>{e.co}</h3>
                      <span style={{ fontSize:".78rem",color: e.color,fontWeight:600 }}>{e.role}</span>
                    </div>
                    <span style={{ fontSize:".74rem",color: C.muted,fontWeight:500,whiteSpace:"nowrap",background:`rgba(20,184,166,.08)`,border:`1px solid rgba(20,184,166,.15)`,padding:".25rem .7rem",borderRadius:99 }}>{e.period}</span>
                  </div>
                  <p style={{ fontSize:".83rem",color: C.muted,lineHeight:1.65 }}>{e.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SKILLS ══════════ */}
      <section id="skills" style={{ padding:"2rem 2.5rem 6rem",position:"relative",zIndex:1 }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal>
            <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
            <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:10 }}>Proficiency</p>
            <h2 className="clash" style={{ fontSize:"clamp(2rem,5vw,4rem)",letterSpacing:"-.02em",lineHeight:.95,marginBottom:"3rem" }}>
              SKILLS &amp; <span style={{ color: C.teal }}>TOOLS.</span>
            </h2>
          </Reveal>

          <div className="grid-2" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3rem" }}>
            {/* Skills bars */}
            <div>
              <Reveal><h3 style={{ fontSize:".78rem",letterSpacing:".14em",textTransform:"uppercase",color: C.muted,marginBottom:"1.5rem",fontWeight:700 }}>Working Skills</h3></Reveal>
              {SKILLS.map((s,i)=><SkillBar key={s.label} {...s} delay={i*.08} />)}
            </div>

            {/* Knowledge tags */}
            <div>
              <Reveal>
                <h3 style={{ fontSize:".78rem",letterSpacing:".14em",textTransform:"uppercase",color: C.muted,marginBottom:"1.5rem",fontWeight:700 }}>Knowledge Areas</h3>
                <div style={{ display:"flex",flexWrap:"wrap",gap:".5rem",marginBottom:"2.5rem" }}>
                  {TECH_TAGS.map(t=>(
                    <span key={t} style={{ background:"rgba(20,184,166,.07)",border:`1px solid rgba(20,184,166,.18)`,borderRadius:6,padding:".3rem .7rem",fontSize:".76rem",color:"#94A3B8",cursor:"default",transition:"all .2s" }}
                      onMouseOver={e=>{ e.currentTarget.style.background="rgba(20,184,166,.15)"; e.currentTarget.style.color= C.tealL; }}
                      onMouseOut={e=>{ e.currentTarget.style.background="rgba(20,184,166,.07)"; e.currentTarget.style.color="#94A3B8"; }}>
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Education */}
              <Reveal delay={.1}>
                <h3 style={{ fontSize:".78rem",letterSpacing:".14em",textTransform:"uppercase",color: C.muted,marginBottom:"1.2rem",fontWeight:700 }}>Education</h3>
                {[["Bachelor of Computer Application (BCA)","V.N.S.G.U – Surat, Gujarat","2012–2015"],["Diploma in Computer Office Expert","S.K. Computer Academy – Surat","2011"]].map(([d,s,y])=>(
                  <div key={d} style={{ marginBottom:"1rem",paddingLeft:"1rem",borderLeft:`2px solid rgba(20,184,166,.3)` }}>
                    <div style={{ fontWeight:600,fontSize:".88rem",marginBottom:2 }}>{d}</div>
                    <div style={{ fontSize:".76rem",color: C.muted }}>{s} · {y}</div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>

          {/* Office Suite */}
          <Reveal delay={.1} style={{ marginTop:"2.5rem" }}>
            <h3 style={{ fontSize:".78rem",letterSpacing:".14em",textTransform:"uppercase",color: C.muted,marginBottom:"1.2rem",fontWeight:700 }}>Office & Collaboration Tools</h3>
            <div style={{ display:"flex",flexWrap:"wrap",gap:".6rem" }}>
              {["ClickUp","Trello","Slack","Airtable","Notion","Figma","Canva"].map(t=>(
                <span key={t} style={{ background: C.card,border:`1px solid rgba(255,255,255,.08)`,borderRadius:8,padding:".35rem .85rem",fontSize:".8rem",color:"#94A3B8",fontWeight:500 }}>{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ AI EXPERIENCE ══════════ */}
      <section style={{ padding:"2rem 2.5rem 6rem",position:"relative",zIndex:1,background:"rgba(20,184,166,.025)" }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal>
            <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
            <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:10 }}>Modern Workflow</p>
            <h2 className="clash" style={{ fontSize:"clamp(2rem,5vw,4rem)",letterSpacing:"-.02em",lineHeight:.95,marginBottom:"2rem" }}>
              AI-POWERED <span style={{ color: C.teal }}>DESIGN.</span>
            </h2>
            <p style={{ fontSize:".95rem",color: C.muted,maxWidth:560,lineHeight:1.7,marginBottom:"2.5rem",fontWeight:300 }}>
              Integrating the latest AI tools into the creative workflow — delivering faster, smarter, and more impactful results for clients.
            </p>
          </Reveal>

          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:"1rem" }}>
            {AI_TOOLS.map((a,i)=>(
              <Reveal key={a.name} delay={i*.07}>
                <div className="ai-badge" style={{ border:`1px solid rgba(20,184,166,.2)`,borderRadius:12,padding:"1.5rem",background: C.card,display:"flex",gap:"1rem",alignItems:"flex-start" }}>
                  <div style={{ width:36,height:36,borderRadius:8,background:"rgba(20,184,166,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",flexShrink:0 }}>🤖</div>
                  <div>
                    <div style={{ fontWeight:700,fontSize:".9rem",marginBottom:4,color: C.tealL }}>{a.name}</div>
                    <div style={{ fontSize:".78rem",color: C.muted,lineHeight:1.55 }}>{a.use}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CERTIFICATIONS ══════════ */}
      <section style={{ padding:"2rem 2.5rem 6rem",position:"relative",zIndex:1 }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal>
            <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
            <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:10 }}>Credentials</p>
            <h2 className="clash" style={{ fontSize:"clamp(2rem,5vw,4rem)",letterSpacing:"-.02em",lineHeight:.95,marginBottom:"2.5rem" }}>
              CERTIFICATIONS<span style={{ color: C.teal }}>.</span>
            </h2>
          </Reveal>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"1rem" }}>
            {CERTS.map((c,i)=>(
              <Reveal key={c.name} delay={i*.07}>
                <div style={{ border:`1px solid rgba(255,255,255,.06)`,borderRadius:12,padding:"1.4rem 1.6rem",background: C.card,transition:"border-color .3s" }}
                  onMouseOver={e=>e.currentTarget.style.borderColor="rgba(20,184,166,.35)"} onMouseOut={e=>e.currentTarget.style.borderColor="rgba(255,255,255,.06)"}>
                  <div style={{ fontSize:"1.5rem",marginBottom:".7rem" }}>🏅</div>
                  <div style={{ fontWeight:700,fontSize:".88rem",marginBottom:4 }}>{c.name}</div>
                  <div style={{ fontSize:".75rem",color: C.muted }}>{c.issuer} · {c.year}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" style={{ padding:"2rem 2.5rem 8rem",position:"relative",zIndex:1 }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <Reveal>
            <div style={{ border:`1px solid rgba(20,184,166,.2)`,borderRadius:22,padding:"clamp(2rem,5vw,5rem)",background:"rgba(20,184,166,.03)",position:"relative",overflow:"hidden" }}>
              {/* decorative bg text */}
              <div className="clash" style={{ position:"absolute",bottom:"-1.5rem",right:"-1rem",fontSize:"clamp(5rem,14vw,12rem)",color:"rgba(20,184,166,.04)",lineHeight:1,pointerEvents:"none",userSelect:"none",letterSpacing:"-.02em" }}>HIRE</div>
              <div style={{ position:"absolute",top:"-60px",right:"-60px",width:300,height:300,borderRadius:"50%",background:`radial-gradient(circle,rgba(20,184,166,.08) 0%,transparent 70%)`,pointerEvents:"none" }} />

              <div style={{ width:32,height:2,background: C.teal,marginBottom:12 }} />
              <p style={{ fontSize:".72rem",letterSpacing:".18em",textTransform:"uppercase",color: C.teal,fontWeight:700,marginBottom:16 }}>Let's Build Together</p>
              <h2 className="clash" style={{ fontSize:"clamp(2rem,6vw,5rem)",letterSpacing:"-.02em",lineHeight:.92,marginBottom:"1.5rem" }}>
                READY TO CREATE<br/><span style={{ color: C.teal }}>SOMETHING GREAT?</span>
              </h2>
              <p style={{ fontSize:".95rem",color: C.muted,maxWidth:480,lineHeight:1.7,marginBottom:"2.5rem",fontWeight:300 }}>
                Available for U.S. &amp; international projects. 48-hour response guaranteed. USD pricing via Wise, PayPal or Upwork Escrow.
              </p>

              <div style={{ display:"flex",gap:"1rem",flexWrap:"wrap",marginBottom:"3rem" }}>
                <a href="https://www.upwork.com/freelancers/kition" target="_blank" rel="noreferrer"
                   className="cta-main" style={{ display:"inline-flex",alignItems:"center",gap:8,background:`linear-gradient(135deg,${C.teal},${C.sky})`,color:"#060D1A",padding:"1rem 2rem",borderRadius:7,fontSize:".92rem",fontWeight:700,textDecoration:"none" }}>
                  Hire on Upwork ↗
                </a>
                <a href="https://www.linkedin.com/in/kition/" target="_blank" rel="noreferrer"
                   style={{ display:"inline-flex",alignItems:"center",gap:8,border:`1px solid rgba(20,184,166,.3)`,color: C.teal,padding:"1rem 2rem",borderRadius:7,fontSize:".92rem",fontWeight:600,textDecoration:"none",transition:"background .2s" }}
                   onMouseOver={e=>e.currentTarget.style.background="rgba(20,184,166,.08)"} onMouseOut={e=>e.currentTarget.style.background="transparent"}>
                  View LinkedIn
                </a>
              </div>

              <div style={{ height:1,background:`rgba(20,184,166,.15)`,marginBottom:"2rem" }} />

              <div style={{ display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap" }}>
                <span style={{ fontSize:".72rem",letterSpacing:".15em",textTransform:"uppercase",color: C.dim }}>Profiles</span>
                {[["LinkedIn","https://www.linkedin.com/in/kition/"],["Behance","https://behance.net/JotangiyaKishan"],["Upwork","https://www.upwork.com/freelancers/kition"],["Fiverr","https://www.fiverr.com"]].map(([lb,url])=>(
                  <a key={lb} href={url} target="_blank" rel="noreferrer"
                     className="soc-btn" style={{ padding:".45rem 1rem",border:`1px solid rgba(20,184,166,.2)`,borderRadius:6,fontSize:".8rem",fontWeight:700,color:"rgba(226,232,240,.55)",textDecoration:"none",background:"transparent" }}>
                    {lb} ↗
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ borderTop:`1px solid rgba(20,184,166,.1)`,padding:"1.5rem 2.5rem",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem",position:"relative",zIndex:1 }}>
        <span className="clash" style={{ fontSize:"1.3rem",fontWeight:700 }}>KJ<span style={{ color: C.teal }}>.</span></span>
        <span style={{ fontSize:".73rem",color: C.dim }}>© 2025 Kishan Jotangiya — adbuddy.in</span>
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
          style={{ background:"none",border:`1px solid rgba(20,184,166,.25)`,borderRadius:5,color: C.teal,padding:".35rem .85rem",cursor:"pointer",fontSize:".73rem",fontWeight:700,transition:"background .2s" }}
          onMouseOver={e=>e.currentTarget.style.background="rgba(20,184,166,.1)"} onMouseOut={e=>e.currentTarget.style.background="none"}>
          TOP ↑
        </button>
      </footer>
    </div>
  );
}
