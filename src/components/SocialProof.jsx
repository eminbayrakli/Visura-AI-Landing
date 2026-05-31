import React from "react";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const STATS = [
  { n:"30M+", l:"AI visuals generated" },
  { n:"2.4M+", l:"Weekly transformations" },
  { n:"92%", l:"Users share their first result" },
];

const TESTIS = [
  {
    text:"\"The preview-first flow made me instantly want to try more styles. I didn't have to commit to anything upfront.\"",
    handle:"@visualsbylena", init:"VL",
  },
  {
    text:"\"I posted my first AI portrait and it instantly became my top performing story. The result was ready in seconds.\"",
    handle:"@noahcreates", init:"NC",
  },
];

export default function SocialProof() {
  return (
    <section style={{padding:"80px 0",background:"#16161e",borderTop:"1px solid #2a2a3a",borderBottom:"1px solid #2a2a3a"}}>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"0 28px"}}>
        <div style={{marginBottom:40}}>
          <span style={{fontSize:11,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"#6f4ceb",display:"inline-block",marginBottom:12}}>
            Trending With Creators
          </span>
          <h2 style={{fontSize:38,fontWeight:700,lineHeight:1.15,letterSpacing:"-.025em",color:"#fff",marginBottom:10}}>
            Millions Are Turning Photos Into{" "}
            <span style={{background:"linear-gradient(135deg,#9b7ffe,#6f4ceb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              Shareable AI Visuals
            </span>
          </h2>
          <p style={{color:"#8080a0",fontSize:15,maxWidth:520,lineHeight:1.65}}>
            Creators use Visora AI to make instantly shareable content — and 92% share their very first result.
          </p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:48,alignItems:"start"}}>
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
              {STATS.map(s => (
                <div key={s.n} style={{background:"#1c1c28",border:"1px solid #2a2a3a",borderRadius:12,padding:"20px 18px"}}>
                  <div style={{fontSize:30,fontWeight:800,color:"#fff",letterSpacing:"-.03em",lineHeight:1}}>{s.n}</div>
                  <div style={{fontSize:12,color:"#8080a0",marginTop:5,lineHeight:1.4}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {TESTIS.map(t => (
              <div key={t.handle}
                style={{background:"#1c1c28",border:"1px solid #2a2a3a",borderRadius:12,padding:"16px 18px",transition:"all .2s ease"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(111,76,235,.3)";e.currentTarget.style.transform="translateY(-2px)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#2a2a3a";e.currentTarget.style.transform="translateY(0)"}}
              >
                <p style={{fontSize:13,color:"rgba(228,228,240,.82)",lineHeight:1.6,marginBottom:12}}>{t.text}</p>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:28,height:28,borderRadius:"50%",background:"rgba(111,76,235,.28)",border:"1px solid rgba(111,76,235,.28)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:600,color:"#a89eff",flexShrink:0}}>
                    {t.init}
                  </div>
                  <span style={{fontSize:12,color:"#8080a0"}}>{t.handle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{textAlign:"center",marginTop:32}}>
          <button style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 20px",borderRadius:9,fontSize:14,fontWeight:500,cursor:"pointer",border:"none",fontFamily:"inherit",background:"#6f4ceb",color:"#fff"}}>
            Try Your First AI Transformation <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
