import React from "react";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LogoMark = () => (
  <span style={{
    width:24,height:24,background:"#6f4ceb",borderRadius:6,
    display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0
  }}>
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
      <path d="M7 1L13 7L7 13L1 7L7 1Z" fill="white" fillOpacity=".92"/>
    </svg>
  </span>
);

export default function Navbar() {
  return (
    <nav style={{
      position:"sticky",top:0,zIndex:99,
      background:"rgba(15,15,19,.92)",
      backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",
      borderBottom:"1px solid #2a2a3a"
    }}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 28px",maxWidth:1080,margin:"0 auto"}}>
        <a href="#" style={{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:15,color:"#fff",letterSpacing:"-.01em",textDecoration:"none"}}>
          <LogoMark />
          Visora AI
        </a>
        <div style={{display:"flex",alignItems:"center",gap:24}}>
          {["Styles","Pricing","Gallery"].map(l=>(
            <a key={l} href="#" style={{fontSize:13,color:"#8080a0",textDecoration:"none"}}>{l}</a>
          ))}
          <button className="btn btn-primary" style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",border:"none",fontFamily:"inherit",background:"#6f4ceb",color:"#fff"}}>
            Start Creating <ArrowIcon />
          </button>
        </div>
      </div>
    </nav>
  );
}
