const pptxgen = require("pptxgenjs");

const C = {
  bg:"0A0E1A", bg2:"111827", card:"161D2F",
  indigo:"6366F1", violet:"818CF8", cyan:"22D3EE",
  white:"FFFFFF", offWhite:"E2E8F0", gray:"64748B",
  grayLt:"94A3B8", green:"10B981", amber:"F59E0B",
};
const sh = () => ({type:"outer",blur:12,offset:4,angle:135,color:"000000",opacity:0.35});
const sh2 = () => ({type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.2});

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";

  // ── SLIDE 1: TITLE ──────────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:5.2,h:5.625,fill:{color:C.card},line:{color:C.card}});
    s.addShape(pres.shapes.RECTANGLE,{x:5.2,y:0,w:0.06,h:5.625,fill:{color:C.indigo},line:{color:C.indigo}});
    s.addShape(pres.shapes.OVAL,{x:6.5,y:-1.0,w:5.0,h:5.0,fill:{color:C.indigo,transparency:90},line:{color:C.indigo,transparency:90}});
    s.addShape(pres.shapes.OVAL,{x:7.8,y:0.5,w:3.2,h:3.2,fill:{color:C.cyan,transparency:88},line:{color:C.cyan,transparency:88}});
    s.addShape(pres.shapes.OVAL,{x:6.2,y:3.4,w:2.2,h:2.2,fill:{color:C.violet,transparency:85},line:{color:C.violet,transparency:85}});
    s.addText("FINAL PROJECT PRESENTATION  *  B.TECH CSE (IoT)",{x:0.4,y:0.38,w:4.6,h:0.3,fontSize:8.5,fontFace:"Calibri",color:C.indigo,bold:true,charSpacing:2,margin:0});
    s.addText("Nuance",{x:0.32,y:0.82,w:4.8,h:1.05,fontSize:72,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    s.addText("AI",{x:0.32,y:1.75,w:4.8,h:0.95,fontSize:72,fontFace:"Calibri",color:C.indigo,bold:true,margin:0});
    s.addShape(pres.shapes.RECTANGLE,{x:0.38,y:2.82,w:2.8,h:0.055,fill:{color:C.indigo},line:{color:C.indigo}});
    s.addText("AI Contextual News Application",{x:0.38,y:2.98,w:4.6,h:0.38,fontSize:14,fontFace:"Calibri",color:C.offWhite,margin:0});
    s.addText("Real-time AI enrichment  *  Credibility scoring  *  Multi-provider news intelligence",{x:0.38,y:3.42,w:4.65,h:0.55,fontSize:10,fontFace:"Calibri",color:C.grayLt,margin:0});
    s.addShape(pres.shapes.RECTANGLE,{x:0.38,y:4.18,w:4.55,h:0.72,fill:{color:C.indigo},line:{color:C.indigo},shadow:sh()});
    s.addText("Sitanshu   *   Rohan   *   Chandrakant",{x:0.38,y:4.18,w:4.55,h:0.72,fontSize:12.5,fontFace:"Calibri",color:C.white,bold:true,align:"center",valign:"middle",margin:0});
    s.addText("21CSP302L - PROJECT",{x:5.5,y:2.5,w:4.2,h:0.35,fontSize:10,fontFace:"Calibri",color:C.grayLt,align:"center",charSpacing:2,margin:0});
    s.addText("SRM Institute of Science & Technology\nDept. of Networking and Communications\nMay 2026",{x:5.5,y:2.95,w:4.2,h:0.9,fontSize:11,fontFace:"Calibri",color:C.offWhite,align:"center",margin:0});
  }

  // ── SLIDE 2: AGENDA ────────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:0.08,fill:{color:C.indigo},line:{color:C.indigo}});
    s.addText("Agenda",{x:0.5,y:0.28,w:9,h:0.75,fontSize:42,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const items=[
      ["01","Problem Statement","The gap in modern news consumption"],
      ["02","Solution & Architecture","How Nuance AI addresses the gap"],
      ["03","Sprint 1 -- Backend","Server, MongoDB, News API pipeline"],
      ["04","Sprint 2 -- AI + Frontend","Claude integration and React UI"],
      ["05","Sprint 3 -- Deployment","Docker, cloud, production validation"],
      ["06","Results & Performance","Benchmarks, AI quality, and outcomes"],
      ["07","Future Scope","Roadmap beyond v1.0"],
    ];
    items.forEach(([num,title,sub],i) => {
      const col=i<4?0:1, row=i<4?i:i-4;
      const bx=col===0?0.5:5.3, by=1.25+row*1.0;
      s.addShape(pres.shapes.OVAL,{x:bx,y:by+0.08,w:0.52,h:0.52,fill:{color:C.indigo},line:{color:C.indigo}});
      s.addText(num,{x:bx,y:by+0.08,w:0.52,h:0.52,fontSize:11,fontFace:"Calibri",color:C.white,bold:true,align:"center",valign:"middle",margin:0});
      s.addText(title,{x:bx+0.65,y:by,w:4.2,h:0.35,fontSize:13.5,fontFace:"Calibri",color:C.white,bold:true,margin:0});
      s.addText(sub,{x:bx+0.65,y:by+0.36,w:4.2,h:0.28,fontSize:10,fontFace:"Calibri",color:C.grayLt,margin:0});
      if((col===0&&i<3)||(col===1&&i<6))
        s.addShape(pres.shapes.RECTANGLE,{x:bx,y:by+0.72,w:4.5,h:0.02,fill:{color:C.card},line:{color:C.card}});
    });
  }

  // ── SLIDE 3: PROBLEM STATEMENT ─────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:0.08,fill:{color:C.indigo},line:{color:C.indigo}});
    s.addText("PROBLEM STATEMENT",{x:0.5,y:0.18,w:5,h:0.3,fontSize:9,fontFace:"Calibri",color:C.indigo,bold:true,charSpacing:3,margin:0});
    s.addText("The News Intelligence Gap",{x:0.5,y:0.52,w:9,h:0.72,fontSize:40,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const problems=[
      ["Information\nOverload","Thousands of articles published daily. Readers cannot meaningfully engage with more than a fraction of available content.",C.indigo],
      ["No Credibility\nSignals","Readers cannot distinguish reliable reporting from misinformation without spending significant time on independent verification.",C.cyan],
      ["Zero Context\nIntelligence","News platforms deliver raw text only -- no background context, entity identification, or implication analysis is provided.",C.violet],
    ];
    problems.forEach(([title,desc,accent],i) => {
      const bx=0.38+i*3.22;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.5,w:3.02,h:3.4,fill:{color:C.card},line:{color:C.card},shadow:sh()});
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.5,w:3.02,h:0.1,fill:{color:accent},line:{color:accent}});
      s.addText("0"+(i+1),{x:bx+0.2,y:1.72,w:0.72,h:0.72,fontSize:28,fontFace:"Calibri",color:accent,bold:true,margin:0});
      s.addText(title,{x:bx+0.2,y:2.5,w:2.6,h:0.72,fontSize:15,fontFace:"Calibri",color:C.white,bold:true,margin:0});
      s.addText(desc,{x:bx+0.2,y:3.28,w:2.6,h:1.48,fontSize:10.5,fontFace:"Calibri",color:C.grayLt,margin:0});
    });
    s.addShape(pres.shapes.RECTANGLE,{x:0.38,y:5.08,w:9.24,h:0.38,fill:{color:C.indigo,transparency:80},line:{color:C.indigo,transparency:60}});
    s.addText("These three failures undermine informed public discourse and democratic participation at scale.",{x:0.55,y:5.08,w:9.0,h:0.38,fontSize:11,fontFace:"Calibri",color:C.white,italic:true,valign:"middle",margin:0});
  }

  // ── SLIDE 4: SOLUTION + ARCHITECTURE ───────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:0.08,fill:{color:C.cyan},line:{color:C.cyan}});
    s.addText("SOLUTION & ARCHITECTURE",{x:0.5,y:0.18,w:5,h:0.3,fontSize:9,fontFace:"Calibri",color:C.cyan,bold:true,charSpacing:3,margin:0});
    s.addText("How Nuance AI Works",{x:0.5,y:0.52,w:9,h:0.68,fontSize:40,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const layers=[
      ["News Providers","NewsAPI * GNews\nThe Guardian",C.amber],
      ["Backend API","Node.js + Express\nREST endpoints",C.indigo],
      ["AI Engine","Claude LLM\nContext + Score",C.violet],
      ["Database","MongoDB\nTTL Caching",C.cyan],
      ["Frontend","React + Vite\nResponsive UI",C.green],
    ];
    layers.forEach(([title,sub,accent],i) => {
      const bx=0.25+i*1.92;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.42,w:1.72,h:1.95,fill:{color:C.card},line:{color:accent,pt:1.2},shadow:sh2()});
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.42,w:1.72,h:0.12,fill:{color:accent},line:{color:accent}});
      s.addText(title,{x:bx+0.1,y:1.65,w:1.52,h:0.42,fontSize:11.5,fontFace:"Calibri",color:C.white,bold:true,margin:0});
      s.addText(sub,{x:bx+0.1,y:2.12,w:1.52,h:0.72,fontSize:9.5,fontFace:"Calibri",color:C.grayLt,margin:0});
      if(i<4){
        s.addShape(pres.shapes.RECTANGLE,{x:bx+1.72,y:2.35,w:0.2,h:0.06,fill:{color:C.gray},line:{color:C.gray}});
        s.addText(">",{x:bx+1.88,y:2.25,w:0.2,h:0.28,fontSize:9,fontFace:"Calibri",color:C.gray,margin:0});
      }
    });
    const features=[["Contextual Summary",C.indigo],["Credibility Score 0-100",C.cyan],["Entity Extraction",C.violet],["Bullet-point Digest",C.green]];
    features.forEach(([label,accent],i) => {
      const bx=0.38+i*2.38;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:3.62,w:2.18,h:0.52,fill:{color:accent,transparency:82},line:{color:accent,pt:1}});
      s.addText(label,{x:bx,y:3.62,w:2.18,h:0.52,fontSize:10.5,fontFace:"Calibri",color:C.white,bold:true,align:"center",valign:"middle",margin:0});
    });
    s.addShape(pres.shapes.RECTANGLE,{x:0.38,y:4.35,w:9.24,h:0.88,fill:{color:C.card},line:{color:C.indigo,pt:0.8},shadow:sh2()});
    s.addText("Docker + Docker Compose  *  Railway (Backend)  *  Vercel (Frontend)  *  MongoDB Atlas (Database)",{x:0.55,y:4.35,w:9.0,h:0.88,fontSize:12,fontFace:"Calibri",color:C.offWhite,align:"center",valign:"middle",margin:0});
  }

  // ── SLIDE 5: SPRINT 1 ──────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:0.12,h:5.625,fill:{color:C.amber},line:{color:C.amber}});
    s.addText("SPRINT 1",{x:0.28,y:0.18,w:4,h:0.3,fontSize:9,fontFace:"Calibri",color:C.amber,bold:true,charSpacing:3,margin:0});
    s.addText("Backend Setup &\nNews Integration",{x:0.28,y:0.52,w:5.2,h:1.25,fontSize:36,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    [["Sitanshu","Server & Middleware"],["Rohan","MongoDB & Schemas"],["Chandrakant","News API Pipeline"]].forEach(([name,role],i) => {
      const bx=0.28+i*3.2;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.92,w:2.98,h:0.58,fill:{color:C.amber,transparency:82},line:{color:C.amber,pt:1}});
      s.addText(name+" -- "+role,{x:bx,y:1.92,w:2.98,h:0.58,fontSize:10.5,fontFace:"Calibri",color:C.white,bold:true,align:"center",valign:"middle",margin:0});
    });
    const del=[
      "Express server initialized with CORS, routing, and centralized error handling middleware",
      "MongoDB connected with Mongoose schemas for all 5 collections including newscaches and aicontexts",
      "TTL-indexed caching on newscaches -- auto-expiry validated at configured 300-second interval",
      "NewsAPI, GNews & The Guardian integrated behind unified provider-agnostic newsService interface",
      "/api/news, /api/news/:id, and /api/search endpoints tested and returning normalized article data",
      "Docker Compose scaffold validated -- backend and MongoDB containers start with a single command",
    ];
    del.forEach((d,i) => {
      const col=i<3?0:1, row=i<3?i:i-3;
      const bx=col===0?0.28:5.18, by=2.7+row*0.92;
      s.addShape(pres.shapes.OVAL,{x:bx,y:by+0.12,w:0.18,h:0.18,fill:{color:C.amber},line:{color:C.amber}});
      s.addText(d,{x:bx+0.28,y:by,w:4.6,h:0.78,fontSize:10.5,fontFace:"Calibri",color:C.offWhite,margin:0});
    });
  }

  // ── SLIDE 6: SPRINT 2 ──────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:0.12,h:5.625,fill:{color:C.violet},line:{color:C.violet}});
    s.addText("SPRINT 2",{x:0.28,y:0.18,w:4,h:0.3,fontSize:9,fontFace:"Calibri",color:C.violet,bold:true,charSpacing:3,margin:0});
    s.addText("AI Integration &\nReact Frontend",{x:0.28,y:0.52,w:5.2,h:1.25,fontSize:36,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    [["Sitanshu","Claude AI Service + Caching"],["Rohan","React UI + Hooks"],["Chandrakant","Credibility Service + QA"]].forEach(([name,role],i) => {
      const bx=0.28+i*3.2;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.92,w:2.98,h:0.58,fill:{color:C.violet,transparency:82},line:{color:C.violet,pt:1}});
      s.addText(name+" -- "+role,{x:bx,y:1.92,w:2.98,h:0.58,fontSize:10.5,fontFace:"Calibri",color:C.white,bold:true,align:"center",valign:"middle",margin:0});
    });
    const del=[
      "Claude API integrated via aiService.js with structured JSON prompts for context and summarization",
      "MongoDB AI output caching live -- aicontexts and credibilityscores collections operational",
      "Credibility scoring service producing 0-100 scores with structured reasoning per article",
      "React + Vite frontend built -- App.jsx, useNews hooks, centralized api.js service layer",
      "Real-time search bar, category filter, and saved article toggle all functional",
      "Vite dev proxy configured for CORS-free frontend to backend communication",
    ];
    del.forEach((d,i) => {
      const col=i<3?0:1, row=i<3?i:i-3;
      const bx=col===0?0.28:5.18, by=2.7+row*0.92;
      s.addShape(pres.shapes.OVAL,{x:bx,y:by+0.12,w:0.18,h:0.18,fill:{color:C.violet},line:{color:C.violet}});
      s.addText(d,{x:bx+0.28,y:by,w:4.6,h:0.78,fontSize:10.5,fontFace:"Calibri",color:C.offWhite,margin:0});
    });
  }

  // ── SLIDE 7: SPRINT 3 ──────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:0.12,h:5.625,fill:{color:C.cyan},line:{color:C.cyan}});
    s.addText("SPRINT 3",{x:0.28,y:0.18,w:4,h:0.3,fontSize:9,fontFace:"Calibri",color:C.cyan,bold:true,charSpacing:3,margin:0});
    s.addText("Deployment,\nOptimization & Testing",{x:0.28,y:0.52,w:5.8,h:1.25,fontSize:36,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    [["Sitanshu","Docker + Cloud Deployment"],["Rohan","Integration & Performance"],["Chandrakant","Testing + Documentation"]].forEach(([name,role],i) => {
      const bx=0.28+i*3.2;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.92,w:2.98,h:0.58,fill:{color:C.cyan,transparency:82},line:{color:C.cyan,pt:1}});
      s.addText(name+" -- "+role,{x:bx,y:1.92,w:2.98,h:0.58,fontSize:10.5,fontFace:"Calibri",color:C.white,bold:true,align:"center",valign:"middle",margin:0});
    });
    const del=[
      "Docker Compose validated -- all 3 services up with a single docker-compose up command",
      "Backend deployed on Railway, frontend on Vercel, database on MongoDB Atlas free tier",
      "/api/health endpoint reporting DB status, provider config, and server uptime in real time",
      "All 7 API endpoints tested and validated in the containerized production environment",
      "Latency benchmarks confirmed -- cached AI responses under 35ms vs 2800ms cold call",
      "Full project report completed with sprint docs, results, and ICSIE 2026 paper submitted",
    ];
    del.forEach((d,i) => {
      const col=i<3?0:1, row=i<3?i:i-3;
      const bx=col===0?0.28:5.18, by=2.7+row*0.92;
      s.addShape(pres.shapes.OVAL,{x:bx,y:by+0.12,w:0.18,h:0.18,fill:{color:C.cyan},line:{color:C.cyan}});
      s.addText(d,{x:bx+0.28,y:by,w:4.6,h:0.78,fontSize:10.5,fontFace:"Calibri",color:C.offWhite,margin:0});
    });
  }

  // ── SLIDE 8: RESULTS & PERFORMANCE ─────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:0.08,fill:{color:C.green},line:{color:C.green}});
    s.addText("RESULTS & PERFORMANCE",{x:0.5,y:0.18,w:5,h:0.3,fontSize:9,fontFace:"Calibri",color:C.green,bold:true,charSpacing:3,margin:0});
    s.addText("What We Achieved",{x:0.5,y:0.52,w:9,h:0.68,fontSize:40,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const stats=[
      ["~35ms","Cached AI\nResponse Time"],
      ["~2800ms","Cold Claude\nAPI Call"],
      ["99%","Latency\nReduction"],
      ["75-95","Credibility Score\nMajor Sources"],
      ["50","Articles\nBenchmarked"],
    ];
    stats.forEach(([val,lbl],i) => {
      const bx=0.28+i*1.9;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:1.42,w:1.72,h:1.55,fill:{color:C.card},line:{color:i===2?C.green:C.card},shadow:sh2()});
      s.addText(val,{x:bx,y:1.58,w:1.72,h:0.68,fontSize:i===2?30:26,fontFace:"Calibri",color:i===2?C.green:C.violet,bold:true,align:"center",margin:0});
      s.addText(lbl,{x:bx+0.08,y:2.3,w:1.56,h:0.58,fontSize:9.5,fontFace:"Calibri",color:C.grayLt,align:"center",margin:0});
    });
    s.addChart(pres.charts.BAR,[{
      name:"Response Time (ms)",
      labels:["/api/news (cached)","/api/context (cached)","/api/credibility (cached)","/api/context (cold)","/api/credibility (cold)"],
      values:[45,35,30,2800,2200]
    }],{
      x:0.28,y:3.1,w:9.44,h:2.2,
      barDir:"bar",
      chartColors:["6366F1"],
      chartArea:{fill:{color:C.card},roundedCorners:false},
      catAxisLabelColor:C.grayLt, valAxisLabelColor:C.grayLt,
      valGridLine:{color:"1E293B",size:0.5}, catGridLine:{style:"none"},
      showValue:true, dataLabelColor:C.white, dataLabelFontSize:9,
      dataLabelPosition:"outEnd", showLegend:false,
      catAxisFontSize:9, valAxisFontSize:9,
    });
  }

  // ── SLIDE 9: AI QUALITY ─────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:0.08,fill:{color:C.violet},line:{color:C.violet}});
    s.addText("RESULTS & PERFORMANCE",{x:0.5,y:0.18,w:5,h:0.3,fontSize:9,fontFace:"Calibri",color:C.violet,bold:true,charSpacing:3,margin:0});
    s.addText("AI Quality Outcomes",{x:0.5,y:0.52,w:9,h:0.68,fontSize:40,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const tableRows=[
      [{text:"Feature",options:{bold:true,color:C.white,fill:{color:"1E1B4B"}}},
       {text:"Nuance AI",options:{bold:true,color:C.indigo,fill:{color:"1E1B4B"}}},
       {text:"AllSides",options:{bold:true,color:C.grayLt,fill:{color:"1E1B4B"}}},
       {text:"Standard",options:{bold:true,color:C.grayLt,fill:{color:"1E1B4B"}}}],
      [{text:"AI Context Summary"},{text:"Yes",options:{color:C.green,bold:true}},{text:"No",options:{color:"EF4444"}},{text:"No",options:{color:"EF4444"}}],
      [{text:"Credibility Score"},{text:"AI 0-100",options:{color:C.green,bold:true}},{text:"Human-rated",options:{color:C.amber}},{text:"No",options:{color:"EF4444"}}],
      [{text:"Entity Extraction"},{text:"Yes",options:{color:C.green,bold:true}},{text:"No",options:{color:"EF4444"}},{text:"No",options:{color:"EF4444"}}],
      [{text:"Real-time Coverage"},{text:"Yes",options:{color:C.green,bold:true}},{text:"Partial",options:{color:C.amber}},{text:"Yes",options:{color:C.green}}],
      [{text:"Open Architecture"},{text:"Yes",options:{color:C.green,bold:true}},{text:"No",options:{color:"EF4444"}},{text:"No",options:{color:"EF4444"}}],
    ];
    const styled=tableRows.map((row,ri)=>row.map(cell=>({
      text:cell.text,
      options:{...(cell.options||{}),fill:{color:cell.options?.fill?.color||(ri%2===0?"161D2F":"0F1520")},
        fontSize:10.5,fontFace:"Calibri",color:cell.options?.color||C.offWhite,
        bold:cell.options?.bold||false,valign:"middle",margin:[5,8,5,8]}
    })));
    s.addTable(styled,{x:0.35,y:1.42,w:5.5,colW:[2.2,1.3,1.0,1.0],border:{pt:0.5,color:"1E293B"},rowH:0.52});
    const insights=[["3-7","Named entities\nextracted per article",C.indigo],["2-4","Specific implications\nidentified per article",C.violet],["<10%","Plagiarism index\nin project report",C.green]];
    insights.forEach(([val,lbl,accent],i) => {
      const by=1.42+i*1.38;
      s.addShape(pres.shapes.RECTANGLE,{x:6.2,y:by,w:3.45,h:1.22,fill:{color:C.card},line:{color:accent,pt:1},shadow:sh2()});
      s.addShape(pres.shapes.RECTANGLE,{x:6.2,y:by,w:0.1,h:1.22,fill:{color:accent},line:{color:accent}});
      s.addText(val,{x:6.38,y:by+0.1,w:1.1,h:0.72,fontSize:32,fontFace:"Calibri",color:accent,bold:true,margin:0});
      s.addText(lbl,{x:7.52,y:by+0.18,w:2.0,h:0.72,fontSize:10.5,fontFace:"Calibri",color:C.offWhite,margin:0});
    });
  }

  // ── SLIDE 10: FUTURE SCOPE ─────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:0.08,fill:{color:C.cyan},line:{color:C.cyan}});
    s.addText("FUTURE SCOPE",{x:0.5,y:0.18,w:5,h:0.3,fontSize:9,fontFace:"Calibri",color:C.cyan,bold:true,charSpacing:3,margin:0});
    s.addText("Roadmap Beyond v1.0",{x:0.5,y:0.52,w:9,h:0.68,fontSize:40,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const items=[
      ["Multi-Language\nSupport","Extend Claude enrichment to Arabic, Mandarin, Spanish and French news sources.",C.indigo,"Near-Term"],
      ["Browser\nExtension","Surface AI context and credibility scores directly on any news website.",C.violet,"Near-Term"],
      ["Personalised\nFeed","User profiling and preference learning to customise AI context depth and categories.",C.cyan,"Mid-Term"],
      ["Real-Time\nFact-Checking","Integration with knowledge graph APIs for citation-backed fact verification.",C.amber,"Mid-Term"],
      ["Mobile\nApplication","React Native app with push notifications and voice-activated playback.",C.green,"Long-Term"],
      ["Collaborative\nAnnotation","Community-driven AI output feedback and credibility calibration system.",C.violet,"Long-Term"],
    ];
    items.forEach(([title,desc,accent,phase],i) => {
      const col=i%3, row=Math.floor(i/3);
      const bx=0.28+col*3.25, by=1.45+row*1.95;
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:by,w:3.06,h:1.78,fill:{color:C.card},line:{color:C.card},shadow:sh2()});
      s.addShape(pres.shapes.RECTANGLE,{x:bx,y:by,w:3.06,h:0.09,fill:{color:accent},line:{color:accent}});
      s.addShape(pres.shapes.RECTANGLE,{x:bx+2.0,y:by+0.15,w:0.92,h:0.3,fill:{color:accent,transparency:78},line:{color:accent}});
      s.addText(phase,{x:bx+2.0,y:by+0.15,w:0.92,h:0.3,fontSize:7.5,fontFace:"Calibri",color:C.white,align:"center",valign:"middle",margin:0});
      s.addText(title,{x:bx+0.15,y:by+0.18,w:1.8,h:0.56,fontSize:13,fontFace:"Calibri",color:C.white,bold:true,margin:0});
      s.addText(desc,{x:bx+0.15,y:by+0.82,w:2.76,h:0.88,fontSize:9.5,fontFace:"Calibri",color:C.grayLt,margin:0});
    });
  }

  // ── SLIDE 11: THANK YOU ────────────────────────────────
  {
    const s = pres.addSlide();
    s.background = {color:C.bg};
    s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:5.5,h:5.625,fill:{color:C.card},line:{color:C.card}});
    s.addShape(pres.shapes.RECTANGLE,{x:5.5,y:0,w:0.07,h:5.625,fill:{color:C.indigo},line:{color:C.indigo}});
    s.addShape(pres.shapes.OVAL,{x:6.5,y:-0.8,w:4.8,h:4.8,fill:{color:C.indigo,transparency:90},line:{color:C.indigo,transparency:90}});
    s.addShape(pres.shapes.OVAL,{x:7.4,y:0.5,w:3.0,h:3.0,fill:{color:C.violet,transparency:85},line:{color:C.violet,transparency:85}});
    s.addShape(pres.shapes.OVAL,{x:6.8,y:3.5,w:2.0,h:2.0,fill:{color:C.cyan,transparency:88},line:{color:C.cyan,transparency:88}});
    s.addText("Thank",{x:0.42,y:0.95,w:5.0,h:1.15,fontSize:78,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    s.addText("You.",{x:0.42,y:1.95,w:5.0,h:1.15,fontSize:78,fontFace:"Calibri",color:C.indigo,bold:true,margin:0});
    s.addShape(pres.shapes.RECTANGLE,{x:0.42,y:3.22,w:3.0,h:0.055,fill:{color:C.indigo},line:{color:C.indigo}});
    s.addText("Nuance AI -- AI Contextual News Application\n21CSP302L Project  *  SRM IST  *  May 2026",{x:0.42,y:3.38,w:5.0,h:0.72,fontSize:11,fontFace:"Calibri",color:C.grayLt,margin:0});
    s.addText("Sitanshu  *  Rohan  *  Chandrakant",{x:0.42,y:4.2,w:5.0,h:0.42,fontSize:13,fontFace:"Calibri",color:C.offWhite,bold:true,margin:0});
    s.addText("Under the guidance of Dr. R. Sujatha, Asst. Professor\nDept. of Networking and Communications",{x:0.42,y:4.72,w:5.0,h:0.6,fontSize:10,fontFace:"Calibri",color:C.gray,margin:0});
    s.addText("Key Takeaways",{x:5.75,y:0.55,w:4.0,h:0.5,fontSize:16,fontFace:"Calibri",color:C.white,bold:true,margin:0});
    const tk=[
      ["Production-ready full-stack AI news platform",C.indigo],
      ["99% latency reduction via MongoDB AI caching",C.cyan],
      ["Multi-provider news pipeline with failover",C.violet],
      ["Claude-powered credibility scoring validated",C.green],
      ["Containerized and deployed to cloud platforms",C.amber],
      ["Conference paper submitted -- ICSIE 2026",C.violet],
    ];
    tk.forEach(([txt,accent],i) => {
      const by=1.22+i*0.68;
      s.addShape(pres.shapes.OVAL,{x:5.75,y:by+0.12,w:0.2,h:0.2,fill:{color:accent},line:{color:accent}});
      s.addText(txt,{x:6.08,y:by,w:3.7,h:0.52,fontSize:11,fontFace:"Calibri",color:C.offWhite,margin:0});
    });
  }

  await pres.writeFile({fileName:"/Users/cssubudhi/Downloads/Nuance-AI/Nuance-AI/nuance_ai_final.pptx"});
  console.log("Done! File saved to /Users/cssubudhi/Downloads/Nuance-AI/Nuance-AI/nuance_ai_final.pptx");
}
build().catch(console.error);