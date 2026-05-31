import React from "react";

export default function Footer() {
  return (
    <footer style={{borderTop:"1px solid #2a2a3a"}}>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"20px 28px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <a href="#" style={{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:15,color:"#fff",textDecoration:"none"}}>
          <span style={{width:22,height:22,background:"#6f4ceb",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M7 1L13 7L7 13L1 7L7 1Z" fill="white" fillOpacity=".92"/></svg>
          </span>
          Visora AI
        </a>
        <div style={{display:"flex",gap:20}}>
          {["Privacy","Terms","Help","Twitter","Instagram"].map(l=>(
            <a key={l} href="#" style={{fontSize:12,color:"#8080a0",textDecoration:"none"}}>{l}</a>
          ))}
        </div>
        <span style={{fontSize:11,color:"#3a3a52"}}>© 2025 Visora AI. All rights reserved.</span>
      </div>
    </footer>
  );
}
