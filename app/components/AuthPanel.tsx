"use client";
import { useEffect, useRef, useState } from "react";
import { LogIn, LogOut, ShieldCheck, UserPlus } from "lucide-react";

type Session = { access_token: string; user: { id: string; email?: string } };
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
declare global { interface Window { turnstile?: { render: (el: HTMLElement, options: { sitekey: string; callback: (token: string) => void; "expired-callback": () => void; "error-callback": (errorCode?: string) => void }) => string; remove: (id: string) => void } } }

export default function AuthPanel({ onAuthChange, initialMode = "login" }: { onAuthChange?: (session: Session | null, admin: boolean) => void; initialMode?: "login" | "signup" }) {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [session,setSession]=useState<Session|null>(null); const [admin,setAdmin]=useState(false);
  const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
  const [mode,setMode]=useState<"login"|"signup">(initialMode);
  const [captchaToken,setCaptchaToken]=useState(""); const [captchaError,setCaptchaError]=useState("");
  const captchaHost=useRef<HTMLDivElement|null>(null);
  const captchaWidget=useRef<string|null>(null);
  const connected=Boolean(URL&&KEY);
  useEffect(()=>{ try { const raw=localStorage.getItem("okx-session"); if(raw){const s=JSON.parse(raw) as Session; setSession(s); void checkAdmin(s).then(isAdmin=>onAuthChange?.(s,isAdmin));} else { onAuthChange?.(null,false); } } catch {} },[onAuthChange]);
  useEffect(()=>{
    if(mode!=="signup")return;
    setCaptchaToken("");setCaptchaError("");
    if(!TURNSTILE_SITE_KEY){setCaptchaError("Turnstile site key is missing. Add NEXT_PUBLIC_TURNSTILE_SITE_KEY to Vercel Production variables.");return;}
    if(!captchaHost.current)return;
    let cancelled=false;
    let script=document.querySelector<HTMLScriptElement>("script[data-turnstile]");
    const render=()=>{
      if(cancelled||!window.turnstile||!captchaHost.current||captchaWidget.current)return;
      try{
        captchaWidget.current=window.turnstile.render(captchaHost.current,{sitekey:TURNSTILE_SITE_KEY,callback:(token)=>{setCaptchaToken(token);setCaptchaError("");},"expired-callback":()=>{setCaptchaToken("");setCaptchaError("Verification expired. Please verify again.");},"error-callback":(errorCode)=>{setCaptchaToken("");setCaptchaError("Cloudflare Turnstile error "+(errorCode||"unknown")+". Check that this exact website hostname is allowed in the widget and that the site key belongs to this widget.");}});
      }catch{setCaptchaError("Could not display Cloudflare verification. Check that the site key belongs to this website hostname.");}
    };
    const failed=()=>setCaptchaError("Cloudflare Turnstile script could not load. Check your network/content blocker and allow challenges.cloudflare.com.");
    if(window.turnstile){render();}
    else{
      if(!script){script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;script.defer=true;script.dataset.turnstile="true";document.head.appendChild(script);}
      script.addEventListener("load",render);script.addEventListener("error",failed);
      if(window.turnstile)render();
    }
    return()=>{cancelled=true;script?.removeEventListener("load",render);script?.removeEventListener("error",failed);if(captchaWidget.current&&window.turnstile){window.turnstile.remove(captchaWidget.current);captchaWidget.current=null;}setCaptchaToken("");};
  },[mode]);
  async function checkAdmin(s:Session): Promise<boolean>{
    if(!URL||!KEY)return false;
    try { const r=await fetch(URL+"/rest/v1/okx_admins?user_id=eq."+encodeURIComponent(s.user.id)+"&select=user_id",{headers:{apikey:KEY,Authorization:"Bearer "+s.access_token}}); const d=await r.json(); const isAdmin=Array.isArray(d)&&d.length>0; setAdmin(isAdmin); return isAdmin; } catch { return false; }
  }
  async function submit(){
    if(!URL||!KEY){setMessage("Supabase connection is missing. Add the project URL and Publishable (anon) Key to the 0KX Vercel environment variables, then redeploy.");return;}
    if(!email.trim()||!password){setMessage("Enter your email and password.");return;}
    setBusy(true);setMessage("");
    try{
      if(mode==="signup"){
        if(!TURNSTILE_SITE_KEY) throw new Error("Bot protection is not configured. Add the Cloudflare Turnstile site key and secret in Vercel.");
        if(!captchaToken) throw new Error("Complete the bot verification before creating your account.");
        const verification=await fetch("/api/verify-captcha",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:captchaToken})});
        const verified=await verification.json();
        if(!verification.ok||!verified.success) throw new Error(verified.error||"Bot verification failed. Check the Turnstile secret key and allowed hostname, then try again.");
      }
      const endpoint=mode==="login"?"/auth/v1/token?grant_type=password":"/auth/v1/signup";
      const r=await fetch(URL+endpoint,{method:"POST",headers:{"Content-Type":"application/json",apikey:KEY},body:JSON.stringify({email:email.trim(),password,...(mode==="signup"&&captchaToken?{gotrue_meta_security:{captcha_token:captchaToken}}:{})})});
      const d=await r.json();
      if(!r.ok)throw new Error(d.msg||d.message||d.error_description||"Authentication failed");
      if(!d.access_token){setMessage("Account created. Check your email to confirm it, then sign in.");setMode("login");return;}
      const s:Session={access_token:d.access_token,user:d.user};localStorage.setItem("okx-session",JSON.stringify(s));setSession(s);const isAdmin=await checkAdmin(s);onAuthChange?.(s,isAdmin);setPassword("");setMessage("Signed in successfully.");
    }catch(e){setMessage(e instanceof Error?e.message:"Unable to connect.");}finally{setBusy(false);}
  }
  async function signOut(){if(URL&&KEY&&session)try{await fetch(URL+"/auth/v1/logout",{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+session.access_token}})}catch{}localStorage.removeItem("okx-session");setSession(null);setAdmin(false);onAuthChange?.(null,false);setMessage("You have signed out.");}
  return <section className="section-block auth-section" id="account">
    <div className="section-heading"><div><h2>Account access</h2><p>Sign in to access your personal 0KX account.</p></div>{session&&<span className="section-tag">{admin?"ADMIN ACCOUNT":"SIGNED IN"}</span>}</div>
    {!session&&<div className="auth-mode-switch" aria-label="Choose account action">
      <button type="button" className={mode==="login"?"active":""} onClick={()=>{setMode("login");setMessage("");}}><LogIn size={17}/> Sign in</button>
      <button type="button" className={mode==="signup"?"active":""} onClick={()=>{setMode("signup");setMessage("");}}><UserPlus size={17}/> Create account</button>
    </div>}
    {!connected&&!session&&<div className="auth-connection-warning"><b>Supabase is not connected</b><span>Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to the 0KX Vercel environment variables, then redeploy the site.</span></div>}
    {session?<div className="auth-signed"><div className="auth-user"><span className="auth-avatar">{admin?<ShieldCheck size={19}/>:<LogIn size={19}/>}</span><div><b>{session.user.email}</b><small>{admin?"Administrator access detected":"Customer account"}</small></div></div><button className="auth-submit secondary" onClick={signOut}><LogOut size={17}/> Sign out</button></div>:
    <div className="auth-form"><label>Email address<input type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" autoComplete={mode==="login"?"current-password":"new-password"} placeholder={mode==="login"?"Enter your password":"Create a password"} value={password} onChange={e=>setPassword(e.target.value)}/></label>{mode==="signup"&&<div className="turnstile-box"><div ref={captchaHost}/>{captchaError&&<small role="status">{captchaError}</small>}</div>}<div className="auth-actions"><button className="auth-submit" disabled={busy||!connected||(mode==="signup"&&(!TURNSTILE_SITE_KEY||!captchaToken))} onClick={submit}>{mode==="login"?<LogIn size={17}/>:<UserPlus size={17}/>} {busy?"Please wait":mode==="login"?"Sign in":"Create account"}</button></div></div>}
    {message&&<p className="auth-message" role="status">{message}</p>}
  </section>;
}
