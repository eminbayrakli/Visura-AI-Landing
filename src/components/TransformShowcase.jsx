import React from "react";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CARDS = [
  {
    label:"BEFORE→AFTER",
    title:"Cinematic Portrait",
    desc:"Transform ordinary selfies into dramatic AI portraits.",
    tag:"Trending Style",
    tagStyle:{color:"#a89eff",background:"rgba(111,76,235,.12)",borderColor:"rgba(111,76,235,.25)"},
    grad:"linear-gradient(150deg,#1a1a2e 0%,#3a2a7a 55%,#1e1440 100%)",
  },
  {
    label:"SELFIE→ANIME",
    title:"Anime Transformation",
    desc:"Turn selfies into stylized anime inspired AI visuals.",
    tag:"Viral Style",
    tagStyle:{color:"#f9a8d4",background:"rgba(236,72,153,.1)",borderColor:"rgba(236,72,153,.22)"},
    grad:"linear-gradient(150deg,#2a1a46 0%,#8b3a9a 55%,#4a1a68 100%)",
  },
  {
    label:"PHOTO→CINEMA",
    title:"Cinematic Scene",
    desc:"Generate dramatic movie style visuals from ordinary photos.",
    tag:"Creator Favorite",
    tagStyle:{color:"#fcd34d",background:"rgba(245,158,11,.1)",borderColor:"rgba(245,158,11,.22)"},
    grad:"linear-gradient(150deg,#1a2a46 0%,#2563eb 55%,#1a1a46 100%)",
  },
];

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L15.3 8.5L22 9.3L17 14L18.4 21L12 17.8L5.6 21L7 14L2 9.3L8.7 8.5L12 2Z" fill="rgba(255,255,255,.6)"/>
  </svg>
);

export default function TransformShowcase() {
  return (
    <section style={{padding:"80px 0",background:"#16161e",borderTop:"1px solid #2a2a3a",borderBottom:"1px solid #2a2a3a"}}>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"0 28px"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <span style={{fontSize:11,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"#6f4ceb",display:"inline-block",marginBottom:12}}>
            Trending AI Transformations
          </span>
          <h2 style={{fontSize:38,fontWeight:700,lineHeight:1.15,letterSpacing:"-.025em",color:"#fff",marginBottom:10}}>
            See The Transformation{" "}
            <span style={{background:"linear-gradient(135deg,#9b7ffe,#6f4ceb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              Before You Commit
            </span>
          </h2>
          <p style={{color:"#8080a0",fontSize:15,maxWidth:520,margin:"0 auto",lineHeight:1.65}}>
            Experience the full visual impact of AI transformations — no payment, no friction. Preview first, upgrade only if you love it.
          </p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
          {CARDS.map(c => (
            <div key={c.title}
              style={{background:"#1c1c28",border:"1px solid #2a2a3a",borderRadius:16,overflow:"hidden",cursor:"pointer",transition:"all .22s ease"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(111,76,235,.4)";e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 12px 36px rgba(0,0,0,.45)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="#2a2a3a";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}
            >
              <div style={{height:152,position:"relative",overflow:"hidden",background:c.grad}}>
                <span style={{position:"absolute",top:10,left:10,fontSize:9,fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:"rgba(255,255,255,.5)",background:"rgba(0,0,0,.45)",padding:"3px 8px",borderRadius:4,border:"1px solid rgba(255,255,255,.08)"}}>
                  {c.label}
                </span>
                <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <div style={{width:42,height:42,borderRadius:"50%",background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <StarIcon />
                  </div>
                </div>
              </div>
              <div style={{padding:16}}>
                <h3 style={{fontSize:16,fontWeight:600,color:"#fff",letterSpacing:"-.01em",marginBottom:6}}>{c.title}</h3>
                <p style={{fontSize:13,color:"#8080a0",lineHeight:1.5,marginBottom:12}}>{c.desc}</p>
                <span style={{display:"inline-flex",padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:500,border:"1px solid",...c.tagStyle}}>
                  {c.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div style={{textAlign:"center",marginTop:32}}>
          <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",border:"none",fontFamily:"inherit",background:"#6f4ceb",color:"#fff"}}>
            Try Your First Transformation <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
