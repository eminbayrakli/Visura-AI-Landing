import React, { useEffect, useRef, useState } from "react";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function BeforeAfterSlider() {
  const wrapRef = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const rafRef = useRef(null);
  const autoRef = useRef({ pos: 50, dir: 1, active: true });

  const move = (clientX) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const p = Math.min(Math.max(((clientX - r.left) / r.width) * 100, 3), 97);
    setPos(p);
    autoRef.current.pos = p;
  };

  useEffect(() => {
    const tick = () => {
      if (!dragging.current && autoRef.current.active) {
        autoRef.current.pos += autoRef.current.dir * 0.3;
        if (autoRef.current.pos > 76) autoRef.current.dir = -1;
        if (autoRef.current.pos < 24) autoRef.current.dir = 1;
        setPos(autoRef.current.pos);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const stopAuto = () => { autoRef.current.active = false; };
  const onDown = (x) => { dragging.current = true; stopAuto(); move(x); };
  const onUp   = () => { dragging.current = false; };
  const onMove = (x) => { if (dragging.current) move(x); };

  useEffect(() => {
    const mu = () => onUp();
    const mm = (e) => onMove(e.clientX);
    const tu = () => onUp();
    const tm = (e) => onMove(e.touches[0].clientX);
    window.addEventListener("mouseup", mu);
    window.addEventListener("mousemove", mm);
    window.addEventListener("touchend", tu);
    window.addEventListener("touchmove", tm, { passive: true });
    return () => {
      window.removeEventListener("mouseup", mu);
      window.removeEventListener("mousemove", mm);
      window.removeEventListener("touchend", tu);
      window.removeEventListener("touchmove", tm);
    };
  }, []);

  return (
    <div>
      <div
        ref={wrapRef}
        onMouseDown={e => onDown(e.clientX)}
        onTouchStart={e => { onDown(e.touches[0].clientX); }}
        style={{
          position:"relative",aspectRatio:"4/3",borderRadius:16,overflow:"hidden",
          cursor:"col-resize",userSelect:"none",
          boxShadow:"0 20px 60px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.06)"
        }}
      >
        {/* Before */}
        <div style={{position:"absolute",inset:0,background:"linear-gradient(150deg,#1c1c2a,#12121a)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
          <div style={{width:50,height:50,borderRadius:"50%",border:"1px solid rgba(255,255,255,.12)",background:"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="rgba(255,255,255,.32)" strokeWidth="1.6"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" stroke="rgba(255,255,255,.32)" strokeWidth="1.6" strokeLinecap="round"/></svg>
          </div>
          <span style={{fontSize:10,fontWeight:600,letterSpacing:".12em",textTransform:"uppercase",color:"rgba(255,255,255,.28)"}}>Before</span>
        </div>
        {/* After (clipped) */}
        <div style={{position:"absolute",inset:0,overflow:"hidden",clipPath:`inset(0 ${100-pos}% 0 0)`}}>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(150deg,#3d22a8,#6f4ceb,#2c1e6e)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
            <div style={{position:"absolute",inset:0,overflow:"hidden"}}>
              <div style={{position:"absolute",width:88,height:88,borderRadius:"50%",background:"rgba(255,255,255,.04)",top:"6%",left:"4%"}}/>
              <div style={{position:"absolute",width:56,height:56,borderRadius:"50%",background:"rgba(255,255,255,.04)",top:"52%",left:"56%"}}/>
              <div style={{position:"absolute",width:106,height:106,borderRadius:"50%",background:"rgba(255,255,255,.03)",bottom:"4%",left:"24%"}}/>
            </div>
            <div style={{width:50,height:50,borderRadius:"50%",border:"1px solid rgba(255,255,255,.24)",background:"rgba(255,255,255,.13)",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",zIndex:1}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L15.3 8.5L22 9.3L17 14L18.4 21L12 17.8L5.6 21L7 14L2 9.3L8.7 8.5L12 2Z" fill="rgba(255,255,255,.88)"/></svg>
            </div>
            <span style={{fontSize:10,fontWeight:600,letterSpacing:".12em",textTransform:"uppercase",color:"rgba(255,255,255,.62)",position:"relative",zIndex:1}}>After</span>
          </div>
        </div>
        {/* Divider */}
        <div style={{position:"absolute",top:0,bottom:0,width:2,background:"rgba(255,255,255,.65)",left:`${pos}%`,transform:"translateX(-50%)",pointerEvents:"none",zIndex:10}}>
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:34,height:34,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 10px rgba(0,0,0,.35)"}}>
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M4 7H10M2 4.5L0 7L2 9.5M12 4.5L14 7L12 9.5" stroke="#0f0f13" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        {/* Corner tags */}
        <span style={{position:"absolute",bottom:10,left:10,padding:"4px 10px",borderRadius:20,fontSize:10,fontWeight:500,letterSpacing:".06em",textTransform:"uppercase",backdropFilter:"blur(6px)",background:"rgba(0,0,0,.5)",color:"rgba(255,255,255,.45)",border:"1px solid rgba(255,255,255,.1)"}}>Before</span>
        <span style={{position:"absolute",bottom:10,right:10,padding:"4px 10px",borderRadius:20,fontSize:10,fontWeight:500,letterSpacing:".06em",textTransform:"uppercase",backdropFilter:"blur(6px)",background:"rgba(111,76,235,.3)",color:"#c4b0ff",border:"1px solid rgba(111,76,235,.35)"}}>After</span>
      </div>
      <p style={{textAlign:"center",fontSize:11,color:"#8080a0",marginTop:8}}>← Drag to compare before &amp; after</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section style={{padding:"88px 0 72px"}}>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"0 28px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:56,alignItems:"center"}}>
          <div>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 12px",background:"rgba(111,76,235,.12)",border:"1px solid rgba(111,76,235,.25)",borderRadius:20,fontSize:12,color:"#9b7ffe",fontWeight:500,marginBottom:20}}>
              <span style={{width:6,height:6,borderRadius:"50%",background:"#9b7ffe",animation:"blink 2s ease-in-out infinite"}}/>
              30M+ AI Creations Generated
            </div>
            <h1 style={{fontSize:48,fontWeight:800,lineHeight:1.08,letterSpacing:"-.03em",color:"#fff",marginBottom:16}}>
              Turn Your Photos Into Cinematic AI Visuals
            </h1>
            <p style={{fontSize:16,color:"#8080a0",maxWidth:400,marginBottom:28,lineHeight:1.65}}>
              Creating viral AI visuals, cinematic portraits, and trending transformations in seconds — preview free, no commitment.
            </p>
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:20}}>
              <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",border:"none",fontFamily:"inherit",background:"#6f4ceb",color:"#fff"}}>
                Start Creating <ArrowIcon />
              </button>
              <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",background:"transparent",color:"#8080a0",border:"1px solid #2a2a3a",fontFamily:"inherit"}}>
                See Examples
              </button>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {["AI Portraits","Cinematic","Trending Styles"].map(t=>(
                <span key={t} style={{padding:"5px 12px",borderRadius:20,border:"1px solid #2a2a3a",fontSize:12,color:"#8080a0"}}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <BeforeAfterSlider />
        </div>
      </div>
    </section>
  );
}
