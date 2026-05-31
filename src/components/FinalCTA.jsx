import React from "react";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function FinalCTA() {
  return (
    <section style={{padding:"96px 0",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 55% at 50% 105%,rgba(111,76,235,.16) 0%,transparent 68%)",pointerEvents:"none"}}/>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"0 28px",position:"relative"}}>
        <span style={{fontSize:11,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"#6f4ceb",display:"inline-block",marginBottom:12}}>
          Start Your Transformation
        </span>
        <h2 style={{fontSize:42,fontWeight:700,lineHeight:1.15,letterSpacing:"-.025em",color:"#fff",maxWidth:560,margin:"0 auto 14px"}}>
          Create Your First Cinematic AI Visual Today
        </h2>
        <p style={{color:"#8080a0",fontSize:15,maxWidth:460,margin:"0 auto 28px",lineHeight:1.65}}>
          Upload a photo, get your free preview instantly, and unlock premium AI styles only when you're ready. No risk, no friction.
        </p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,flexWrap:"wrap"}}>
          <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",border:"none",fontFamily:"inherit",background:"#6f4ceb",color:"#fff"}}>
            Start Creating <ArrowIcon />
          </button>
          <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",background:"transparent",color:"#8080a0",border:"1px solid #2a2a3a",fontFamily:"inherit"}}>
            See Example Results
          </button>
        </div>
      </div>
    </section>
  );
}
