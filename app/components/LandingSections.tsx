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
    <svg className="king-cobra-mark" viewBox="0 0 120 110" role="img" aria-label="King cobra snake with raised hood">
     <path d="M60 106C42 106 25 98 22 84c-2-10 5-17 15-17 9 0 14 6 23 6 8 0 15-5 15-13 0-7-5-11-12-12-8-1-15-5-19-12-7-11-5-26 3-34 6-6 17-8 26-4 12 5 17 18 15 31-2 10-9 17-17 21" fill="none" stroke="#c69b48" strokeWidth="9" strokeLinecap="round"/>
     <path d="M60 8C43 8 29 20 27 37c-2 15 5 27 18 33-2-11 3-22 15-22s17 11 15 22c13-6 20-18 18-33C91 20 77 8 60 8Z" fill="#c69b48" stroke="#f4d98d" strokeWidth="3"/>
     <path d="M60 15C47 15 37 24 36 37c-1 10 3 18 10 24 1-9 6-16 14-16s13 7 14 16c7-6 11-14 10-24-1-13-11-22-24-22Z" fill="#18251f" stroke="#f6e4bb" strokeWidth="1.8"/>
     <path d="M45 31q7-6 14 0m2 0q7-6 14 0" fill="none" stroke="#f6e4bb" strokeWidth="2.6" strokeLinecap="round"/>
     <ellipse cx="52" cy="33" rx="2.4" ry="3.3" fill="#f3c64e"/><ellipse cx="68" cy="33" rx="2.4" ry="3.3" fill="#f3c64e"/>
     <path d="M56 42 60 46 64 42" fill="none" stroke="#f6e4bb" strokeWidth="2" strokeLinecap="round"/>
     <path d="M60 47v9m0 0-5 7m5-7 5 7" fill="none" stroke="#f3c64e" strokeWidth="2.4" strokeLinecap="round"/>
     <path d="M30 38q-8-5-10-14m70 14q8-5 10-14" fill="none" stroke="#f6e4bb" strokeWidth="2" strokeLinecap="round"/>
     <path d="M39 73q-9 5-7 14m49-14q9 5 7 14M34 91q10 10 26 10m26-10q-10 10-26 10" fill="none" stroke="#f4d98d" strokeWidth="2.4" strokeLinecap="round"/>
     <path d="M39 20l-5 9m19-14-1 9m25-4 5 9M37 82l8 2m30-2 8 2" stroke="#f6e4bb" strokeWidth="1.5" strokeLinecap="round" opacity=".85"/>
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


  <section className="okx-reference-section" id="okx-company-profile">
   <div className="okx-profile-heading"><span className="section-overline">COMPANY REFERENCE</span><h2>OKX – Company Profile, Headquarters, History &amp; Top Executives</h2><p><strong>OKX</strong><br/>Global Cryptocurrency Exchange &amp; Web3 Company<br/>Established 2017<br/></p></div>
   <div className="okx-profile-grid">
    <article><h3>1. Where is OKX located?</h3><p>OKX operates internationally and has offices in several countries.</p><p>Its global operations have been associated with Seychelles, while its US business has a separate headquarters.</p><h4>Seychelles office</h4><p>Suite 202, 2nd Floor, Eden Plaza, Eden Island, Victoria, Mahé, Seychelles.</p><p>Reported operating office address. This is not necessarily a registered address for every OKX legal entity.</p><h4>United States headquarters</h4><p>160 W. Santa Clara Street, Suite 1200, San Jose, California 95113, USA.</p><p>US headquarters, established in 2025.</p><p>Important: OKX has multiple legal entities and regional offices. It has also described itself as a global company without one central worldwide headquarters.</p></article>
    <article><h3>2. When was OKX created?</h3><p>Founder: Star Xu<br/>Year founded: 2017<br/>Company: Originally launched as OKEx, later renamed OKX.</p><ul><li>2017 – OKX was founded.</li><li>2018 – The company expanded its cryptocurrency exchange services.</li><li>2021 – OKEx rebranded to OKX.</li><li>2022 onwards – Expanded its Web3 wallet, blockchain and decentralised finance ecosystem.</li><li>2025 – Established its US headquarters in San Jose.</li></ul></article>
    <article><h3>3. What is OKX about?</h3><p>OKX is a financial technology and cryptocurrency company.</p><h4>Cryptocurrency exchange</h4><p>Allows customers to buy, sell and trade cryptocurrencies such as Bitcoin, Ethereum and USDT.</p><h4>Trading services</h4><p>Spot trading, futures, options and other crypto trading products.</p><h4>Web3 wallet</h4><p>Provides tools for storing and managing digital assets and interacting with decentralised applications.</p><h4>Blockchain and DeFi</h4><p>Supports decentralised finance, blockchain applications and its X Layer ecosystem.</p></article>
    <article className="okx-executives"><h3>4. Top executives and their functions</h3>
     <div><h4>1. Star Xu</h4><b>Founder &amp; Global CEO</b><ul><li>Founded OKX.</li><li>Leads the overall company.</li><li>Oversees corporate strategy and long-term direction.</li></ul></div>
     <div><h4>2. Hong Fang</h4><b>President</b><ul><li>Oversees major business operations.</li><li>Helps drive corporate strategy and expansion.</li></ul></div>
     <div><h4>3. Roshan Robert</h4><b>CEO, United States</b><ul><li>Leads OKX’s US operations.</li><li>Oversees US business development and expansion.</li></ul></div>
     <div><h4>4. Gracie Lin</h4><b>CEO, Singapore</b><ul><li>Leads the Singapore business.</li><li>Oversees regional growth and regulated services.</li></ul></div>
     <div><h4>5. Erald Ghoos</h4><b>CEO, Europe</b><ul><li>Oversees European operations.</li><li>Leads expansion across European markets.</li></ul></div>
     <div><h4>6. Yuri Mushkin</h4><b>Global Chief Risk Officer</b><ul><li>Oversees risk management.</li><li>Helps identify and manage financial and operational risks.</li></ul></div>
     <div><h4>7. Jonathan Brockmeier</h4><b>Global Chief Compliance Officer</b><ul><li>Oversees regulatory compliance.</li><li>Helps ensure the business follows applicable financial regulations.</li></ul></div>
     <p>Note: Executive roles can change. Regional CEOs and corporate executives have different responsibilities.</p>
    </article>
   </div>
   <article className="okx-company-facts"><h3>5. Official company information</h3><div className="okx-facts-table"><div><b>Company name</b><span>OKX</span></div><div><b>Industry</b><span>Cryptocurrency / Financial Technology</span></div><div><b>Founded</b><span>2017</span></div><div><b>Founder</b><span>Star Xu</span></div><div><b>Main services</b><span>Exchange, trading, Web3</span></div><div><b>Website</b><a href="https://www.okx.com" target="_blank" rel="noopener noreferrer">okx.com</a></div><div><b>US headquarters</b><span>San Jose, California</span></div><div><b>Global operations</b><span>Multiple countries</span></div></div><h4>Official resources</h4><ul><li><a href="https://www.okx.com/about" target="_blank" rel="noopener noreferrer">OKX – About Us</a></li><li><a href="https://www.okx.com/learn" target="_blank" rel="noopener noreferrer">OKX – Company publications</a></li><li><a href="https://www.okx.com/proof-of-reserves" target="_blank" rel="noopener noreferrer">OKX – Proof of Reserves</a></li></ul></article>
   <div className="okx-location-heading"><span className="section-overline">OFFICE LOCATIONS</span><h3>Explore the locations on Google Maps</h3><p>Select a location card to open the address in Google Maps. The map below shows both locations.</p></div>
   <div className="okx-location-cards">
    <a className="okx-location-card" href="https://www.google.com/maps/search/?api=1&query=Suite+202%2C+2nd+Floor%2C+Eden+Plaza%2C+Eden+Island%2C+Victoria%2C+Mahe%2C+Seychelles" target="_blank" rel="noopener noreferrer"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85" alt="Office building representative image"/><div><span>SEYCHELLES OFFICE</span><h4>Eden Plaza</h4><p>Suite 202, 2nd Floor, Eden Plaza, Eden Island, Victoria, Mahé, Seychelles.</p><b>Open in Google Maps ↗</b></div></a>
    <a className="okx-location-card" href="https://www.google.com/maps/search/?api=1&query=160+W.+Santa+Clara+Street%2C+Suite+1200%2C+San+Jose%2C+California+95113%2C+USA" target="_blank" rel="noopener noreferrer"><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85" alt="Modern office building representative image"/><div><span>UNITED STATES HEADQUARTERS</span><h4>160 W. Santa Clara Street</h4><p>160 W. Santa Clara Street, Suite 1200, San Jose, California 95113, USA.</p><b>Open in Google Maps ↗</b></div></a>
   </div>
   <div className="okx-google-map"><iframe title="OKX office locations map" src="https://www.google.com/maps?q=Eden+Plaza+Eden+Island+Seychelles&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><iframe title="OKX San Jose headquarters map" src="https://www.google.com/maps?q=160+W+Santa+Clara+Street+San+Jose+California&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
   
  </section>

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
