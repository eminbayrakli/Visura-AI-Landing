import React from "react";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const STEPS = [
  {
    num:"Step 01",
    title:"Upload Your Photo",
    desc:"Start with a selfie, portrait, or any image you want to transform. No sign-up needed to begin.",
  },
  {
    num:"Step 02",
    title:"Preview The Result",
    desc:"Instantly see your AI-enhanced transformation before generating the full resolution final version.",
  },
  {
    num:"Step 03",
    title:"Unlock Full Experience",
    desc:"Download, customize, and access premium AI styles — only after you've seen the preview and love it.",
  },
];

export default function HowItWorks() {
  return (
    <section style={{padding:"80px 0"}}>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"0 28px"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <span style={{fontSize:11,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"#6f4ceb",display:"inline-block",marginBottom:12}}>
            How It Works
          </span>
          <h2 style={{fontSize:38,fontWeight:700,lineHeight:1.15,letterSpacing:"-.025em",color:"#fff",marginBottom:10}}>
            Create Your AI Transformation{" "}
            <span style={{background:"linear-gradient(135deg,#9b7ffe,#6f4ceb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              In Three Simple Steps
            </span>
          </h2>
          <p style={{color:"#8080a0",fontSize:15,maxWidth:520,margin:"0 auto",lineHeight:1.65}}>
            Upload your photo, get a free preview instantly — no account required. Unlock the full result only when you're ready.
          </p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
          {STEPS.map(s => (
            <div key={s.num}
              style={{background:"#1c1c28",border:"1px solid #2a2a3a",borderRadius:16,padding:24,transition:"all .22s ease"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(111,76,235,.3)";e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,.35)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="#2a2a3a";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}
            >
              <span style={{fontSize:11,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"#6f4ceb",display:"block",marginBottom:14}}>
                {s.num}
              </span>
              <h3 style={{fontSize:17,fontWeight:600,color:"#fff",letterSpacing:"-.01em",marginBottom:8}}>{s.title}</h3>
              <p style={{fontSize:13,color:"#8080a0",lineHeight:1.55}}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div style={{textAlign:"center",marginTop:32}}>
          <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",border:"none",fontFamily:"inherit",background:"#6f4ceb",color:"#fff"}}>
            Preview Your Transformation <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
