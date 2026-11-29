"use client";
import { useEffect, useState } from "react";
import { ArrowRight, ShieldCheck, Globe2, ChartNoAxesCombined, CircleDollarSign, Headphones, PlayCircle, Users, WalletCards, UserRoundPlus, LogIn, ArrowDownToLine, MessageCircle, Send, Bot, X } from "lucide-react";
import AuthPanel from "./AuthPanel";
import LiveMarketBoard from "./LiveMarketBoard";

const steps=[
 {title:"Create an account",text:"Register with your email and set up secure access to your personal 0KX account.",image:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",number:"01",icon:UserRoundPlus,href:"#account-access",mode:"signup"},
 {title:"Make a deposit",text:"Choose a supported cryptocurrency and confirm the correct blockchain network before sending.",image:"https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=1200&q=85",number:"02",icon:ArrowDownToLine,href:"#account-access",mode:"deposit"},
 {title:"Review your account",text:"Follow your recorded deposits, account balance and investment activity after signing in.",image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=85",number:"03",icon:WalletCards,href:"#account-access",mode:"review"}
];
const benefits=[
 {title:"Digital asset access",text:"Explore supported cryptocurrency assets and networks through a single account.",icon:Globe2},
 {title:"Account security",text:"Use personal sign-in credentials and verify every deposit destination carefully.",icon:ShieldCheck},
 {title:"Customer assistance",text:"Contact 0KX support through WhatsApp for help navigating the platform.",icon:Headphones},
 {title:"Market information",text:"Follow BTC, SOL, ETH and USDT market charts and price movements.",icon:ChartNoAxesCombined}
];
function RunningDaysCounter(){
 const [elapsed,setElapsed]=useState(0);
 useEffect(()=>{
  const start=Date.UTC(2026,10,28)-4008*86400000;
  const update=()=>setElapsed(Math.max(0,Math.floor((Date.now()-start)/1000)));
  update();
  const timer=window.setInterval(update,1000);
  return ()=>window.clearInterval(timer);
 },[]);
 const days=Math.floor(elapsed/86400);
 const hours=String(Math.floor((elapsed%86400)/3600)).padStart(2,"0");
 const minutes=String(Math.floor((elapsed%3600)/60)).padStart(2,"0");
 const seconds=String(elapsed%60).padStart(2,"0");
 return <><b>{days.toLocaleString("en-US")}</b><small className="running-clock">{hours}:{minutes}:{seconds}</small></>;
}

export default function LandingSections({ onAuthChange, onRequestLoginDestination }: { onAuthChange?: (session: { access_token: string; user: { id: string; email?: string } } | null, admin: boolean) => void; onRequestLoginDestination?: (destination: "deposit" | "overview") => void }){

 const [authMode,setAuthMode]=useState<"login"|"signup">("login");
 const [chatOpen,setChatOpen]=useState(false);
 const [chatMode,setChatMode]=useState<"ai"|"admin">("ai");
 const [chatInput,setChatInput]=useState("");
 const [chatMessages,setChatMessages]=useState<{from:"user"|"assistant";text:string}[]>([{from:"assistant",text:"Hello! I’m the 0KX AI assistant. Ask me about creating an account, deposits, supported networks or using the platform."}]);
 const [chatBusy,setChatBusy]=useState(false);
 async function sendChat(){
  const question=chatInput.trim();if(!question||chatBusy)return;
  const next=[...chatMessages,{from:"user" as const,text:question}];
  setChatMessages(next);setChatInput("");setChatBusy(true);
  try{
   const response=await fetch("/api/ai/support",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next.map(m=>({role:m.from==="user"?"user":"assistant",content:m.text}))})});
   const payload=await response.json();
   if(!response.ok)throw new Error(payload.error||"The AI assistant is temporarily unavailable.");
   setChatMessages(items=>[...items,{from:"assistant",text:payload.answer}]);
  }catch(error){
   setChatMessages(items=>[...items,{from:"assistant",text:error instanceof Error?error.message:"Unable to reach the AI assistant. Please try again."}]);
  }finally{setChatBusy(false);}
 }

 return <div className="landing-experience">
  <header className="brand-header" id="home">
   <a className="brand-header-logo" href="#home" aria-label="0KX home">
    <svg className="lion-king-mark" viewBox="0 0 100 88" role="img" aria-label="Lion king emblem">
     <path d="M50 4 60 10 73 7 79 20 92 28 87 42 94 55 82 64 77 79 62 78 50 86 38 78 23 79 18 64 6 55 13 42 8 28 21 20 27 7 40 10Z" fill="#c69b48" stroke="#f0d9a0" strokeWidth="2.5"/>
     <path d="M50 15 63 20 74 31 76 46 69 64 59 73 50 77 41 73 31 64 24 46 26 31 37 20Z" fill="#18251f" stroke="#f6e4bb" strokeWidth="2"/>
     <path d="m27 24-11-7 4 18m53-11 11-7-4 18" fill="#c69b48" stroke="#f0d9a0" strokeWidth="2"/>
     <path d="M35 39q7-7 13 0m4 0q6-7 13 0" fill="none" stroke="#f0d9a0" strokeWidth="3" strokeLinecap="round"/>
     <path d="m50 43-7 8 7 5 7-5Z" fill="#c69b48"/>
     <path d="M50 56q-8 12-17 2m17-2q8 12 17 2" fill="none" stroke="#f0d9a0" strokeWidth="2.8" strokeLinecap="round"/>
     <path d="m34 53-18-4m19 11-17 4m48-11 18-4m-19 11 17 4" stroke="#f0d9a0" strokeWidth="1.8" strokeLinecap="round"/>
     <path d="m37 18 5-12 8 10 8-10 5 12-13 8Z" fill="#f0d9a0" stroke="#18251f" strokeWidth="2"/>
     <circle cx="50" cy="15" r="2.8" fill="#fff7df"/>
    </svg>
    <span className="brand-header-plaque">0KX</span>
   </a>
  </header>
  <section className="landing-hero" id="home">
   <div className="hero-shade"/>
   <div className="hero-inner">
    <div className="hero-copy"><span className="hero-eyebrow"><i/> DIGITAL ASSET PLATFORM</span><h1>Trade on the go.<br/><em>Anywhere, anytime.</em></h1><p>Explore cryptocurrency markets, manage your account and keep track of your digital-asset activity with 0KX.</p>
     <div className="hero-actions"><a href="#account-access" onClick={()=>setAuthMode("login")} className="hero-primary"><LogIn size={17}/> Login</a><a href="#account-access" onClick={()=>setAuthMode("signup")} className="hero-secondary"><UserRoundPlus size={17}/> Register</a></div>
     <div className="hero-trust"><span><ShieldCheck size={16}/> Personal account access</span><span><Globe2 size={16}/> Digital asset markets</span></div>
    </div>
    <div className="hero-art-card"><div className="hero-art-top"><span>0KX MARKET OVERVIEW</span><b>LIVE MARKET CHARTS</b></div><div className="hero-art-chart"><div className="chart-grid-lines"/><svg viewBox="0 0 520 230" role="img" aria-label="Decorative market chart"><polyline points="0,180 38,160 75,170 110,125 145,140 185,95 220,118 260,80 295,100 330,48 365,70 400,38 440,55 480,18 520,30" fill="none" stroke="#e7bd3e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><polyline points="0,180 38,160 75,170 110,125 145,140 185,95 220,118 260,80 295,100 330,48 365,70 400,38 440,55 480,18 520,30 520,230 0,230" fill="url(#goldFill)" opacity=".18"/><defs><linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e7bd3e"/><stop offset="1" stopColor="#e7bd3e" stopOpacity="0"/></linearGradient></defs></svg></div><div className="hero-art-bottom"><span>BTC / USDT</span><span>ETH / USDT</span><span>SOL / USDT</span></div></div>
   </div>
   <div className="hero-bottomline"><span>0KX DIGITAL ASSET PLATFORM</span><span>EXPLORE • MANAGE • STAY INFORMED</span></div>
  </section>

  <section className="account-access-section" id="account-access">
   <div className="account-access-image"><div className="access-image-overlay"/><div className="access-image-copy"><span>WELCOME TO 0KX</span><h2>Your account.<br/>Your market view.</h2><p>Sign in to continue or create an account to get started.</p></div></div>
   <div className="account-access-panel"><AuthPanel key={authMode} initialMode={authMode} onAuthChange={onAuthChange}/></div>
  </section>

  <section className="stats-band" aria-label="0KX platform statistics"><div className="stats-intro"><span>0KX AT A GLANCE</span><h2>Built around your digital assets.</h2><p>Running time updates every second. Platform totals shown are the figures supplied for the 0KX reference design.</p></div><div className="stats-grid"><div className="running-days-stat"><RunningDaysCounter/><span>Running Days</span></div><div><b>4,743</b><span>Trading Accounts</span></div><div><b>$24,178,965.84</b><span>Total Invested</span></div><div><b>$909,620,315.22</b><span>Total Payouts</span></div></div></section>

  <section className="about-section" id="about-0kx"><div className="about-photo"><img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1400&q=85" alt="Abstract blockchain and digital network visual"/></div><div className="about-copy"><span className="section-overline">ABOUT 0KX</span><h2>A clearer way to access your digital asset account.</h2><p>0KX brings supported cryptocurrency deposit information, market charts and personal account tools together in one online platform.</p><p>Customers can review supported assets and networks, follow market information and contact customer support when they need assistance. Account balances and investment records should reflect verified account activity.</p><a className="text-link" href="#how-it-works">See how it works <ArrowRight size={16}/></a></div></section>

  <section className="how-section" id="how-it-works"><div className="section-center"><span className="section-overline">GETTING STARTED</span><h2>Build your crypto portfolio</h2><p>Start with these simple account steps.</p></div><div className="steps-grid">{steps.map(s=><article className="step-card" key={s.number}><a className="step-card-link" href={s.href} onClick={()=>{setAuthMode(s.mode==="signup"?"signup":"login");if(s.mode==="deposit"||s.mode==="review")onRequestLoginDestination?.(s.mode==="deposit"?"deposit":"overview");}}><div className="step-image"><img src={s.image} alt={s.title}/><span>{s.number}</span></div><div className="step-card-copy"><div className="step-card-title"><s.icon size={22}/><h3>{s.title}</h3></div><p>{s.text}</p><span className="step-card-cta">Learn more <ArrowRight size={15}/></span></div></a></article>)}</div></section>

  <section className="benefits-section" id="services"><div className="section-center"><span className="section-overline">WHY 0KX</span><h2>Tools for your digital asset journey</h2><p>Clear information and useful account features, in one place.</p></div><div className="benefits-grid">{benefits.map(b=><article key={b.title}><b.icon size={30}/><h3>{b.title}</h3><p>{b.text}</p></article>)}</div></section>

  <section className="market-embed-section" id="markets"><div className="section-center"><span className="section-overline">MARKET INFORMATION</span><h2>Explore cryptocurrency markets</h2><p>Live third-party market charts for BTC, SOL, ETH and USDT pairs.</p></div><LiveMarketBoard/></section>

  <section className="video-section" id="videos"><div className="video-copy"><span className="section-overline">CRYPTOCURRENCY VIDEO</span><h2>Learn more about digital assets.</h2><p>Explore cryptocurrency market and education videos from established industry channels. External videos are provided for general information and are not personal investment recommendations.</p><a href="https://www.youtube.com/@OKX" target="_blank" rel="noreferrer" className="text-link">Explore OKX videos <ArrowRight size={16}/></a></div><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/9hkMll4VsCI?rel=0" title="Cryptocurrency industry video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/><div className="video-caption"><PlayCircle size={17}/> CRYPTOCURRENCY INDUSTRY VIDEO</div></div></section>

  <section className="plans-section" id="investment-plans"><div className="section-center"><span className="section-overline">PLATFORM SERVICES</span><h2>Explore 0KX account features</h2><p>Use the platform tools to review your account, deposits and cryptocurrency market information.</p></div><div className="service-grid"><a href="#account-access"><b>01</b><h3>Personal account</h3><p>Sign in to access your own account area.</p><ArrowRight/></a><a href="#markets"><b>02</b><h3>Live market charts</h3><p>View third-party cryptocurrency market information.</p><ArrowRight/></a><a href="#account-access"><b>03</b><h3>Crypto deposits</h3><p>Review supported deposit assets and networks after login.</p><ArrowRight/></a></div><p className="plans-note">Cryptocurrency prices are volatile. Digital-asset activity involves risk, and returns are not guaranteed.</p></section>

  <section className="team-section" id="team"><div className="team-copy"><span className="section-overline">OUR PEOPLE</span><h2>Meet the 0KX team</h2><p>Official leadership and staff profiles will be added when the 0KX team details and approved photographs are supplied.</p><span className="team-coming">OFFICIAL TEAM PROFILES TO FOLLOW</span></div><div className="team-visual"><Users size={58}/><b>People behind 0KX</b><span>Team introductions coming soon.</span></div></section>

  <section className="global-section" id="global"><div className="global-photo"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85" alt="Modern office buildings"/></div><div className="global-copy"><span className="section-overline">ONLINE CUSTOMER ACCESS</span><h2>Access your account online.</h2><p>0KX customer support is available through WhatsApp. An office address will only be published when a real 0KX business location has been confirmed.</p><div className="global-facts"><div><Globe2/><span>Online platform</span></div><div><Headphones/><span>Customer assistance</span></div></div></div></section>

  <section className="contact-section" id="contact"><div><span className="section-overline">CUSTOMER SERVICE</span><h2>We're here to help.</h2><p>Ask the 0KX assistant for quick guidance or contact the admin team on WhatsApp for account-specific help.</p></div><a href="https://wa.me/2348108521685?text=Hello%200KX%20customer%20support" target="_blank" rel="noopener noreferrer" className="contact-whatsapp"><Headphones size={19}/> WhatsApp customer service <ArrowRight size={17}/></a></section>
  <div className="floating-support">
   {chatOpen&&<section className="support-window" aria-label="0KX customer chat">
    <header><div><b>{chatMode==="ai"?"0KX AI assistant":"0KX admin support"}</b><small>{chatMode==="ai"?"Quick answers, anytime":"Direct WhatsApp support"}</small></div><button type="button" onClick={()=>setChatOpen(false)} aria-label="Close chat"><X size={19}/></button></header>
    <div className="support-tabs"><button className={chatMode==="ai"?"active":""} onClick={()=>setChatMode("ai")}><Bot size={15}/> AI assistant</button><button className={chatMode==="admin"?"active":""} onClick={()=>setChatMode("admin")}><Headphones size={15}/> Chat with admin</button></div>
    {chatMode==="ai"?<><div className="support-messages">{chatMessages.map((m,i)=><div key={i} className={"support-message "+m.from}>{m.text}</div>)}{chatBusy&&<div className="support-message assistant">Thinking…</div>}</div><form className="support-compose" onSubmit={e=>{e.preventDefault();void sendChat();}}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Type your question..." aria-label="Type your question" disabled={chatBusy}/><button type="submit" aria-label="Send message" disabled={chatBusy||!chatInput.trim()}><Send size={17}/></button></form></>:<div className="support-admin"><Headphones size={30}/><b>Talk to the 0KX admin team</b><p>Continue to WhatsApp to send a message directly to customer support.</p><a href="https://wa.me/2348108521685?text=Hello%200KX%20customer%20support" target="_blank" rel="noopener noreferrer">Open WhatsApp chat <ArrowRight size={16}/></a></div>}
   </section>}
   <button className="support-launcher" type="button" onClick={()=>setChatOpen(v=>!v)} aria-label={chatOpen?"Close customer chat":"Open customer chat"}>{chatOpen?<X size={25}/>:<MessageCircle size={26}/>}<i/></button>
  </div>
  <footer className="landing-footer"><a href="#home" className="footer-brand">0KX</a><p>0KX is a separate platform and is not affiliated with or endorsed by OKX exchange. Cryptocurrency assets are volatile and losses are possible.</p><div><a href="#about-0kx">About</a><a href="#how-it-works">How it works</a><a href="#markets">Markets</a><a href="#contact">Contact</a></div><span>© 2026 0KX. All rights reserved.</span></footer>
 </div>;
}
