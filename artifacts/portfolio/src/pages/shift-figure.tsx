import { useState } from "react";
import { ScreenshotDialog } from "@/components/ExpandableScreenshot";

type Box = readonly [x: number, y: number, width: number, height: number];
type Mark = readonly [x: number, y: number, width: number, height: number, label: number];
type Label = readonly [x: number, y: number, width: number, height: number, text: string, size?: number, color?: string, weight?: number];
const frames: Record<string, readonly [number, number]> = { affinity: [1982,840], "first-check": [1440,900] };
const chrome: Label = [61, 19, 43, 24, "Shift", 18, "#172139", 700];
const sideTenure: Label = [21, 293, 116, 19, "Time on platform", 12];
const labels: Record<string, Label[]> = {
  answers: [sideTenure],
  compare: [sideTenure,[306,180,125,17,"TIME ON PLATFORM",10],[577,600,137,20,"3+ years on platform",13],[298,917,46,17,"the site.",12]],
  detail: [sideTenure,[594,417,40,16,"the site",12]],
  evidence: [[21,293,116,19,"Time on platform",12],[985,369,335,19,"What we’d expect from their time on the platform",12,"#a3afc8"],[1183,807,22,17,"Shift",12,"#a3afc8"]],
  findings: [sideTenure,[306,330,245,36,"59% would not recommend the platform.",12],[864,870,44,18,"the site",11]],
  map: [sideTenure,[1235,102,107,17,"By time on platform",11,"#245cef",600],[935,729,40,17,"the site",12]],
  "first-summary": [[302,88,457,39,"What 200 workers told us",28,"#172139",700],[43,286,39,16,"the site,",12],[876,451,42,18,"the site",13],[437,774,43,17,"the site",13],[963,839,48,17,"the site",12]],
  review: [sideTenure],
  share: [[116,18,439,25,"Worker Survey 2026 · shared by Sachin Raj · view and comment",13],[458,387,48,18,"the site.",14],[974,406,52,18,"the site.",14],[724,734,30,18,"Shift,",13,"#984300"]],
  takeaway:[sideTenure],
  upload: [[96,194,780,21,"Worker Pulse Survey: the product team wants to know why workers are unhappy, and what to fix first. Both files look good.",14],[823,281,226,21,"Survey_Questions.xlsx",14,"#172139",650]],
};
// White and tinted backgrounds are kept as part of the original screenshot. These
// labels apply the final project name in the browser without altering the research artefacts.
const backgroundOverrides: Record<string, Record<string, string>> = {
  answers:{"21":"#f3f6f9"}, compare:{"21":"#f3f6f9","577":"#f3f6f9"}, detail:{"21":"#f3f6f9"},
  evidence:{"21":"#f3f6f9","985":"#111a3a","1183":"#111a3a"}, findings:{"21":"#f3f6f9"},
  map:{"21":"#f3f6f9","1235":"#f7faff"},
  "first-summary":{"43":"#f3f6f9","437":"#f3f6f9","963":"#f3f6f9"},
  review:{"21":"#dbdee2","61":"#e5e7eb"},
  share:{"724":"#fcf3e0"}, takeaway:{"21":"#f3f6f9"}
};

function ShiftFrame({ name, alt, crop, callouts, eager, original }: { name:string; alt:string; crop?:Box; callouts?:Mark[]; eager?:boolean; original?:boolean }) {
  const [width,height] = frames[name] ?? [1440,960];
  const [x,y,w,h] = crop ?? [0,0,width,height];
  const overlays = name === "affinity" ? [] : [chrome, ...(labels[name] ?? [])];
  const style = { width: width/w*100+"%", height: height/h*100+"%", left: -x/w*100+"%", top: -y/h*100+"%" };
  return (
    <span className="shift-shot" style={{width:original?w:"100%",aspectRatio:w+"/"+h,borderRadius:8}}>
      <img src={"/images/inspin/"+name+".png"} alt={alt} width={width} height={height} loading={eager?"eager":"lazy"} decoding="async" style={style}/>
      {(overlays.length>0 || callouts?.length) && <svg aria-hidden="true" viewBox={"0 0 "+width+" "+height} style={style}>
        {overlays.map(([lx,ly,lw,lh,word,size=12,color="#52617a",weight=400],index) => <g key={index} fontFamily="Inter, Arial, sans-serif">
          <rect x={lx} y={ly} width={lw} height={lh} fill={backgroundOverrides[name]?.[String(lx)] ?? "#fff"} />
          <text x={lx+2} y={name==="findings" && lx===306 ? 343 : ly+lh*.75} fill={color} fontSize={size} fontWeight={weight}>{word}</text>
          {name==="findings" && lx===306 && <text x={lx+2} y={360} fill={color} fontSize={size}>The average of 6.2 hides it.</text>}
        </g>)}
        {callouts?.map(([mx,my,mw,mh,n])=><g key={n} data-shift-callout={n}>
          <rect x={mx} y={my} width={mw} height={mh} rx="10" fill="none" stroke="#2658c9" strokeWidth="4" />
          <circle cx={mx+19} cy={my+19} r="15" fill="#234da9" stroke="white" strokeWidth="2" />
          <text x={mx+19} y={my+25} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="17" fontWeight="700" fill="white">{n}</text>
        </g>)}
      </svg>}
    </span>
  );
}
export function ShiftFigure({name,title,caption,crop,callouts,eager=false}:{name:string;title:string;caption:string;crop?:Box;callouts?:Mark[];eager?:boolean}) {
  const [original,setOriginal]=useState(false);
  return <figure className="inspin-screen">
    <div className="inspin-mat">
      <ScreenshotDialog title={title} badge style={{position:"relative",display:"block",width:"100%",padding:0,border:0,background:"transparent"}}
        trigger={<ShiftFrame name={name} alt={title} crop={crop} callouts={callouts} eager={eager}/>}>
        <div style={{padding:12}}>
          <button type="button" aria-pressed={original} style={{textDecoration:"underline",marginBottom:10}} onClick={()=>setOriginal(v=>!v)}>{original?"Fit to width":"View original size"}</button>
          <div tabIndex={0} role="region" aria-label="Screenshot detail; scroll to inspect" style={{overflow:"auto"}}>
            <ShiftFrame name={name} alt={title} callouts={callouts} original={original}/>
          </div>
        </div>
      </ScreenshotDialog>
    </div>
    <figcaption><strong>{title}</strong><span>{caption}</span></figcaption>
  </figure>;
}
