import{g as Ot}from"./gsap-DdEiTQuA.js";import{W as $n,S as rn,a as Mn,C as Jt,P as kn,I as Cn,b as Hs,D as _a,c as An,d as In,e as Ln,V as En,G as ts,R as Ds,M as Gs,f as Vs,g as qs,B as ea,h as Ka,L as da,i as Ia,O as Tn,j as Fn,k as Na,F as va,l as Bn,m as Pn,n as Nn,o as js,p as Rn}from"./three-isDysgKH.js";import{s as Tt,m as ga,a as Us,l as oa,z as On,i as fs,b as zn,c as Hn,d as Dn,e as Gn,f as Vn,x as qn,y as jn,g as Xa,h as Un,j as Wn,k as Yn,n as _n,o as Kn,p as Xn,q as Ws,r as Ys,t as cn,u as Cs,v as ln,w as Qn,A as gs,B as Zn,C as Jn,D as ei,E as ti,F as ai,G as _s}from"./d3-DrC31N38.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))p(c);new MutationObserver(c=>{for(const h of c)if(h.type==="childList")for(const l of h.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&p(l)}).observe(document,{childList:!0,subtree:!0});function a(c){const h={};return c.integrity&&(h.integrity=c.integrity),c.referrerPolicy&&(h.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?h.credentials="include":c.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function p(c){if(c.ep)return;c.ep=!0;const h=a(c);fetch(c.href,h)}})();const bs=new Set(["start","explore","lab","papers","curate"]),Ks=new Set(["section","newest","oldest","title"]),Xs=new Set(["table","grouped","cards"]),ra={pinned:"asa-pinned-v2",notes:"asa-notes-v2",learned:"asa-learned-v2"},Ra=Object.freeze({query:"",sectionId:"",subsectionSlug:"",concept:"",venueFamily:"",venueBase:"",yearMin:"",yearMax:"",tag:"",codeOnly:!1,sort:"section",displayMode:"table"}),si=new Set(["TC","TPDS","TACO","TOCS","TOC","JMLR","JSSC","CAL","IEEE Micro","Nature","Science","TMLR","TPAMI","TCAD","TVLSI","TODAES","JACM","SIAM"]);function vs(e,n){try{const a=window.localStorage.getItem(e);return a?JSON.parse(a)??n:n}catch{return n}}function Oa(e,n){try{window.localStorage.setItem(e,JSON.stringify(n))}catch{}}async function La(e){const n=String(e??"");try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(n),!0}catch{}try{const a=document.createElement("textarea");a.value=n,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-9999px",a.style.opacity="0",document.body.appendChild(a),a.select();const p=document.execCommand("copy");return document.body.removeChild(a),p}catch{return!1}}function ni(e){const a=(e.shortName||(e.title||e.label||e.id||"paper").split(/[\s:/-]+/).filter(c=>c.length>2).slice(0,2).join("")).toLowerCase().replace(/[^a-z0-9]+/g,"").slice(0,24),p=e.year?String(e.year):"nd";return`${a||e.id||"paper"}${p}`}function Zt(e){return String(e??"").replace(/\s+/g," ").replace(/[{}]/g,"").trim()}function Ga(e){if(!e)return"";const n=ni(e),a=Zt(e.label||e.title||e.shortName||"Untitled"),p=(e.venueBase||"").trim(),c=(e.venue||p||"").trim(),h=p.toLowerCase()==="arxiv"||e.venueFamily==="arXiv"&&!!e.arxivId,l=e.venueFamily==="Resources & Industry",g=si.has(p);let u="inproceedings";h||l?u="misc":g&&(u="article");const i=[];i.push(`  title        = {{${a}}}`),e.year&&i.push(`  year         = {${e.year}}`),u==="inproceedings"&&c?i.push(`  booktitle    = {Proceedings of ${Zt(p||c)} (${Zt(c)})}`):u==="article"&&c?i.push(`  journal      = {${Zt(p||c)}}`):h?i.push(`  howpublished = {arXiv preprint${e.arxivId?` arXiv:${Zt(e.arxivId)}`:""}}`):c&&i.push(`  howpublished = {${Zt(c)}}`),e.arxivId&&(i.push(`  eprint       = {${Zt(e.arxivId)}}`),i.push("  archivePrefix = {arXiv}")),e.doi&&i.push(`  doi          = {${Zt(e.doi)}}`),e.url&&i.push(`  url          = {${e.url}}`);const v=[];return e.sectionShort&&v.push(`Domain: ${e.sectionShort}`),e.codeUrl&&v.push(`Code: ${e.codeUrl}`),v.length&&i.push(`  note         = {${Zt(v.join(" | "))}}`),`@${u}{${n},
${i.join(`,
`)}
}`}function ns(e){if(!e)return"";const n=u=>String(u??"").replace(/\|/g,"\\|").replace(/\r?\n/g," ").trim(),a=n(e.label||e.title||e.shortName||e.id),p=e.url?`[${a}](${e.url})`:a,c=n(e.venue||"—"),h=Array.isArray(e.tags)&&e.tags.length?" "+e.tags.map(u=>`\`[${u}]\``).join(" "):"",l=n(e.contribution||"—")+h,g=e.hasCode&&e.codeUrl?`[${n(e.codeLabel||"code")}](${e.codeUrl})`:"—";return`| ${p} | ${c} | ${l} | ${g} |`}function ii(e){const n=String(e??"");return/[",\r\n]/.test(n)?`"${n.replace(/"/g,'""')}"`:n}function Ls(e,n=null){const a=Array.isArray(e)?e:[],p=n&&typeof n=="object",c=["id","shortName","title","label","venue","venueBase","venueFamily","year","section","subsection","contribution","concepts","tags","url","codeUrl","arxivId","doi"];p&&c.push("note");const h=[c.join(",")];for(const l of a){const g=[l.id,l.shortName||"",l.title||"",l.label||"",l.venue||"",l.venueBase||"",l.venueFamily||"",l.year??"",l.sectionTitle||l.sectionShort||"",l.subsection||"",l.contribution||"",(l.concepts||[]).join("; "),(l.tags||[]).join("; "),l.url||"",l.codeUrl||"",l.arxivId||"",l.doi||""];p&&g.push(n[l.id]||""),h.push(g.map(ii).join(","))}return h.join(`
`)}function Ea(e,n,a="text/plain;charset=utf-8"){const p=new Blob([n],{type:a}),c=URL.createObjectURL(p),h=document.createElement("a");h.href=c,h.download=e,h.style.display="none",document.body.appendChild(h),h.click(),window.setTimeout(()=>{document.body.removeChild(h),URL.revokeObjectURL(c)},100)}function oi(e){var ue;const n=Array.isArray(e==null?void 0:e.entries)?e.entries:[],a=Array.isArray(e==null?void 0:e.sections)?e.sections:[],p=Array.isArray((ue=e==null?void 0:e.concepts)==null?void 0:ue.nodes)?e.concepts.nodes:[],c=new Map,h=new Map,l=new Map,g=new Map,u=new Map,i=new Set;for(const w of p)w.id&&w.name&&(g.set(w.id,w.name),u.set(w.name.toLowerCase(),w.name));for(const w of a)for(const M of w.subsections||[])M.slug&&l.set(M.slug,w.id);for(const w of n){c.set(w.id,w),w.venueFamily&&i.add(w.venueFamily),w.subsectionSlug&&!l.has(w.subsectionSlug)&&l.set(w.subsectionSlug,w.sectionId);const M=[w.label,w.shortName,w.title,w.contribution,w.venue,w.venueBase,w.venueFamily,w.sectionTitle,w.sectionShort,w.subsection,...w.concepts||[],...w.tags||[],w.arxivId,w.doi,w.year!=null?String(w.year):""].filter(Boolean).join(" ").toLowerCase();h.set(w.id,M)}const v=vs(ra.pinned,[]),t=new Set(Array.isArray(v)?v.filter(w=>c.has(w)):[]),D=vs(ra.notes,{}),z=D&&typeof D=="object"&&!Array.isArray(D)?{...D}:{},ae=vs(ra.learned,[]),X=new Set(Array.isArray(ae)?ae:[]),T={activeView:"start",pinnedIds:t,notes:z,completedLearning:X,filters:{...Ra}};let k=null,A=0;const $=new Set;function L(w){if(!w)return"";if(g.has(w))return g.get(w);const M=w.toLowerCase();return u.has(M)?u.get(M):w}function V(w,{isInit:M=!1}={}){const xe=String(w||"").replace(/^#/,"").trim();if(!xe)return{paperId:null,stackLoaded:0};if(!xe.includes("="))return bs.has(xe)?(T.activeView=xe,{paperId:null,stackLoaded:0}):c.has(xe)?{paperId:xe,stackLoaded:0}:{paperId:null,stackLoaded:0};const te=new URLSearchParams(xe);let I=te.get("view")||"";const Ze=te.get("paper")||"",b=te.get("stack")||"",J=["section","sub","subsection","concept","venue","venueFamily","venueBase","q","ymin","ymax","tag","code"].some(f=>te.has(f));if(J){const f={...Ra,sort:T.filters.sort,displayMode:T.filters.displayMode},Se=te.get("section")||"",Ce=te.get("sub")||te.get("subsection")||"",Ae=L(te.get("concept")||""),ve=te.get("venue")||"",Ue=te.get("venueFamily")||"",Qe=te.get("venueBase")||"",ee=te.get("q")||"",Y=te.get("ymin")||"",je=te.get("ymax")||"",Fe=te.get("tag")||"",We=te.get("code"),Ve=te.get("sort")||"",Oe=te.get("mode")||"";Se&&(f.sectionId=Se),Ce&&(f.subsectionSlug=Ce,!f.sectionId&&l.has(Ce)&&(f.sectionId=l.get(Ce))),Ae&&(f.concept=Ae),Ue?f.venueFamily=Ue:Qe?f.venueBase=Qe:ve&&(i.has(ve)?f.venueFamily=ve:f.venueBase=ve),ee&&(f.query=ee),Y&&(f.yearMin=Y),je&&(f.yearMax=je),Fe&&(f.tag=Fe),(We==="1"||We==="true")&&(f.codeOnly=!0),Ks.has(Ve)&&(f.sort=Ve),Xs.has(Oe)&&(f.displayMode=Oe),T.filters=f}let ge=0;if(b){const f=b.split(",").map(Se=>Se.trim()).filter(Se=>c.has(Se));f.length&&(T.pinnedIds=new Set(f),Oa(ra.pinned,[...T.pinnedIds]),ge=f.length,I||(I="curate"))}return bs.has(I)?T.activeView=I:J&&M&&(T.activeView="papers"),{paperId:Ze&&c.has(Ze)?Ze:null,stackLoaded:ge}}if(typeof window<"u"){const w=V(window.location.hash,{isInit:!0});k=w.paperId,A=w.stackLoaded}function m(){return{activeView:T.activeView,pinnedIds:T.pinnedIds,notes:T.notes,completedLearning:T.completedLearning,filters:T.filters}}function q({paperId:w="",includeStack:M=!1}={}){const xe=new URLSearchParams;if(T.activeView&&T.activeView!=="start"&&xe.set("view",T.activeView),w&&c.has(w)&&xe.set("paper",w),M&&T.pinnedIds.size>0&&xe.set("stack",[...T.pinnedIds].join(",")),T.activeView==="papers"){const I=T.filters;I.query.trim()&&xe.set("q",I.query.trim()),I.sectionId&&xe.set("section",I.sectionId),I.subsectionSlug&&xe.set("sub",I.subsectionSlug),I.concept&&xe.set("concept",I.concept),I.venueFamily&&xe.set("venueFamily",I.venueFamily),I.venueBase&&xe.set("venue",I.venueBase),I.yearMin!==""&&I.yearMin!=null&&xe.set("ymin",String(I.yearMin)),I.yearMax!==""&&I.yearMax!=null&&xe.set("ymax",String(I.yearMax)),I.tag&&xe.set("tag",I.tag),I.codeOnly&&xe.set("code","1")}const te=xe.toString();return te?`#${te}`:""}function N(w={}){var I;if(typeof window>"u"||!((I=window.history)!=null&&I.replaceState))return;const M=q(w),xe=window.location.hash||"";if(M===xe)return;const te=`${window.location.pathname}${window.location.search}`;try{window.history.replaceState(null,"",M?`${te}${M}`:te)}catch{}}function G(w="update"){const M=m();for(const xe of $)try{xe(M,w)}catch(te){console.error("[SparseAtlas Store] subscriber error:",te)}}function R(w){return typeof w!="function"?()=>{}:($.add(w),()=>{$.delete(w)})}function ie(w){if(!bs.has(w))return;const M=T.activeView!==w;T.activeView=w,N(),M&&G("view")}function de(w={},M={}){const te={...M.reset?{...Ra,sort:T.filters.sort,displayMode:T.filters.displayMode}:{...T.filters},...w};if(te.concept&&(te.concept=L(te.concept)),w.sectionId!==void 0&&w.subsectionSlug===void 0&&w.sectionId!==T.filters.sectionId&&te.subsectionSlug&&l.get(te.subsectionSlug)!==te.sectionId&&(te.subsectionSlug=""),w.subsectionSlug){const I=l.get(w.subsectionSlug);I&&(te.sectionId=I)}Ks.has(te.sort)||(te.sort="section"),Xs.has(te.displayMode)||(te.displayMode="table"),te.codeOnly=!!te.codeOnly,te.query=te.query==null?"":String(te.query),T.filters=te,M.openPapers&&(T.activeView="papers"),N(),G(M.openPapers?"view+filters":"filters")}function B(){T.filters={...Ra,sort:T.filters.sort,displayMode:T.filters.displayMode},N(),G("filters")}function j(w){if(!c.has(w))return!1;let M;return T.pinnedIds.has(w)?(T.pinnedIds.delete(w),M=!1):(T.pinnedIds.add(w),M=!0),Oa(ra.pinned,[...T.pinnedIds]),G("pins"),M}function se(w){const M=new Set;if(Array.isArray(w)||w instanceof Set)for(const xe of w)c.has(xe)&&M.add(xe);T.pinnedIds=M,Oa(ra.pinned,[...T.pinnedIds]),G("pins")}function E(w){return T.pinnedIds.has(w)}function be(w,M,{silent:xe=!1}={}){if(!w)return;const te=String(M??"");te.trim()===""?delete T.notes[w]:T.notes[w]=te,Oa(ra.notes,T.notes),xe||G("notes")}function K(w){return T.notes[w]||""}function Pe(w){if(!w)return!1;let M;return T.completedLearning.has(w)?(T.completedLearning.delete(w),M=!1):(T.completedLearning.add(w),M=!0),Oa(ra.learned,[...T.completedLearning]),G("learning"),M}function Te(w){return T.completedLearning.has(w)}function oe(w=null){const M=w?{...Ra,...w}:T.filters,xe=String(M.query||"").trim().toLowerCase().split(/\s+/).filter(Boolean),te=M.yearMin!==""&&M.yearMin!=null&&!Number.isNaN(Number(M.yearMin))?Number(M.yearMin):null,I=M.yearMax!==""&&M.yearMax!=null&&!Number.isNaN(Number(M.yearMax))?Number(M.yearMax):null,Ze=M.concept?L(M.concept):"",b=M.venueBase?M.venueBase.toLowerCase():"",J=[];for(let Me=0;Me<n.length;Me++){const f=n[Me];if(!(M.sectionId&&f.sectionId!==M.sectionId)&&!(M.subsectionSlug&&f.subsectionSlug!==M.subsectionSlug)&&!(Ze&&!(f.concepts||[]).includes(Ze))&&!(M.venueFamily&&f.venueFamily!==M.venueFamily)&&!(b&&(f.venueBase||"").toLowerCase()!==b)&&!(te!==null&&(f.year==null||f.year<te))&&!(I!==null&&(f.year==null||f.year>I))&&!(M.tag&&!(f.tags||[]).includes(M.tag))&&!(M.codeOnly&&!f.hasCode)){if(xe.length>0){const Se=h.get(f.id)||"";let Ce=!0;for(let Ae=0;Ae<xe.length;Ae++)if(!Se.includes(xe[Ae])){Ce=!1;break}if(!Ce)continue}J.push(f)}}const ge=M.sort||"section";return ge==="newest"?J.sort((Me,f)=>(f.year??-1)-(Me.year??-1)||Me.index-f.index):ge==="oldest"?J.sort((Me,f)=>(Me.year??9999)-(f.year??9999)||Me.index-f.index):ge==="title"?J.sort((Me,f)=>(Me.shortName||Me.title||Me.label).localeCompare(f.shortName||f.title||f.label,void 0,{sensitivity:"base"})):J.sort((Me,f)=>Me.index-f.index),J}function Q(w){const M=V(w,{isInit:!1});return G("hash"),M}return{atlas:e,entryById:c,getState:m,subscribe:R,setView:ie,setFilters:de,resetFilters:B,togglePin:j,setPinnedIds:se,isPinned:E,setNote:be,getNote:K,toggleLearningDone:Pe,isLearningDone:Te,getFilteredEntries:oe,entryToBibtex:Ga,entryToMarkdownRow:ns,entriesToCsv:Ls,downloadTextFile:Ea,buildHash:q,syncUrlHash:N,applyExternalHash:Q,getInitialPaperId:()=>k,getInitialSharedStackCount:()=>A}}function ri(){const e=Ot.matchMedia();let n=!1,a=null;e.add({reduceMotion:"(prefers-reduced-motion: reduce)",allowMotion:"(prefers-reduced-motion: no-preference)"},h=>{var l;return n=!!((l=h.conditions)!=null&&l.reduceMotion),()=>{}});function p(h){if(h){if(a&&(a.kill(),a=null),Ot.killTweensOf(h),n){Ot.set(h,{clearProps:"transform,opacity,visibility"});return}a=Ot.fromTo(h,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.22,ease:"power2.out",overwrite:"auto",clearProps:"transform,opacity,visibility",onComplete:()=>{a=null}})}}function c(){a&&(a.kill(),a=null),e.revert()}return{animateViewEnter:p,revert:c}}const ci=new Set(["accelerator-architectures","transformer-llm-hardware","pim-analog-fpga-neuromorphic","gnn-and-graph"]),li=new Set(["why-sparsity-works","llm-sparsity","sparse-attention"]),Qs={"accelerator-architectures":0,"transformer-llm-hardware":0,"pim-analog-fpga-neuromorphic":0,"gnn-and-graph":0,"gpu-kernels-and-systems":1,"modeling-and-compilers":1,"structured-nm-sparsity":1,"why-sparsity-works":2,"llm-sparsity":2,"sparse-attention":2,resources:2},di={"accelerator-architectures":[-3.45,.45,1.55],"transformer-llm-hardware":[-2.25,1.55,2.55],"pim-analog-fpga-neuromorphic":[-3.8,-1.1,-.55],"gnn-and-graph":[-2.35,-1.45,-2.45],"gpu-kernels-and-systems":[-.35,-.25,2.2],"modeling-and-compilers":[-.5,-.65,-.35],"structured-nm-sparsity":[.45,.9,.65],"sparse-attention":[2.75,1.25,1.85],"llm-sparsity":[3.6,.55,-.45],"why-sparsity-works":[2.5,-.95,-2.3],resources:[.55,-2.1,-2.5]},Ct=[-2.45,0,2.45],pi={"accelerator-architectures":[-1.95,Ct[0],1.32],"transformer-llm-hardware":[1.85,Ct[0],1.32],"pim-analog-fpga-neuromorphic":[-1.95,Ct[0],-1.32],"gnn-and-graph":[1.85,Ct[0],-1.32],"gpu-kernels-and-systems":[-2.45,Ct[1],.3],"modeling-and-compilers":[0,Ct[1],-.32],"structured-nm-sparsity":[2.45,Ct[1],.3],"llm-sparsity":[-1.85,Ct[2],1.28],"sparse-attention":[1.9,Ct[2],1.28],"why-sparsity-works":[-1.85,Ct[2],-1.28],resources:[1.9,Ct[2],-1.28]},_t={clusters:{yaw:.34,pitch:.24,radius:14.2},helix:{yaw:.55,pitch:.16,radius:14.6},bridge:{yaw:.48,pitch:.34,radius:14.6}},xt={dark:{bgHex:"#090b0f",bgInt:592655,guidePrimary:3359061,guideSecondary:1976635,guideAccentHW:16096779,guideAccentSys:3718648,guideAccentML:1357990,guideOpacity:.42,tierOpacity:.34,labelText:"#94a3b8",labelBorder:"rgba(148, 163, 184, 0.22)",labelBg:"rgba(16, 20, 27, 0.72)",dimNodeHex:"#252d3a",dimLineHex:"#181e28",lineageBaseAlpha:.26,lineageHoverAlpha:.52,bridgeArcAlpha:.22},light:{bgHex:"#f4f6fa",bgInt:16054010,guidePrimary:9741240,guideSecondary:13358561,guideAccentHW:14251782,guideAccentSys:165063,guideAccentML:889992,guideOpacity:.52,tierOpacity:.42,labelText:"#475569",labelBorder:"rgba(15, 23, 42, 0.14)",labelBg:"rgba(255, 255, 255, 0.84)",dimNodeHex:"#cbd5e1",dimLineHex:"#dce3ec",lineageBaseAlpha:.3,lineageHoverAlpha:.58,bridgeArcAlpha:.26}},ui={all:"All papers",frontier:"2025–27 frontier",code:"With official code",hardware:"Silicon & hardware",ml:"ML & sparse attention"},ys=Math.PI*(3-Math.sqrt(5)),Zs=6.5,Js=22;function Ft(e,n,a){return e<n?n:e>a?a:e}function Qa(e,n,a){return e+(n-e)*a}function Va(e,n=1){let a=Math.imul(e+1,2654435761)^Math.imul(n+7,2246822507);return a=Math.imul(a^a>>>13,3266489909),a=(a^a>>>16)>>>0,a/4294967296}function za(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"):""}function as(e,n){const a=new Jt(e||"#94a3b8");if(n!=="light")return a;const p={h:0,s:0,l:0};if(a.getHSL(p),p.s<.18)a.setHSL(p.h,Math.min(p.s+.06,.25),.38);else{const c=Ft(p.l*.74,.3,.44),h=Ft(p.s*1.1,.55,.92);a.setHSL(p.h,h,c)}return a}function ka(e,n){return"#"+as(e,n).getHexString()}function hi(e,n,a){if(a&&e.sectionId!==a)return!1;switch(n){case"frontier":return!!e.isFrontier;case"code":return!!e.hasCode;case"hardware":return e.venueFamily==="Architecture"||e.venueFamily==="EDA, FPGA & Silicon"||ci.has(e.sectionId);case"ml":return e.venueFamily==="ML & Theory"||li.has(e.sectionId);case"all":default:return!0}}function xs(e,n,a,p=1,c=3){const l=1/(a*1.15),g=a*a;for(let u=0;u<c;u++){const i=new Map;for(let v=0;v<n;v++){const t=Math.floor(e[v*3]*l),D=Math.floor(e[v*3+1]*l),z=Math.floor(e[v*3+2]*l),ae=`${t},${D},${z}`;let X=i.get(ae);X||(X=[],i.set(ae,X)),X.push(v)}for(let v=0;v<n;v++){const t=e[v*3],D=e[v*3+1],z=e[v*3+2],ae=Math.floor(t*l),X=Math.floor(D*l),T=Math.floor(z*l);for(let k=-1;k<=1;k++)for(let A=-1;A<=1;A++)for(let $=-1;$<=1;$++){const L=i.get(`${ae+k},${X+A},${T+$}`);if(L)for(let V=0;V<L.length;V++){const m=L[V];if(m<=v)continue;let q=e[m*3]-t,N=e[m*3+1]-D,G=e[m*3+2]-z,R=q*q+N*N+G*G;if(R<g){if(R<1e-6){const E=Va(v+m,u+3)*Math.PI*2;q=Math.cos(E)*.01,N=(Va(v*3+m,u+9)-.5)*.01*p,G=Math.sin(E)*.01,R=q*q+N*N+G*G}const ie=Math.sqrt(R),de=(a-ie)*.52/ie,B=q*de,j=N*de*p,se=G*de;e[v*3]-=B,e[v*3+1]-=j,e[v*3+2]-=se,e[m*3]+=B,e[m*3+1]+=j,e[m*3+2]+=se}}}}}}function dn(e){return e<=2013?Ft((e-1988)/25*.14,0,.14):e<=2018?.14+(e-2013)/5*.2:e<=2022?.34+(e-2018)/4*.28:e<=2024?.62+(e-2022)/2*.18:.8+Ft((e-2024)/2.6,0,1)*.2}function As(e){return .72+3.25*Math.pow(Ft(e,0,1),.84)}function Is(e){return-3.25+Ft(e,0,1)*6.5}function mi(e,n){const a=e.length,p=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a*3),l=new Map;n.forEach((k,A)=>l.set(k.id,A));const g=new Map,u=new Map;e.forEach((k,A)=>{let $=g.get(k.sectionId);$||($=[],g.set(k.sectionId,$)),$.push(A);const L=k.subsectionSlug||`${k.sectionId}--default`;let V=u.get(L);V||(V=[],u.set(L,V)),V.push(A)}),u.forEach(k=>{k.sort((A,$)=>{const L=e[A].year??2024,V=e[$].year??2024;return L!==V?L-V:(e[A].indexInSub??A)-(e[$].indexInSub??$)})}),n.forEach((k,A)=>{const $=di[k.id]||[Math.cos(A/Math.max(n.length,1)*Math.PI*2)*3.4,(Va(A,11)-.5)*2.2,Math.sin(A/Math.max(n.length,1)*Math.PI*2)*3.4],L=g.get(k.id)||[],V=[],m=new Set;L.forEach(G=>{const R=e[G].subsectionSlug||`${k.id}--default`;m.has(R)||(m.add(R),V.push(R))});const q=Math.max(V.length,1),N=.56+Math.sqrt(L.length/90)*.42;V.forEach((G,R)=>{const ie=q===1?0:1-2*(R+.5)/q,de=Math.sqrt(Math.max(0,1-ie*ie)),B=ys*R+A*1.17,j=$[0]+Math.cos(B)*de*N,se=$[1]+ie*N*.72,E=$[2]+Math.sin(B)*de*N,be=u.get(G)||[],K=be.length;be.forEach((Pe,Te)=>{const oe=K<=1?.2:(Te+.5)/K,Q=.16+Math.pow(oe,.56)*(.28+Math.sqrt(K)*.085),ue=1-2*((Te+.5)/Math.max(K,1)),w=Math.sqrt(Math.max(0,1-ue*ue)),M=Te*ys+R*2.1;p[Pe*3]=j+Math.cos(M)*w*Q,p[Pe*3+1]=se+ue*Q*.85,p[Pe*3+2]=E+Math.sin(M)*w*Q})})}),xs(p,a,.22,1,4);const i=new Map,v=[];e.forEach((k,A)=>{if(k.year){let $=i.get(k.year);$||($=[],i.set(k.year,$)),$.push(A)}else v.push(A)}),[...i.keys()].sort((k,A)=>k-A).forEach(k=>{const A=i.get(k);A.sort((G,R)=>{const ie=l.get(e[G].sectionId)??0,de=l.get(e[R].sectionId)??0;return ie!==de?ie-de:G-R});const $=dn(k),L=A.length,V=As($),m=Is($),q=$*Math.PI*2*3.1,N=L>85?3:L>35?2:1;A.forEach((G,R)=>{const ie=R%N,de=Math.floor(R/N),B=Math.ceil(L/N),j=L<=6?Math.PI*.95:Math.PI*2,se=B<=1?0:de/B,E=q+se*j+ie*.42,be=N===1?0:(ie-(N-1)*.5)*.48,K=Math.max(.45,V+be+(Va(G,21)-.5)*.14),Pe=L>60?.36:L>20?.22:.1,Te=m+(R/Math.max(L-1,1)-.5)*Pe;c[G*3]=Math.cos(E)*K,c[G*3+1]=Te,c[G*3+2]=Math.sin(E)*K})}),v.sort((k,A)=>{const $=l.get(e[k].sectionId)??0,L=l.get(e[A].sectionId)??0;return $!==L?$-L:k-A}),v.forEach((k,A)=>{const $=A/Math.max(v.length,1)*Math.PI*2+.25,L=4.35+A%2*.26,V=1.65+(A%2===0?-.1:.1);c[k*3]=Math.cos($)*L,c[k*3+1]=V,c[k*3+2]=Math.sin($)*L}),xs(c,a,.22,.35,3),n.forEach(k=>{const A=pi[k.id]||[0,0,0],$=Qs[k.id]??1,V=[...g.get(k.id)||[]].sort((G,R)=>{const ie=e[G].subsectionSlug||"",de=e[R].subsectionSlug||"";return ie!==de?ie.localeCompare(de):(e[G].year??2024)-(e[R].year??2024)}),m=V.length,q=$===1?1.05:1.32,N=$===1?1.55:.96;V.forEach((G,R)=>{const ie=Math.sqrt((R+.5)/Math.max(m,1)),de=R*ys,B=.22+ie*(.92+Math.sqrt(m/90)*.28),j=e[G],se=j.isFrontier?.14:j.year?(j.year-2010)/17*.08:.02;h[G*3]=A[0]+Math.cos(de)*B*q,h[G*3+1]=A[1]+Ft(se,-.1,.18),h[G*3+2]=A[2]+Math.sin(de)*B*N})}),xs(h,a,.21,.08,4);const D=[];u.forEach((k,A)=>{for(let $=0;$<k.length-1;$++){const L=k[$],V=k[$+1];D.push({a:L,b:V,subsectionSlug:A,sectionId:e[L].sectionId})}});const z=new Map;e.forEach((k,A)=>{const $=Qs[k.sectionId]??1;(k.concepts||[]).forEach(V=>{let m=z.get(V);m||(m=[[],[],[]],z.set(V,m)),m[$].push(A)})});const ae=[],X=new Set,T=k=>{const A=e[k];return(A.isFrontier?4:0)+(A.hasCode?2:0)+(A.shortName?1:0)};return z.forEach(k=>{k.forEach($=>$.sort((L,V)=>T(V)-T(L))),[[0,1],[1,2]].forEach(([$,L])=>{const V=k[$],m=k[L];if(!V.length||!m.length)return;const q=Math.min(4,V.length,m.length);for(let N=0;N<q&&!(ae.length>=112);N++){const G=V[N],R=m[N],ie=G<R?`${G}-${R}`:`${R}-${G}`;X.has(ie)||(X.add(ie),ae.push({a:G,b:R,stratumFrom:$,stratumTo:L}))}})}),{layouts:{clusters:p,helix:c,bridge:h},lineageEdges:D,bridgeArcs:ae}}function pn(e,n){const a=xt[n]||xt.dark,p=document.createElement("canvas"),c=2,h=22*c,l=18*c,g=10*c,u=p.getContext("2d");u.font=`600 ${h}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;const i=Math.ceil(u.measureText(e).width);p.width=i+l*2,p.height=h+g*2,u.clearRect(0,0,p.width,p.height);const v=8*c;u.beginPath(),typeof u.roundRect=="function"?u.roundRect(2,2,p.width-4,p.height-4,v):u.rect(2,2,p.width-4,p.height-4),u.fillStyle=a.labelBg,u.fill(),u.lineWidth=1.5*c,u.strokeStyle=a.labelBorder,u.stroke(),u.font=`600 ${h}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`,u.fillStyle=a.labelText,u.textAlign="center",u.textBaseline="middle",u.fillText(e,p.width/2,p.height/2+1);const t=new Nn(p);return t.colorSpace=rn,t.minFilter=js,t.magFilter=js,t.needsUpdate=!0,{texture:t,aspect:p.width/p.height}}function Ha(e,n,a,p=.28){const{texture:c,aspect:h}=pn(e,a),l=new Bn({map:c,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0}),g=new Pn(l);return g.position.set(n[0],n[1],n[2]),g.scale.set(p*h,p,1),g.raycast=()=>{},g.userData={labelText:e,worldHeight:p},g}function ws(e,n=128,a=0){const p=[];for(let h=0;h<=n;h++){const l=h/n*Math.PI*2;p.push(Math.cos(l)*e,a,Math.sin(l)*e)}const c=new ea;return c.setAttribute("position",new va(p,3)),c}function fi(e,n,a,p=6,c=4){const h=[];for(let g=0;g<=p;g++){const u=-e+g/p*e*2;h.push(u,a,-n,u,a,n)}for(let g=0;g<=c;g++){const u=-n+g/c*n*2;h.push(-e,a,u,e,a,u)}const l=new ea;return l.setAttribute("position",new va(h,3)),l}function gi(e){const n=xt[e]||xt.dark,a=[],p=[],c=[],h=oe=>(p.push(oe),oe),l=oe=>(c.push(oe),oe),g=new ts,u=l(new da({color:n.guidePrimary,transparent:!0,opacity:n.guideOpacity,depthWrite:!1})),i=l(new da({color:n.guideSecondary,transparent:!0,opacity:n.guideOpacity*.72,depthWrite:!1})),v=new Na(h(ws(5.35,144,0)),u),t=new Na(h(ws(2.7,96,0)),i);v.raycast=()=>{},t.raycast=()=>{},g.add(v,t);const D=[];for(let oe=0;oe<36;oe++){const Q=oe/36*Math.PI*2,ue=oe%3===0?.22:.1;D.push(Math.cos(Q)*5.35,0,Math.sin(Q)*5.35,Math.cos(Q)*(5.35+ue),0,Math.sin(Q)*(5.35+ue))}D.push(0,0,-5.55,0,0,5.55),D.push(-5.55,0,0,5.55,0,0);const z=h(new ea);z.setAttribute("position",new va(D,3));const ae=new Ia(z,i);ae.raycast=()=>{},g.add(ae);const X=[];for(let oe=0;oe<=72;oe++){const Q=oe/72*Math.PI*2;X.push(0,Math.sin(Q)*3.25,Math.cos(Q)*3.25)}const T=h(new ea);T.setAttribute("position",new va(X,3));const k=new Na(T,i);k.raycast=()=>{},g.add(k),[Ha("SILICON & HARDWARE ARC",[-4.95,2.55,1.35],e,.25),Ha("SYSTEMS & COMPILERS",[0,-2.55,2.75],e,.24),Ha("ML, LLM & ATTENTION ARC",[4.95,2.55,1.25],e,.25)].forEach(oe=>{g.add(oe),a.push({sprite:oe,group:"clusters"})});const $=new ts,L=l(new da({color:n.guidePrimary,transparent:!0,opacity:0,depthWrite:!1})),V=l(new da({color:n.guideSecondary,transparent:!0,opacity:0,depthWrite:!1})),m=[0,-3.55,0,0,3.55,0];[{year:1988,label:"1988 · ORIGINS"},{year:2016,label:"2016 · SPARSE ASICS"},{year:2019,label:"2019 · LOTTERY & N:M"},{year:2022,label:"2022 · FLASH & LLM"},{year:2025,label:"2025–27 · FRONTIER CROWN"}].forEach(oe=>{const Q=dn(oe.year),ue=Is(Q),w=As(Q)+.32,M=new Na(h(ws(w,112,ue)),L);M.raycast=()=>{},$.add(M),m.push(-.22,ue,0,.22,ue,0),m.push(0,ue,-.22,0,ue,.22);const xe=Ha(oe.label,[w+.65,ue,0],e,.24);xe.material.opacity=0,$.add(xe),a.push({sprite:xe,group:"helix"})});const N=h(new ea);N.setAttribute("position",new va(m,3));const G=new Ia(N,V);G.raycast=()=>{},$.add(G);const R=[];for(let oe=0;oe<=160;oe++){const Q=oe/160,ue=Q*Math.PI*2*3.1,w=As(Q),M=Is(Q);R.push(Math.cos(ue)*w,M,Math.sin(ue)*w)}const ie=h(new ea);ie.setAttribute("position",new va(R,3));const de=new Na(ie,V);de.raycast=()=>{},$.add(de);const B=new ts,j=[{y:Ct[0],color:n.guideAccentHW,label:"STRATUM 01 · SILICON & ACCELERATORS",role:"hw"},{y:Ct[1],color:n.guideAccentSys,label:"STRATUM 02 · SYSTEMS, COMPILERS & N:M",role:"sys"},{y:Ct[2],color:n.guideAccentML,label:"STRATUM 03 · ML, LLM & SPARSE ATTENTION",role:"ml"}],se=[];j.forEach(oe=>{const Q=l(new da({color:oe.color,transparent:!0,opacity:0,depthWrite:!1}));se.push({mat:Q,role:oe.role});const ue=new Ia(h(fi(4.15,2.75,oe.y-.12,8,5)),Q);ue.raycast=()=>{},B.add(ue);const w=Ha(oe.label,[0,oe.y-.12,3.18],e,.25);w.material.opacity=0,B.add(w),a.push({sprite:w,group:"bridge"})});const E=l(new da({color:n.guideSecondary,transparent:!0,opacity:0,depthWrite:!1})),be=[[-4.15,-2.75],[4.15,-2.75],[4.15,2.75],[-4.15,2.75]],K=[];be.forEach(([oe,Q])=>{K.push(oe,Ct[0]-.12,Q,oe,Ct[2]-.12,Q)});const Pe=h(new ea);Pe.setAttribute("position",new va(K,3));const Te=new Ia(Pe,E);return Te.raycast=()=>{},B.add(Te),{clustersGroup:g,helixGroup:$,bridgeGroup:B,materials:{cPrimaryMat:u,cSecondaryMat:i,hPrimaryMat:L,hSecondaryMat:V,bTierMats:se,bPillarMat:E},labelSprites:a,applyTheme(oe){const Q=xt[oe]||xt.dark;u.color.setHex(Q.guidePrimary),i.color.setHex(Q.guideSecondary),L.color.setHex(Q.guidePrimary),V.color.setHex(Q.guideSecondary),E.color.setHex(Q.guideSecondary),se.forEach(({mat:ue,role:w})=>{w==="hw"?ue.color.setHex(Q.guideAccentHW):w==="sys"?ue.color.setHex(Q.guideAccentSys):ue.color.setHex(Q.guideAccentML)}),a.forEach(({sprite:ue})=>{const w=ue.material.map,{texture:M,aspect:xe}=pn(ue.userData.labelText,oe);ue.material.map=M,ue.material.needsUpdate=!0,ue.scale.set(ue.userData.worldHeight*xe,ue.userData.worldHeight,1),w&&w.dispose()})},setOpacities(oe,Q){const ue=xt[Q]||xt.dark,w=oe.clusters,M=oe.helix,xe=oe.bridge;g.visible=w>.005,$.visible=M>.005,B.visible=xe>.005,u.opacity=ue.guideOpacity*w,i.opacity=ue.guideOpacity*.65*w,L.opacity=ue.guideOpacity*M,V.opacity=ue.guideOpacity*.65*M,E.opacity=ue.guideOpacity*.55*xe,se.forEach(({mat:te})=>{te.opacity=ue.tierOpacity*xe}),a.forEach(({sprite:te,group:I})=>{const Ze=I==="clusters"?w:I==="helix"?M:xe;te.material.opacity=.78*Ze,te.visible=Ze>.02})},dispose(){a.forEach(({sprite:oe})=>{oe.material.map&&oe.material.map.dispose(),oe.material.dispose()}),p.forEach(oe=>oe.dispose()),c.forEach(oe=>oe.dispose())}}}const bi=`
  attribute vec3 aColor;
  attribute vec4 aState; // x: focus, y: radiance, z: phase, w: pinned

  varying vec3 vColor;
  varying vec4 vState;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDepth;

  void main() {
    vColor = aColor;
    vState = aState;

    #ifdef USE_INSTANCING
      mat4 instMat = instanceMatrix;
      vec4 mvPosition = modelViewMatrix * instMat * vec4(position, 1.0);
      vNormalView = normalize(mat3(modelViewMatrix) * mat3(instMat) * normal);
    #else
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vNormalView = normalize(normalMatrix * normal);
    #endif

    vViewPos = -mvPosition.xyz;
    vDepth = -mvPosition.z;
    gl_Position = projectionMatrix * mvPosition;
  }
`,vi=`
  uniform float uTime;
  uniform float uTheme; // 0.0 = dark carbon, 1.0 = light swiss paper
  uniform vec3 uBgColor;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec3 vColor;
  varying vec4 vState;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDepth;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);

    float focus = vState.x;
    float radiance = vState.y;
    float phase = vState.z;
    float pinned = vState.w;

    // Precision two-point studio lighting
    vec3 keyDir = normalize(vec3(0.45, 0.72, 0.54));
    vec3 fillDir = normalize(vec3(-0.62, -0.32, -0.45));
    float diffKey = max(dot(N, keyDir), 0.0);
    float diffFill = max(dot(N, fillDir), 0.0);

    vec3 H = normalize(keyDir + V);
    float spec = pow(max(dot(N, H), 0.0), 34.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.35);

    // Whisper-subtle breathing on frontier / code-backed active nodes
    float shimmer = 1.0 + 0.06 * radiance * sin(uTime * 1.45 + phase);
    float activeMask = smoothstep(0.05, 0.55, focus);

    // ----- Dark Carbon shading: luminous self-lit precision jewel
    vec3 darkDim = vec3(0.032, 0.044, 0.064);
    vec3 darkCore = vColor * (0.58 + 0.52 * diffKey + 0.16 * diffFill) * shimmer;
    vec3 darkRim = mix(vColor, vec3(1.0), 0.45) * fresnel * (0.48 + 0.42 * radiance);
    vec3 darkSpec = vec3(1.0, 0.98, 0.94) * spec * (0.38 + 0.28 * radiance);
    vec3 darkActive = (darkCore + darkRim + darkSpec) * clamp(focus, 0.45, 1.55);
    vec3 darkCol = mix(darkDim * (0.85 + 0.35 * diffKey), darkActive, activeMask);

    // ----- Light Swiss Paper shading: rich satin bead with clean edge contrast
    vec3 lightDim = vec3(0.62, 0.68, 0.76);
    float edgeDarken = 1.0 - 0.26 * fresnel;
    vec3 lightCore = vColor * (0.64 + 0.46 * diffKey + 0.14 * diffFill) * edgeDarken;
    vec3 lightSpec = vec3(1.0) * spec * 0.42;
    vec3 lightActive = (lightCore + lightSpec) * mix(0.95, 1.18, clamp(focus - 0.8, 0.0, 1.0));
    vec3 lightCol = mix(lightDim * (0.88 + 0.18 * diffKey), lightActive, activeMask);

    vec3 col = mix(darkCol, lightCol, uTheme);

    // Pinned paper crisp beacon ring glint
    if (pinned > 0.5 && activeMask > 0.2) {
      vec3 pinGlint = mix(vec3(1.0, 0.94, 0.72), vec3(0.98, 0.68, 0.05), uTheme);
      col += pinGlint * fresnel * 0.65;
    }

    // Hover highlight boost (focus > 1.35)
    float hoverBoost = smoothstep(1.25, 1.7, focus);
    col = mix(col, col * 1.16 + vec3(0.16) * (1.0 - uTheme * 0.7), hoverBoost);

    // Subtle atmospheric depth fog (attenuated for hovered nodes)
    float fogFactor = smoothstep(uFogNear, uFogFar, vDepth) * (1.0 - hoverBoost * 0.75);
    col = mix(col, uBgColor, fogFactor * 0.55);

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;function yi(e,n,{onInspect:a,onFilterSection:p}={}){var Os,zs;const c=Array.isArray(e==null?void 0:e.entries)?e.entries:[],h=Array.isArray(e==null?void 0:e.sections)?e.sections:[],l=c.length,g=document.getElementById("constellationStage"),u=(g==null?void 0:g.querySelector(".constellation-canvas-wrap"))||null,i=document.getElementById("constellationCanvas"),v=document.getElementById("constellationFallback"),t=document.getElementById("constellationTooltip"),D=document.getElementById("constellationHint"),z=document.getElementById("constellationLegend"),ae=document.getElementById("constellationLayouts"),X=document.getElementById("constellationFilters"),T=document.getElementById("constellationResetBtn"),k=document.getElementById("constellationPauseBtn"),A={setTheme(){},setActive(){},setLayout(){},destroy(){}};if(!i||!u||l===0)return A;const{layouts:$,lineageEdges:L,bridgeArcs:V}=mi(c,h);let m=document.documentElement.getAttribute("data-theme")==="light"?"light":"dark",q="clusters",N="all",G=null,R=-1,ie=!0,de=!document.hidden,B=!1,j=!1,se=!1;const E=new Float32Array($.clusters),be=new Float32Array($.clusters),K=new Float32Array($.clusters),Pe=new Float32Array(l),Te=new Float32Array(l),oe=new Float32Array(l),Q=new Float32Array(l),ue=new Float32Array(l),w=new Float32Array(l),M=new Uint8Array(l),xe=new Uint8Array(l),te=new Map(h.map(y=>[y.id,y]));for(let y=0;y<l;y++){const O=c[y];Pe[y]=Va(y,7)*Math.PI*2;let P=.072;O.hasCode&&(P+=.011),O.isFrontier&&(P+=.017),Te[y]=P,oe[y]=P,Q[y]=P,M[y]=1,xe[y]=(Os=n==null?void 0:n.isPinned)!=null&&Os.call(n,O.id)?1:0;const F=O.isFrontier?1.24:O.hasCode?1.12:1;ue[y]=F,w[y]=F}const I={yaw:_t.clusters.yaw,pitch:_t.clusters.pitch,radius:_t.clusters.radius,targetYaw:_t.clusters.yaw,targetPitch:_t.clusters.pitch,targetRadius:_t.clusters.radius,velYaw:0,velPitch:0},Ze={x:0,y:0},b=Ot.quickTo(Ze,"x",{duration:.55,ease:"power3.out"}),J=Ot.quickTo(Ze,"y",{duration:.55,ease:"power3.out"}),ge={t:1},Me={clusters:1,helix:0,bridge:0},f={lineageFade:1,bridgeArcFade:0};let Se=null,Ce=null,Ae=null,ve=null,Ue=!0,Qe=!0,ee=!0,Y=!0;const je=((zs=D==null?void 0:D.textContent)==null?void 0:zs.trim())||`Hover any of ${l} nodes · Click to inspect · Drag to orbit · Scroll to zoom`;function Fe(){k&&(k.setAttribute("aria-pressed",j?"true":"false"),k.classList.toggle("is-active",j),k.textContent=j?"Resume":"Pause")}function We(){if(!D)return;const y=D.querySelector("span")||D;if(N==="all"&&!G){y.textContent=je;return}let O=0;for(let F=0;F<l;F++)O+=M[F];const P=[];if(G){const F=te.get(G);P.push(F?F.shortTitle:G)}N!=="all"&&P.push(ui[N]||N),y.textContent=`Highlighting ${O} / ${l} papers (${P.join(" · ")}) · Click any node to inspect`}function Ve(){var P;const y=R>=0?c[R]:null,O=y?y.subsectionSlug:null;for(let F=0;F<l;F++){const we=c[F],ze=hi(we,N,G);M[F]=ze?1:0;const Xe=(P=n==null?void 0:n.isPinned)!=null&&P.call(n,we.id)?1:0;xe[F]=Xe;const Ye=Te[F]+(Xe?.015:0);F===R?(Q[F]=Ye*1.82,w[F]=1.68):O&&we.subsectionSlug===O&&ze?(Q[F]=Ye*1.18,w[F]=1.38):ze?(Q[F]=Ye,w[F]=we.isFrontier?1.24:we.hasCode?1.12:1):(Q[F]=Ye*.44,w[F]=.06)}Ue=!0,Y=!0,We()}function Oe(y,O,P){var sa,Ut,St;if(!t||!u)return;if(y<0||y>=l){pe();return}const F=c[y],we=ka(F.sectionColor,m),ze=!!((sa=n==null?void 0:n.isPinned)!=null&&sa.call(n,F.id)),Xe=F.venue?za(F.venue):"",Ye=F.year?String(F.year):"",et=Ye&&(((Ut=F.venue)==null?void 0:Ut.includes(Ye))||((St=F.venue)==null?void 0:St.includes(`'${Ye.slice(-2)}`)));t.innerHTML=`
      <div class="nt-meta mono">
        <span class="nt-dot" style="background-color:${we}"></span>
        <span class="nt-section">${za(F.sectionShort||F.sectionTitle||"")}</span>
        ${Xe?`<span class="nt-sep">·</span><span class="nt-venue">${Xe}</span>`:""}
        ${Ye&&!et?`<span class="nt-sep">·</span><span class="nt-year">${Ye}</span>`:Ye?`<span class="nt-year">(${Ye})</span>`:""}
      </div>
      <div class="nt-title">
        ${F.shortName?`<strong class="nt-short">${za(F.shortName)}:</strong> `:""}${za(F.title||F.label||"")}
      </div>
      ${F.contribution?`<p class="nt-contrib">${za(F.contribution)}</p>`:""}
      <div class="nt-footer mono">
        <span class="nt-action">Click to inspect</span>
        ${F.hasCode?'<span class="nt-badge nt-badge-code">code available</span>':""}
        ${F.isFrontier?'<span class="nt-badge nt-badge-frontier">2025–27</span>':""}
        ${ze?'<span class="nt-badge nt-badge-pinned">★ pinned</span>':""}
      </div>
    `,t.hidden=!1;const mt=u.getBoundingClientRect(),at=t.offsetWidth||290,kt=t.offsetHeight||110,Yt=O-mt.left,aa=P-mt.top,Pt=12,Ht=16;let Rt=Yt+Ht;Rt+at>mt.width-Pt&&(Rt=Yt-at-Ht),Rt=Ft(Rt,Pt,Math.max(Pt,mt.width-at-Pt));let jt=aa-kt*.35;jt+kt>mt.height-Pt&&(jt=aa-kt-Ht),jt=Ft(jt,Pt,Math.max(Pt,mt.height-kt-Pt)),t.style.transform=`translate3d(${Math.round(Rt)}px, ${Math.round(jt)}px, 0)`}function pe(){t&&(t.hidden=!0)}function o(){if(!z)return;const y=document.createDocumentFragment();h.forEach(O=>{const P=document.createElement("div");P.className="legend-item",P.dataset.sectionId=O.id;const F=document.createElement("button");F.type="button",F.className="legend-pill",F.dataset.sectionId=O.id,F.setAttribute("aria-pressed","false"),F.title=`${O.title} — click to isolate in 3D, double-click to browse in Papers`;const we=document.createElement("span");we.className="legend-dot";const ze=ka(O.color,m);we.style.backgroundColor=ze,we.style.setProperty("--dot-color",ze);const Xe=document.createElement("span");Xe.className="legend-label",Xe.textContent=O.shortTitle||O.title;const Ye=document.createElement("span");Ye.className="legend-count mono",Ye.textContent=String(O.count??0),F.append(we,Xe,Ye);const et=document.createElement("button");et.type="button",et.className="legend-open-btn",et.dataset.openSection=O.id,et.setAttribute("aria-label",`Open ${O.shortTitle||O.title} in Papers`),et.title=`Open ${O.shortTitle||O.title} in Papers`,et.textContent="↗",P.append(F,et),y.appendChild(P)}),z.innerHTML="",z.appendChild(y)}function S(){z&&z.querySelectorAll(".legend-item").forEach(y=>{const O=te.get(y.dataset.sectionId),P=y.querySelector(".legend-dot");if(O&&P){const F=ka(O.color,m);P.style.backgroundColor=F,P.style.setProperty("--dot-color",F)}})}function d(){z&&z.querySelectorAll(".legend-item").forEach(y=>{const O=y.dataset.sectionId,P=G===O,F=!!(G&&!P);y.classList.toggle("is-active",P),y.classList.toggle("is-dimmed",F);const we=y.querySelector(".legend-pill");we&&(we.classList.toggle("is-active",P),we.setAttribute("aria-pressed",P?"true":"false"))})}o();function s(y){for(let O=0;O<l;O++){const P=Pe[O]/(Math.PI*2)*.2,F=Ft((y-P)/(1-.2),0,1),we=F*F*(3-2*F),ze=O*3;K[ze]=Qa(E[ze],be[ze],we),K[ze+1]=Qa(E[ze+1],be[ze+1],we),K[ze+2]=Qa(E[ze+2],be[ze+2],we)}Ue=!0,ee=!0}let r=()=>{};function x(y){if(!$[y])return;const O=y!==q;if(q=y,ae&&ae.querySelectorAll("[data-layout]").forEach(ze=>{const Xe=ze.dataset.layout===y;ze.classList.toggle("is-active",Xe),ze.setAttribute("aria-selected",Xe?"true":"false")}),!O&&ge.t===1)return;E.set(K),be.set($[y]),Se&&Se.kill(),Ce&&Ce.kill(),ve&&ve.kill();const P={clusters:y==="clusters"?1:0,helix:y==="helix"?1:0,bridge:y==="bridge"?1:0},F=_t[y]||_t.clusters;if(B){ge.t=1,K.set(be),Object.assign(Me,P),f.lineageFade=1,f.bridgeArcFade=y==="bridge"?1:0,I.pitch=I.targetPitch=F.pitch,I.radius=I.targetRadius=F.radius,Ue=!0,ee=!0,r();return}ge.t=0,Se=Ot.to(ge,{t:1,duration:1.08,ease:"power3.inOut",overwrite:!0,onUpdate:()=>s(ge.t),onComplete:()=>{K.set(be),Ue=!0,ee=!0}}),Ce=Ot.to(Me,{...P,duration:.72,ease:"power2.inOut",overwrite:!0,onUpdate:()=>r()});const we=Ot.timeline({overwrite:!0});we.to(f,{lineageFade:.16,duration:.28,ease:"power2.in"},0),we.to(f,{lineageFade:1,duration:.52,ease:"power2.out"},.56),we.to(f,{bridgeArcFade:y==="bridge"?1:0,duration:.65,ease:"power2.inOut"},y==="bridge"?.42:0),ve=we,Ot.to(I,{targetPitch:F.pitch,targetRadius:F.radius,duration:.95,ease:"power3.out",overwrite:"auto"})}function _(){const y=_t[q]||_t.clusters;if(I.velYaw=0,I.velPitch=0,Ae&&Ae.kill(),B){I.yaw=I.targetYaw=y.yaw,I.pitch=I.targetPitch=y.pitch,I.radius=I.targetRadius=y.radius;return}Ae=Ot.to(I,{targetYaw:y.yaw,targetPitch:y.pitch,targetRadius:y.radius,duration:.85,ease:"power3.out",overwrite:!0})}const C=[],ce=(y,O,P,F)=>{y&&(y.addEventListener(O,P,F),C.push(()=>y.removeEventListener(O,P,F)))};ce(ae,"click",y=>{const O=y.target.closest("[data-layout]");O&&x(O.dataset.layout)}),ce(X,"click",y=>{const O=y.target.closest("[data-cfilter]");if(!O)return;const P=O.dataset.cfilter||"all";N=P,X.querySelectorAll("[data-cfilter]").forEach(F=>{F.classList.toggle("is-active",F.dataset.cfilter===P)}),Ve()}),ce(z,"click",y=>{const O=y.target.closest("[data-open-section]");if(O){y.stopPropagation(),p==null||p(O.dataset.openSection);return}const P=y.target.closest(".legend-pill");if(!P)return;const F=P.dataset.sectionId;G=G===F?null:F,d(),Ve()}),ce(z,"dblclick",y=>{const O=y.target.closest(".legend-pill");O&&(y.preventDefault(),p==null||p(O.dataset.sectionId))}),ce(T,"click",()=>_()),ce(k,"click",()=>{j=!j,Fe()});const ye=Ot.matchMedia();ye.add("(prefers-reduced-motion: reduce)",()=>(B=!0,j=!0,Fe(),Ze.x=0,Ze.y=0,()=>{B=!1}));const Le=typeof(n==null?void 0:n.subscribe)=="function"?n.subscribe(()=>{Ve()}):null;let ke=null,Z=!1;try{ke=new $n({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});const y=ke.getContext();if(!y||y.isContextLost())throw new Error("WebGL context unavailable");Z=!0}catch{if(ke){try{ke.dispose()}catch{}ke=null}Z=!1}if(!Z){let Yt=function(){if(!u)return;const qe=u.getBoundingClientRect();if(qe.width<2||qe.height<2)return;et=qe.width,mt=qe.height;const pt=Math.min(window.devicePixelRatio||1,2);y.width=Math.round(et*pt),y.height=Math.round(mt*pt),y.style.width=`${et}px`,y.style.height=`${mt}px`,P.setTransform(pt,0,0,pt,0,0)},aa=function(qe,pt,Wt,na,xa,ia,ma,wa,Sa,Vt){const $a=qe*na-Wt*xa,lt=qe*xa+Wt*na,st=pt*ia-lt*ma,Qt=pt*ma+lt*ia,fa=I.radius-Qt,Ma=wa/Math.max(1.5,fa);return[Sa+$a*Ma,Vt-st*Ma,Qt,Ma]},Pt=function(qe,pt){const Wt=y.getBoundingClientRect(),na=qe-Wt.left,xa=pt-Wt.top;let ia=-1,ma=18,wa=-1,Sa=16;for(let Vt=0;Vt<l;Vt++){const $a=F[Vt]-na,lt=we[Vt]-xa,st=Math.hypot($a,lt),Qt=Math.max(8,Xe[Vt]+5);st<=Qt&&(M[Vt]&&st<ma?(ma=st,ia=Vt):st<Sa&&(Sa=st,wa=Vt))}return ia>=0?ia:wa},Gt=function(qe){if(se||!ie||!de){at=0;return}at=requestAnimationFrame(Gt);const pt=Math.min((qe-kt)*.001,.05);kt=qe,!j&&!B&&!Rt&&R<0&&(I.targetYaw+=pt*.095),I.yaw+=(I.targetYaw-I.yaw)*.12,I.pitch+=(I.targetPitch-I.pitch)*.12,I.radius+=(I.targetRadius-I.radius)*.12;const Wt=xt[m]||xt.dark;P.fillStyle=Wt.bgHex,P.fillRect(0,0,et,mt);const na=Math.cos(I.yaw),xa=Math.sin(I.yaw),ia=Math.cos(I.pitch),ma=Math.sin(I.pitch),wa=Math.min(et,mt)*1.15,Sa=et*.5,Vt=mt*.5;for(let lt=0;lt<l;lt++){oe[lt]+=(Q[lt]-oe[lt])*.2;const st=aa(K[lt*3],K[lt*3+1],K[lt*3+2],na,xa,ia,ma,wa,Sa,Vt);F[lt]=st[0],we[lt]=st[1],ze[lt]=st[2],Xe[lt]=Math.max(1.8,oe[lt]*st[3]*1.15)}const $a=R>=0?c[R].subsectionSlug:null;P.lineWidth=1;for(let lt=0;lt<L.length;lt++){const st=L[lt],Qt=M[st.a]&&M[st.b],fa=$a&&st.subsectionSlug===$a,Ma=(fa?.55:Qt?.16:.04)*f.lineageFade;Ma<.02||(P.strokeStyle=fa?ka(c[st.a].sectionColor,m):Wt.dimLineHex,P.globalAlpha=Ma,P.beginPath(),P.moveTo(F[st.a],we[st.a]),P.lineTo(F[st.b],we[st.b]),P.stroke())}P.globalAlpha=1,Ye.sort((lt,st)=>ze[lt]-ze[st]);for(let lt=0;lt<l;lt++){const st=Ye[lt],Qt=M[st]===1,fa=Xe[st];P.beginPath(),P.arc(F[st],we[st],fa,0,Math.PI*2),P.fillStyle=Qt?ka(c[st].sectionColor,m):Wt.dimNodeHex,P.globalAlpha=Qt?.94:.32,P.fill(),st===R&&(P.globalAlpha=1,P.lineWidth=1.6,P.strokeStyle=ka(c[st].sectionColor,m),P.beginPath(),P.arc(F[st],we[st],fa+4.5,0,Math.PI*2),P.stroke())}P.globalAlpha=1},ms=function(){!at&&!se&&ie&&de&&(kt=performance.now(),at=requestAnimationFrame(Gt))};i.hidden=!0,v&&(v.hidden=!1,v.innerHTML="");const y=document.createElement("canvas");y.className="constellation-fallback-canvas",y.setAttribute("aria-label",`Interactive 2D constellation of all ${l} sparse acceleration papers`);const O=document.createElement("div");O.className="constellation-fallback-badge mono",O.textContent="2D Canvas Fallback · Interactive",v&&v.append(y,O);const P=y.getContext("2d"),F=new Float32Array(l),we=new Float32Array(l),ze=new Float32Array(l),Xe=new Float32Array(l),Ye=new Int32Array(l);for(let qe=0;qe<l;qe++)Ye[qe]=qe;let et=640,mt=440,at=0,kt=performance.now(),Ht=!1,Rt=!1,jt=0,sa=0,Ut=0,St=0,Et=0;ce(y,"pointerdown",qe=>{var pt;qe.button===0&&(Ht=!0,Rt=!1,jt=Ut=qe.clientX,sa=St=qe.clientY,Et=0,(pt=y.setPointerCapture)==null||pt.call(y,qe.pointerId))}),ce(y,"pointermove",qe=>{if(Ht){const Wt=qe.clientX-Ut,na=qe.clientY-St;Ut=qe.clientX,St=qe.clientY,Et=Math.hypot(qe.clientX-jt,qe.clientY-sa),Et>=5&&(Rt=!0,pe(),u.classList.add("is-dragging"),y.style.cursor="grabbing"),I.targetYaw-=Wt*.0065,I.targetPitch=Ft(I.targetPitch+na*.0065,-1.25,1.25);return}const pt=Pt(qe.clientX,qe.clientY);pt!==R&&(R=pt,Ve()),pt>=0?(y.style.cursor="pointer",Oe(pt,qe.clientX,qe.clientY)):(y.style.cursor="grab",pe())}),ce(y,"pointerup",qe=>{if(Ht){if(Ht=!1,u.classList.remove("is-dragging"),Et<5){const pt=Pt(qe.clientX,qe.clientY);pt>=0&&(a==null||a(c[pt]))}Rt=!1,y.style.cursor=R>=0?"pointer":"grab"}}),ce(y,"pointerleave",()=>{Ht||(R=-1,Ve(),pe(),y.style.cursor="grab")}),ce(y,"wheel",qe=>{qe.preventDefault(),I.targetRadius=Ft(I.targetRadius+qe.deltaY*.008,Zs,Js)},{passive:!1});const Dt=new ResizeObserver(()=>Yt());return Dt.observe(u),Yt(),ce(document,"visibilitychange",()=>{de=!document.hidden,de?ms():at&&(cancelAnimationFrame(at),at=0)}),ms(),{setTheme(qe){m=qe==="light"?"light":"dark",S()},setActive(qe){ie=!!qe,ie?(Yt(),ms()):(pe(),at&&(cancelAnimationFrame(at),at=0))},setLayout(qe){x(qe)},destroy(){se=!0,at&&cancelAnimationFrame(at),Dt.disconnect(),Se&&Se.kill(),Ce&&Ce.kill(),Ae&&Ae.kill(),ve&&ve.kill(),ye.revert(),Le==null||Le(),C.forEach(qe=>qe()),pe()}}}const he=xt[m]||xt.dark;ke.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ke.outputColorSpace=rn,ke.setClearColor(he.bgInt,1);const He=new Mn,Be=new Jt(he.bgInt);He.background=Be;const Je=new kn(42,1.35,.1,80),Ie=new Cn(1,2),Ke=new Float32Array(l*3),_e=new Float32Array(l*4),Ge=new Hs(Ke,3),dt=new Hs(_e,4);dt.setUsage(_a),Ie.setAttribute("aColor",Ge),Ie.setAttribute("aState",dt);const re={value:m==="light"?1:0},Ee=new An({vertexShader:bi,fragmentShader:vi,uniforms:{uTime:{value:0},uTheme:{value:re.value},uBgColor:{value:Be.clone()},uFogNear:{value:12.5},uFogFar:{value:30}},transparent:!1,depthWrite:!0,depthTest:!0}),De=new In(Ie,Ee,l);De.instanceMatrix.setUsage(_a),De.boundingSphere=new Ln(new En(0,0,0),10.5),De.frustumCulled=!1,He.add(De);const tt=new ts,gt=new Ds(1.55,1.82,40),ut=new Ds(2.15,2.26,40),wt=new Gs({color:16096779,side:Vs,transparent:!0,opacity:.9,depthWrite:!1}),$t=new Gs({color:16096779,side:Vs,transparent:!0,opacity:.36,depthWrite:!1}),Mt=new qs(gt,wt),At=new qs(ut,$t);Mt.raycast=()=>{},At.raycast=()=>{},tt.add(Mt,At),tt.visible=!1,He.add(tt);const U=L.length,ne=new Float32Array(U*6),ot=new Float32Array(U*6),ht=new ea,Bt=new Ka(ne,3),bt=new Ka(ot,3);Bt.setUsage(_a),bt.setUsage(_a),ht.setAttribute("position",Bt),ht.setAttribute("color",bt);const It=new da({vertexColors:!0,transparent:!0,opacity:he.lineageBaseAlpha,depthWrite:!1}),zt=new Ia(ht,It);zt.frustumCulled=!1,zt.raycast=()=>{},He.add(zt);const W=6,fe=V.length*W*2,H=new Float32Array(fe*3),le=new Float32Array(fe*3),me=new ea,ct=new Ka(H,3),rt=new Ka(le,3);me.setAttribute("position",ct),me.setAttribute("color",rt);const vt=new da({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),ft=new Ia(me,vt);ft.frustumCulled=!1,ft.visible=!1,ft.raycast=()=>{},He.add(ft);function Lt(){const y=$.bridge;let O=0;for(let P=0;P<V.length;P++){const{a:F,b:we}=V[P],ze=y[F*3],Xe=y[F*3+1],Ye=y[F*3+2],et=y[we*3],mt=y[we*3+1],at=y[we*3+2],kt=(ze+et)*.5,Yt=(Xe+mt)*.5,aa=(Ye+at)*.5,Pt=Math.hypot(kt,aa)||1,Ht=.28,Rt=kt+kt/Pt*Ht,jt=Yt,sa=aa+aa/Pt*Ht;for(let Ut=0;Ut<W;Ut++){const St=Ut/W,Et=(Ut+1)/W,Dt=1-St,Gt=1-Et;H[O++]=Dt*Dt*ze+2*Dt*St*Rt+St*St*et,H[O++]=Dt*Dt*Xe+2*Dt*St*jt+St*St*mt,H[O++]=Dt*Dt*Ye+2*Dt*St*sa+St*St*at,H[O++]=Gt*Gt*ze+2*Gt*Et*Rt+Et*Et*et,H[O++]=Gt*Gt*Xe+2*Gt*Et*jt+Et*Et*mt,H[O++]=Gt*Gt*Ye+2*Gt*Et*sa+Et*Et*at}}ct.needsUpdate=!0}function yt(){const y=xt[m]||xt.dark,O=new Jt(y.dimLineHex),P=new Jt,F=new Jt,we=new Jt;let ze=0;for(let Xe=0;Xe<V.length;Xe++){const{a:Ye,b:et}=V[Xe];M[Ye]&&M[et]?(P.copy(as(c[Ye].sectionColor,m)),F.copy(as(c[et].sectionColor,m))):(P.copy(O),F.copy(O));for(let at=0;at<W;at++){const kt=at/W,Yt=(at+1)/W;we.copy(P).lerp(F,kt),le[ze++]=we.r,le[ze++]=we.g,le[ze++]=we.b,we.copy(P).lerp(F,Yt),le[ze++]=we.r,le[ze++]=we.g,le[ze++]=we.b}}rt.needsUpdate=!0}Lt();const Nt=gi(m);He.add(Nt.clustersGroup,Nt.helixGroup,Nt.bridgeGroup),Nt.setOpacities(Me,m),r=()=>{Nt.setOpacities(Me,m)};const Kt=new Tn,ua=new Array(l);function Ta(){for(let y=0;y<l;y++){const O=as(c[y].sectionColor,m);ua[y]=O,Ke[y*3]=O.r,Ke[y*3+1]=O.g,Ke[y*3+2]=O.b}Ge.needsUpdate=!0,Qe=!1,Y=!0,yt()}function Fa(){let y=0;for(let O=0;O<U;O++){const{a:P,b:F}=L[O];ne[y++]=K[P*3],ne[y++]=K[P*3+1],ne[y++]=K[P*3+2],ne[y++]=K[F*3],ne[y++]=K[F*3+1],ne[y++]=K[F*3+2]}Bt.needsUpdate=!0,ee=!1}function Ba(){const y=xt[m]||xt.dark,O=new Jt(y.dimLineHex),P=R>=0?c[R].subsectionSlug:null,F=new Jt;let we=0;for(let ze=0;ze<U;ze++){const Xe=L[ze],Ye=M[Xe.a]&&M[Xe.b];!!(P&&Xe.subsectionSlug===P)?F.copy(ua[Xe.a]):Ye&&!P?F.copy(ua[Xe.a]).lerp(O,.35):Ye&&P?F.copy(ua[Xe.a]).lerp(O,.78):F.copy(O),ot[we++]=F.r,ot[we++]=F.g,ot[we++]=F.b,ot[we++]=F.r,ot[we++]=F.g,ot[we++]=F.b}bt.needsUpdate=!0,Y=!1,yt()}function Es(y){let O=!1;for(let P=0;P<l;P++){const F=Q[P]-oe[P],we=w[P]-ue[P];Math.abs(F)>4e-4?(oe[P]+=F*y,O=!0):oe[P]=Q[P],Math.abs(we)>.002?(ue[P]+=we*y,O=!0):ue[P]=w[P];const ze=P*3,Xe=oe[P];Kt.position.set(K[ze],K[ze+1],K[ze+2]),Kt.scale.set(Xe,Xe,Xe),Kt.updateMatrix(),De.setMatrixAt(P,Kt.matrix);const Ye=c[P],et=P*4;_e[et]=ue[P],_e[et+1]=Ye.isFrontier?1:Ye.hasCode?.78:.42,_e[et+2]=Pe[P],_e[et+3]=xe[P]}De.instanceMatrix.needsUpdate=!0,dt.needsUpdate=!0,Ue=O||ge.t<1}Ta(),Es(1),Fa(),Ba();const Ts=new Fn,is=new Rn(-10,-10);let os=0,rs=0,qa=!1,cs=!1,Xt=!1,ta=!1,Fs=0,Bs=0,ls=0,ds=0,ja=0;function Ps(y,O){const P=i.getBoundingClientRect();if(P.width<2||P.height<2)return-1;is.x=(y-P.left)/P.width*2-1,is.y=-((O-P.top)/P.height)*2+1,Ts.setFromCamera(is,Je);const F=Ts.intersectObject(De,!1);if(!F.length)return-1;for(let we=0;we<F.length;we++){const ze=F[we].instanceId;if(ze!==void 0&&M[ze]===1)return ze}return F[0].instanceId??-1}function ps(y,O,P){if(y!==R&&(R=y,Ve(),R>=0)){const F=ua[R];wt.color.copy(F),$t.color.copy(F)}R>=0?(i.style.cursor="pointer",Oe(R,O,P)):(i.style.cursor=ta?"grabbing":"grab",pe())}i.style.cursor="grab",ce(i,"pointerdown",y=>{var O;y.button===0&&(Xt=!0,ta=!1,Fs=ls=y.clientX,Bs=ds=y.clientY,ja=0,I.velYaw=0,I.velPitch=0,(O=i.setPointerCapture)==null||O.call(i,y.pointerId))}),ce(i,"pointermove",y=>{if(cs=!0,os=y.clientX,rs=y.clientY,Xt){const O=y.clientX-ls,P=y.clientY-ds;ls=y.clientX,ds=y.clientY,ja=Math.hypot(y.clientX-Fs,y.clientY-Bs),ja>=5&&!ta&&(ta=!0,u.classList.add("is-dragging"),i.style.cursor="grabbing",R>=0?ps(-1,0,0):pe());const F=-O*.0062,we=P*.0062;I.targetYaw+=F,I.targetPitch=Ft(I.targetPitch+we,-1.28,1.28),I.velYaw=F*.65,I.velPitch=we*.65;return}if(!B){const O=i.getBoundingClientRect();if(O.width>0&&O.height>0){const P=((y.clientX-O.left)/O.width-.5)*2,F=((y.clientY-O.top)/O.height-.5)*2;b(P*.24),J(-F*.16)}}qa=!0}),ce(i,"pointerup",y=>{var O;if(Xt){Xt=!1,u.classList.remove("is-dragging");try{(O=i.releasePointerCapture)==null||O.call(i,y.pointerId)}catch{}if(ja<5){const P=Ps(y.clientX,y.clientY);P>=0&&(a==null||a(c[P]))}ta=!1,i.style.cursor=R>=0?"pointer":"grab"}}),ce(i,"pointercancel",()=>{Xt=!1,ta=!1,u.classList.remove("is-dragging"),i.style.cursor="grab"}),ce(i,"pointerleave",()=>{cs=!1,qa=!1,b(0),J(0),Xt||ps(-1,0,0)}),ce(i,"wheel",y=>{y.preventDefault();const O=y.deltaMode===1?y.deltaY*18:y.deltaY;I.targetRadius=Ft(I.targetRadius+O*.0085,Zs,Js)},{passive:!1});function Ua(){if(!u||!ke)return;const y=u.getBoundingClientRect();if(y.width<2||y.height<2)return;const O=Math.min(window.devicePixelRatio||1,2);ke.setPixelRatio(O),ke.setSize(y.width,y.height,!1),Je.aspect=y.width/y.height,Je.updateProjectionMatrix()}const Ns=new ResizeObserver(()=>{ie&&!se&&Ua()});Ns.observe(u),Ua();let ha=0,us=performance.now(),hs=0;function Rs(y){if(se||!ie||!de){ha=0;return}ha=requestAnimationFrame(Rs);const O=Math.min((y-us)*.001,.05);us=y,!j&&!B&&(hs+=O,Ee.uniforms.uTime.value=hs),!j&&!B&&!ta&&!Xt&&R<0&&(I.targetYaw+=O*.095),Xt||(Math.abs(I.velYaw)>5e-5||Math.abs(I.velPitch)>5e-5)&&(I.targetYaw+=I.velYaw,I.targetPitch=Ft(I.targetPitch+I.velPitch,-1.28,1.28),I.velYaw*=.91,I.velPitch*=.91);const P=B?1:1-Math.exp(-8.5*O);I.yaw+=(I.targetYaw-I.yaw)*P,I.pitch+=(I.targetPitch-I.pitch)*P,I.radius+=(I.targetRadius-I.radius)*P;const F=Math.cos(I.pitch),we=Math.sin(I.yaw)*F*I.radius+Ze.x,ze=Math.sin(I.pitch)*I.radius+Ze.y,Xe=Math.cos(I.yaw)*F*I.radius;if(Je.position.set(we,ze,Xe),Je.lookAt(0,0,0),qa&&cs&&!ta&&!Xt){qa=!1;const at=Ps(os,rs);ps(at,os,rs)}if(Qe&&Ta(),Ue){const at=B?1:1-Math.exp(-12*O);Es(at)}ee&&Fa(),Y&&Ba();const Ye=xt[m]||xt.dark,et=R>=0?Ye.lineageHoverAlpha:Ye.lineageBaseAlpha;It.opacity=et*f.lineageFade;const mt=Ye.bridgeArcAlpha*f.bridgeArcFade;if(ft.visible=mt>.006,vt.opacity=mt,R>=0){const at=R*3,kt=oe[R];tt.visible=!0,tt.position.set(K[at],K[at+1],K[at+2]),tt.scale.setScalar(kt),tt.quaternion.copy(Je.quaternion),At.rotation.z=hs*.65}else tt.visible=!1;ke.render(He,Je)}function Wa(){!ha&&!se&&ie&&de&&(us=performance.now(),ha=requestAnimationFrame(Rs))}function Ya(){ha&&(cancelAnimationFrame(ha),ha=0)}ce(document,"visibilitychange",()=>{de=!document.hidden,de?Wa():Ya()}),ce(i,"webglcontextlost",y=>{y.preventDefault(),Ya()}),ce(i,"webglcontextrestored",()=>{Qe=!0,Ue=!0,ee=!0,Y=!0,Wa()}),Wa();let Pa=null;function xn(y){const O=y==="light"?"light":"dark";m=O;const P=xt[O],F=new Jt(P.bgInt);S(),Nt.applyTheme(O),Nt.setOpacities(Me,O),Qe=!0,Y=!0,Pa&&Pa.kill();const we=O==="light"?1:0;if(B){re.value=we,Ee.uniforms.uTheme.value=we,Be.copy(F),Ee.uniforms.uBgColor.value.copy(F),ke.setClearColor(Be,1);return}const ze=Be.clone(),Xe=Ee.uniforms.uTheme.value,Ye={t:0};Pa=Ot.to(Ye,{t:1,duration:.35,ease:"power2.out",overwrite:!0,onUpdate:()=>{const et=Qa(Xe,we,Ye.t);re.value=et,Ee.uniforms.uTheme.value=et,Be.copy(ze).lerp(F,Ye.t),Ee.uniforms.uBgColor.value.copy(Be),ke.setClearColor(Be,1)},onComplete:()=>{re.value=we,Ee.uniforms.uTheme.value=we}})}function wn(y){ie=!!y,ie?(Ua(),requestAnimationFrame(()=>{!se&&ie&&Ua()}),Wa()):(Ya(),pe(),R>=0&&(R=-1,Ve()))}function Sn(){se=!0,Ya(),Ns.disconnect(),Se&&Se.kill(),Ce&&Ce.kill(),Ae&&Ae.kill(),ve&&ve.kill(),Pa&&Pa.kill(),ye.revert(),Le==null||Le(),C.forEach(y=>y()),pe(),Ie.dispose(),Ee.dispose(),gt.dispose(),ut.dispose(),wt.dispose(),$t.dispose(),ht.dispose(),It.dispose(),me.dispose(),vt.dispose(),Nt.dispose(),ke.dispose()}return{setTheme:xn,setActive:wn,setLayout:x,destroy:Sn}}const Ss=[{id:"network",label:"Concept Network",title:"Concept Co-Occurrence Force Graph",subtitle:"20 technical concepts sized by paper volume and colored by 2025–27 frontier intensity. Drag nodes, scroll to zoom, click a concept to filter.",icon:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="4" cy="4.5" r="2.2"/><circle cx="12" cy="4" r="2"/><circle cx="8.5" cy="12" r="2.3"/><path d="M5.8 5.8l1.6 4.1M10.8 5.6l-1.3 4.3M6.2 4.3l3.8-.2"/></svg>'},{id:"stream",label:"40-Year Streamgraph",title:"40-Year Evolution & Brushable Timeline (1988–2027)",subtitle:"11 research domains stacked over four decades. Drag the timeline brush below to slice any year range, or click a colored domain stream.",icon:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 12.5C4.5 11.5 6 7 9 6.5S12.5 3.5 14.5 3v9.5h-13z"/><path d="M1.5 12.5C4.5 12 6.5 9.8 9.5 9.4S12.5 8 14.5 7.5"/></svg>'},{id:"heatmap",label:"Venue × Domain Matrix",title:"Venue × Domain Matrix & White-Space Gap Finder",subtitle:"Cross-community density across 11 domains and 14 top venues. Switch to White Space mode to spot 0–2 paper research gaps.",icon:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="2" y="2" width="3.5" height="3.5" rx="0.6"/><rect x="6.25" y="2" width="3.5" height="3.5" rx="0.6" fill="currentColor" opacity="0.55"/><rect x="10.5" y="2" width="3.5" height="3.5" rx="0.6"/><rect x="2" y="6.25" width="3.5" height="3.5" rx="0.6" fill="currentColor" opacity="0.3"/><rect x="6.25" y="6.25" width="3.5" height="3.5" rx="0.6" fill="currentColor" opacity="0.85"/><rect x="10.5" y="6.25" width="3.5" height="3.5" rx="0.6" fill="currentColor" opacity="0.2"/><rect x="2" y="10.5" width="3.5" height="3.5" rx="0.6"/><rect x="6.25" y="10.5" width="3.5" height="3.5" rx="0.6" fill="currentColor" opacity="0.35"/><rect x="10.5" y="10.5" width="3.5" height="3.5" rx="0.6" fill="currentColor" opacity="0.75"/></svg>'},{id:"treemap",label:"Frontier Treemap",title:"Frontier Heat Treemap (11 Domains → 67 Subsections)",subtitle:"Tile area shows paper count; color encodes 2025–27 frontier ratio from cool classic slate to laser teal. Click any tile to inspect its lineage.",icon:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.8" y="2" width="7.2" height="12" rx="1"/><rect x="10.2" y="2" width="4" height="6.2" rx="1"/><rect x="10.2" y="9.4" width="4" height="4.6" rx="1"/></svg>'},{id:"scatter",label:"769-Paper Landscape",title:"769-Paper Interactive Scatter Landscape (Year × Domain)",subtitle:"Every paper plotted individually across time and domain (with living repos in the right lane). Hover to preview mechanism; click any dot to open inspector.",icon:'<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><circle cx="3.5" cy="11.5" r="1.4"/><circle cx="6.2" cy="8.8" r="1.4"/><circle cx="8.5" cy="10.2" r="1.4"/><circle cx="10.2" cy="5.5" r="1.4"/><circle cx="12.5" cy="3.8" r="1.4"/><circle cx="12.8" cy="7.8" r="1.4"/><circle cx="5.2" cy="4.8" r="1.4"/></svg>'}],$s=[{id:"all",label:"All Eras",min:null,max:null},{id:"classics",label:"Classics ≤2019",min:1988,max:2019},{id:"nm",label:"2020–2022 N:M & SpGEMM",min:2020,max:2022},{id:"llm",label:"2023–2024 LLM Wave",min:2023,max:2024},{id:"frontier",label:"2025–2027 Frontier",min:2025,max:2027}],Da=[{idx:0,key:"<=2011",label:"≤2011",yearStart:1988,yearEnd:2011},...Array.from({length:16},(e,n)=>{const a=2012+n;return{idx:n+1,key:String(a),label:String(a),yearStart:a,yearEnd:a}})],xi=[{year:2015,label:"Deep Compression"},{year:2020,label:"Ampere 2:4"},{year:2023,label:"LLM Pruning"},{year:2025,label:"Native Sparse Attn"}],Ms=90;function Ne(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function en(e){let n=2166136261;for(let a=0;a<e.length;a+=1)n^=e.charCodeAt(a),n=Math.imul(n,16777619);return(n>>>0)/4294967295}function wi(){return document.documentElement.getAttribute("data-theme")==="light"}function ca(){return wi()?{light:!0,text:"#0f172a",textMuted:"#475569",textFaint:"#64748b",grid:"rgba(15, 23, 42, 0.10)",axis:"rgba(15, 23, 42, 0.24)",surface:"#ffffff",surface2:"#f1f4f8",bg:"#f8f9fb",cellZero:"#f1f5f9",cellStroke:"#e2e8f0",stroke:"#ffffff",highlight:"#0f172a",haloBg:"#f8f9fb",amber:"#d97706",teal:"#0d9488",sky:"#0284c7",coral:"#e11d48",lime:"#4d7c0f",orange:"#ea580c",slate:"#64748b",treemapCool:"#334155",treemapGroupBg:"#f1f5f9",treemapGroupStroke:"#cbd5e1",veil:"rgba(248, 249, 251, 0.68)",brushSel:"rgba(217, 119, 6, 0.20)",gapFill:"rgba(217, 119, 6, 0.13)",gapStroke:"#d97706",emergingFill:"rgba(13, 148, 136, 0.15)",emergingStroke:"#0d9488",densityStops:["#e0f2f1","#2dd4bf","#0d9488","#d97706"],familyColors:{Architecture:"#d97706","ML & Theory":"#0d9488","Systems & HPC":"#0284c7","EDA, FPGA & Silicon":"#ea580c",arXiv:"#e11d48","Resources & Industry":"#4d7c0f"}}:{light:!1,text:"#f1f5f9",textMuted:"#94a3b8",textFaint:"#64748b",grid:"rgba(148, 163, 184, 0.13)",axis:"rgba(148, 163, 184, 0.28)",surface:"#10141b",surface2:"#161c26",bg:"#090b0f",cellZero:"#131924",cellStroke:"rgba(148, 163, 184, 0.14)",stroke:"#090b0f",highlight:"#f8fafc",haloBg:"#0e131b",amber:"#f59e0b",teal:"#14b8a6",sky:"#38bdf8",coral:"#fb7185",lime:"#84cc16",orange:"#f97316",slate:"#64748b",treemapCool:"#243042",treemapGroupBg:"#0c1017",treemapGroupStroke:"rgba(148, 163, 184, 0.22)",veil:"rgba(9, 11, 15, 0.64)",brushSel:"rgba(245, 158, 11, 0.22)",gapFill:"rgba(245, 158, 11, 0.14)",gapStroke:"#f59e0b",emergingFill:"rgba(20, 184, 166, 0.17)",emergingStroke:"#14b8a6",densityStops:["#132535","#0d9488","#14b8a6","#f59e0b"],familyColors:{Architecture:"#f59e0b","ML & Theory":"#14b8a6","Systems & HPC":"#38bdf8","EDA, FPGA & Silicon":"#f97316",arXiv:"#fb7185","Resources & Industry":"#84cc16"}}}function ks(e){const n=ai(e);return(.299*n.r+.587*n.g+.114*n.b)/255>.56?"#090b0f":"#f8fafc"}function Za(e,n=!1){return e==null?n?16:0:e<=2011?0:Math.max(1,Math.min(16,e-2011))}function tn(e,n=!1){const a=Math.max(0,Math.min(16,Math.round(e)));return a===0?n?2011:1988:2011+a}function pa(e,n){return!e||e.length<=n?e||"":`${e.slice(0,Math.max(1,n-1)).trimEnd()}…`}function Si(e,n,a){const p=String(e||"").split(/\s+/).filter(Boolean);if(!p.length)return[];const c=[];let h="";for(let l=0;l<p.length;l+=1){const g=p[l],u=h?`${h} ${g}`:g;if(u.length<=n||!h)h=u;else if(c.push(h),h=g,c.length===a-1){const i=[h,...p.slice(l+1)].join(" ");return c.push(pa(i,n)),c}}return h&&c.push(pa(h,n)),c.slice(0,a)}function $i(e,n,a,{onInspect:p,onToast:c}={}){if(!e||!n)return{refresh(){}};const h=n.sections||[],l=n.entries||[],g=l.filter(o=>o.hasCode).length,u=l.filter(o=>o.isFrontier).length,i=new Map(h.map(o=>[o.id,o])),v=new Map;for(const o of h)for(const S of o.subsections||[])v.set(S.slug,{...S,sectionId:o.id,sectionShort:o.shortTitle,sectionColor:o.color});const t={activeChart:"network",concept:null,sectionId:null,subsectionSlug:null,venueBase:null,venueFamily:null,yearMin:null,yearMax:null,codeOnly:!1,frontierOnly:!1,feedQuery:"",feedSort:"newest",streamMode:"stacked",heatmapMode:"density",scatterColorBy:"domain"};let D=null,z=null,ae=null,X=[],T=Ms,k=0,A=0,$=null,L=null;e.innerHTML=`
    <div class="explore-studio">
      <div class="explore-topbar">
        <div class="viz-tabs" role="tablist" aria-label="Interactive visualizations">
          ${Ss.map((o,S)=>`
            <button
              type="button"
              class="viz-tab${S===0?" is-active":""}"
              role="tab"
              aria-selected="${S===0?"true":"false"}"
              data-viz="${o.id}"
            >
              <span class="viz-tab-icon">${o.icon}</span>
              <span class="viz-tab-label">${Ne(o.label)}</span>
            </button>`).join("")}
        </div>

        <div class="explore-topbar-right">
          <div class="viz-active-filters" id="vizActiveFilters" aria-label="Active visual filters"></div>
          <span class="viz-match-count mono" id="vizMatchCount">Showing ${l.length} / ${l.length}</span>
          <div class="viz-topbar-actions">
            <button type="button" class="viz-open-papers-btn mono" id="vizOpenPapersBtn">
              Open in Papers Workbench →
            </button>
            <button type="button" class="viz-reset-btn mono" id="vizResetBtn" disabled>
              Reset
            </button>
          </div>
        </div>
      </div>

      <div class="explore-grid">
        <section class="viz-stage" aria-label="Interactive chart canvas">
          <div class="viz-stage-header">
            <div class="viz-stage-title-group">
              <h2 class="viz-stage-title" id="vizStageTitle"></h2>
              <p class="viz-stage-subtitle" id="vizStageSubtitle"></p>
            </div>
            <div class="viz-stage-controls" id="vizStageControls"></div>
          </div>

          <div class="viz-canvas-wrap" id="vizCanvasWrap">
            <div class="viz-canvas" id="vizCanvas"></div>
            <div class="viz-tooltip" id="vizTooltip" role="tooltip" hidden></div>
          </div>

          <div class="viz-stage-footer" id="vizStageFooter"></div>
        </section>

        <aside class="explore-feed" aria-label="Matching papers feed">
          <div class="explore-feed-header">
            <div class="feed-header-row">
              <h3 class="feed-heading">Live Paper Feed</h3>
              <span class="feed-count-badge mono" id="feedCountBadge">${l.length}</span>
            </div>
            <p class="feed-context-note" id="feedContextNote">Showing all ${l.length} papers · Click any visual element to slice</p>

            <div class="explore-feed-controls">
              <div class="feed-search-wrap">
                <svg class="feed-search-icon" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="M13 13l4 4" stroke-linecap="round" />
                </svg>
                <input
                  type="search"
                  class="feed-search-input"
                  id="feedSearchInput"
                  placeholder="Filter feed by title, venue, mechanism..."
                  autocomplete="off"
                  spellcheck="false"
                  aria-label="Filter matching papers"
                />
                <button type="button" class="feed-search-clear" id="feedSearchClear" aria-label="Clear feed search" hidden>×</button>
              </div>
              <div class="feed-sort-group" role="group" aria-label="Sort feed">
                <button type="button" class="feed-sort-btn mono is-active" data-sort="newest">Newest</button>
                <button type="button" class="feed-sort-btn mono" data-sort="section">Section</button>
              </div>
            </div>
          </div>

          <div class="explore-feed-list" id="exploreFeedList"></div>
        </aside>
      </div>
    </div>
  `;const V=Array.from(e.querySelectorAll(".viz-tab")),m=e.querySelector("#vizActiveFilters"),q=e.querySelector("#vizMatchCount"),N=e.querySelector("#vizOpenPapersBtn"),G=e.querySelector("#vizResetBtn"),R=e.querySelector("#vizStageTitle"),ie=e.querySelector("#vizStageSubtitle"),de=e.querySelector("#vizStageControls"),B=e.querySelector("#vizStageFooter"),j=e.querySelector("#vizCanvasWrap"),se=e.querySelector("#vizCanvas"),E=e.querySelector("#vizTooltip"),be=e.querySelector("#feedCountBadge"),K=e.querySelector("#feedContextNote"),Pe=e.querySelector("#feedSearchInput"),Te=e.querySelector("#feedSearchClear"),oe=Array.from(e.querySelectorAll(".feed-sort-btn")),Q=e.querySelector("#exploreFeedList");function ue(){E.hidden=!0}function w(o,S){E.innerHTML=S,E.hidden=!1,M(o)}function M(o){if(E.hidden)return;const S=j.getBoundingClientRect(),d=E.offsetWidth||240,s=E.offsetHeight||96,r=14;let x=o.clientX-S.left+r,_=o.clientY-S.top+r;x+d>S.width-8&&(x=o.clientX-S.left-d-r),_+s>S.height-8&&(_=o.clientY-S.top-s-r),x=Math.max(8,Math.min(x,Math.max(8,S.width-d-8))),_=Math.max(8,Math.min(_,Math.max(8,S.height-s-8))),E.style.left=`${Math.round(x)}px`,E.style.top=`${Math.round(_)}px`}function xe(){return!!(t.concept||t.sectionId||t.subsectionSlug||t.venueBase||t.venueFamily||t.yearMin!=null||t.yearMax!=null||t.codeOnly||t.frontierOnly)}function te(o){return!(t.concept&&!(o.concepts||[]).includes(t.concept)||t.subsectionSlug&&o.subsectionSlug!==t.subsectionSlug||t.sectionId&&o.sectionId!==t.sectionId||t.venueBase&&o.venueBase!==t.venueBase||t.venueFamily&&o.venueFamily!==t.venueFamily||t.codeOnly&&!o.hasCode||t.frontierOnly&&!o.isFrontier||(t.yearMin!=null||t.yearMax!=null)&&(o.year==null||t.yearMin!=null&&o.year<t.yearMin||t.yearMax!=null&&o.year>t.yearMax))}function I(){const o=t.feedQuery.trim().toLowerCase(),S=[];for(let d=0;d<l.length;d+=1){const s=l[d];te(s)&&(o&&!`${s.shortName||""} ${s.title||""} ${s.venue||""} ${s.sectionShort||""} ${s.subsection||""} ${s.contribution||""} ${(s.concepts||[]).join(" ")}`.toLowerCase().includes(o)||S.push(s))}return t.feedSort==="newest"?S.sort((d,s)=>{const r=d.year??-1,x=s.year??-1;return x!==r?x-r:d.index-s.index}):S.sort((d,s)=>d.index-s.index),S}function Ze(){if(t.yearMin==null&&t.yearMax==null)return"all";for(const o of $s)if(o.min===t.yearMin&&o.max===t.yearMax)return o.id;return null}function b(o){q.textContent=`Showing ${o} / ${l.length}`;const S=xe()||!!t.feedQuery.trim();G.disabled=!S;const d=[];if(t.concept&&d.push({key:"concept",label:`Concept: ${t.concept}`}),t.subsectionSlug){const s=v.get(t.subsectionSlug);d.push({key:"subsectionSlug",label:`Bucket: ${pa((s==null?void 0:s.title)||t.subsectionSlug,28)}`})}else if(t.sectionId){const s=i.get(t.sectionId);d.push({key:"sectionId",label:`Domain: ${(s==null?void 0:s.shortTitle)||t.sectionId}`})}if(t.venueBase&&d.push({key:"venueBase",label:`Venue: ${t.venueBase}`}),t.venueFamily&&d.push({key:"venueFamily",label:`Family: ${t.venueFamily}`}),t.yearMin!=null||t.yearMax!=null){const s=t.yearMin??1988,r=t.yearMax??2027;d.push({key:"years",label:s===r?`Year: ${s}`:`Years: ${s}–${r}`})}t.codeOnly&&d.push({key:"codeOnly",label:"Has Code"}),t.frontierOnly&&d.push({key:"frontierOnly",label:"2025–27 Frontier"}),d.length?m.innerHTML=d.map(s=>`
          <button type="button" class="viz-filter-chip mono" data-clear-filter="${s.key}" title="Remove filter">
            <span class="viz-filter-chip-label">${Ne(s.label)}</span>
            <span class="viz-filter-chip-x" aria-hidden="true">×</span>
          </button>`).join(""):m.innerHTML=""}function J(o){o==="concept"?t.concept=null:o==="subsectionSlug"?(t.subsectionSlug=null,t.sectionId=null):o==="sectionId"?(t.sectionId=null,t.subsectionSlug=null):o==="venueBase"?t.venueBase=null:o==="venueFamily"?t.venueFamily=null:o==="years"?(t.yearMin=null,t.yearMax=null):o==="codeOnly"?t.codeOnly=!1:o==="frontierOnly"&&(t.frontierOnly=!1),pe({rerenderChart:!0})}function ge(){t.concept=null,t.sectionId=null,t.subsectionSlug=null,t.venueBase=null,t.venueFamily=null,t.yearMin=null,t.yearMax=null,t.codeOnly=!1,t.frontierOnly=!1,t.feedQuery="",Pe.value="",Te.hidden=!0,pe({rerenderChart:!0}),t.activeChart==="network"&&z&&z(),c==null||c("Visual filters reset")}function Me(o){var x;const S=!!((x=a==null?void 0:a.isPinned)!=null&&x.call(a,o.id)),d=!!(o.shortName&&o.shortName.trim()),s=d&&o.shortName.trim().toLowerCase()===(o.title||"").trim().toLowerCase(),r=o.year!=null?String(o.year):"Living";return`
      <article class="feed-item" data-id="${Ne(o.id)}" tabindex="0" role="button" aria-label="Inspect ${Ne(o.shortName||o.title)}">
        <div class="feed-item-top">
          <button
            type="button"
            class="feed-pin-btn${S?" is-pinned":""}"
            data-pin-id="${Ne(o.id)}"
            aria-pressed="${S?"true":"false"}"
            aria-label="${S?"Unpin from Curate stack":"Pin to Curate stack"}"
            title="${S?"Pinned in Curate stack":"Pin to Curate stack"}"
          >★</button>
          <div class="feed-item-titles">
            <span class="feed-domain-dot" style="background:${Ne(o.sectionColor||"#94a3b8")}" title="${Ne(o.sectionShort)}"></span>
            ${d&&!s?`<strong class="feed-short-name">${Ne(o.shortName)}</strong> <span class="feed-title">${Ne(o.title)}</span>`:`<strong class="feed-short-name">${Ne(o.title||o.label)}</strong>`}
          </div>
        </div>
        <div class="feed-item-meta mono">
          <span class="feed-venue-pill">${Ne(o.venue||o.venueBase||"—")}</span>
          <span class="feed-year">${Ne(r)}</span>
          ${o.isFrontier?'<span class="feed-frontier-pill">2025–27</span>':""}
          ${o.hasCode&&o.codeUrl?`<a class="feed-code-pill" href="${Ne(o.codeUrl)}" target="_blank" rel="noopener noreferrer" data-stop-inspect="true">[code]</a>`:o.hasCode?'<span class="feed-code-pill">[code]</span>':""}
        </div>
        <p class="feed-mechanism">${Ne(o.contribution||"")}</p>
      </article>
    `}function f(o){const S=[];if(t.concept&&S.push(t.concept),t.subsectionSlug){const d=v.get(t.subsectionSlug);S.push(pa((d==null?void 0:d.title)||t.subsectionSlug,36))}else if(t.sectionId){const d=i.get(t.sectionId);S.push((d==null?void 0:d.shortTitle)||t.sectionId)}if(t.venueBase&&S.push(t.venueBase),t.venueFamily&&S.push(t.venueFamily),t.yearMin!=null||t.yearMax!=null){const d=t.yearMin??1988,s=t.yearMax??2027;S.push(d===s?`${d}`:`${d}–${s}`)}return t.codeOnly&&S.push("with code"),t.frontierOnly&&S.push("2025–27 frontier"),t.feedQuery.trim()&&S.push(`"${t.feedQuery.trim()}"`),S.length?`Filtered: ${S.join(" · ")}`:`Showing all ${o} papers · Click any visual element to cross-filter`}function Se(o=!0){if(X=I(),T=Math.min(Ms,X.length),b(X.length),be.textContent=String(X.length),K.textContent=f(X.length),!X.length){const s=t.sectionId?i.get(t.sectionId):null,r=!!(s&&t.venueBase&&!t.concept&&!t.feedQuery.trim()),x=r?"Research White Space: 0 papers":"No matching papers in this slice",_=r?`No cataloged papers sit at the intersection of ${s.shortTitle} (${s.count} papers) and ${t.venueBase}. Explore either community individually or inspect adjacent venues.`:"Try relaxing one of the active visual filters or clearing the feed search.";Q.innerHTML=`
        <div class="feed-empty">
          <strong class="feed-empty-title">${Ne(x)}</strong>
          <p class="feed-empty-desc">${Ne(_)}</p>
          <div class="feed-empty-actions">
            ${s&&t.venueBase?`<button type="button" class="feed-empty-btn mono" data-empty-action="domain-only">All in ${Ne(s.shortTitle)}</button>
                   <button type="button" class="feed-empty-btn mono" data-empty-action="venue-only">All in ${Ne(t.venueBase)}</button>`:""}
            <button type="button" class="feed-empty-btn mono" data-empty-action="reset">Reset Filters</button>
          </div>
        </div>
      `;return}const S=X.slice(0,T),d=X.length-T;Q.innerHTML=S.map(Me).join("")+(d>0?`<div class="feed-load-more-wrap"><button type="button" class="feed-load-more-btn mono" id="feedLoadMoreBtn">Load more (${d} remaining)</button></div>`:""),o&&(Q.scrollTop=0)}function Ce(){if(T>=X.length)return;const o=T;T=Math.min(X.length,T+Ms);const S=X.slice(o,T),d=Q.querySelector(".feed-load-more-wrap");d&&d.remove();const s=document.createElement("div");for(s.innerHTML=S.map(Me).join("");s.firstChild;)Q.appendChild(s.firstChild);const r=X.length-T;if(r>0){const x=document.createElement("div");x.className="feed-load-more-wrap",x.innerHTML=`<button type="button" class="feed-load-more-btn mono" id="feedLoadMoreBtn">Load more (${r} remaining)</button>`,Q.appendChild(x)}}function Ae(){var S;const o=Q.querySelectorAll(".feed-pin-btn");for(let d=0;d<o.length;d+=1){const s=o[d],r=s.getAttribute("data-pin-id"),x=!!((S=a==null?void 0:a.isPinned)!=null&&S.call(a,r));s.classList.toggle("is-pinned",x),s.setAttribute("aria-pressed",x?"true":"false"),s.setAttribute("title",x?"Pinned in Curate stack":"Pin to Curate stack")}if(t.activeChart==="scatter"){const d=ca();Tt(se).selectAll("circle.scatter-dot").classed("is-pinned",s=>{var r;return!!((r=a==null?void 0:a.isPinned)!=null&&r.call(a,s.id))}).attr("stroke",s=>{var r;return(r=a==null?void 0:a.isPinned)!=null&&r.call(a,s.id)?d.highlight:d.stroke}).attr("stroke-width",s=>{var r;return(r=a==null?void 0:a.isPinned)!=null&&r.call(a,s.id)?1.8:.7})}}function ve(){const o=Ss.find(d=>d.id===t.activeChart)||Ss[0];R.textContent=o.title,ie.textContent=o.subtitle,V.forEach(d=>{const s=d.getAttribute("data-viz")===t.activeChart;d.classList.toggle("is-active",s),d.setAttribute("aria-selected",s?"true":"false")});const S=ca();if(t.activeChart==="network")de.innerHTML=`
        <div class="viz-legend-scale" aria-label="2025-27 frontier ratio scale">
          <div class="viz-legend-labels mono">
            <span>Classic</span>
            <span>2025–27 Heat</span>
          </div>
          <div class="viz-legend-bar viz-legend-bar--network" style="background:linear-gradient(90deg,${S.slate} 0%,${S.amber} 52%,${S.teal} 100%)"></div>
        </div>
        <button type="button" class="viz-ctrl-btn mono" data-net-action="reset-zoom">Reset Zoom</button>
      `;else if(t.activeChart==="stream"){const d=Ze();de.innerHTML=`
        <div class="viz-era-chips" role="group" aria-label="Era presets">
          ${$s.map(s=>`
            <button type="button" class="viz-ctrl-chip mono${d===s.id?" is-active":""}" data-era="${s.id}">
              ${Ne(s.label)}
            </button>`).join("")}
        </div>
        <div class="viz-seg-group" role="group" aria-label="Stream baseline mode">
          <button type="button" class="viz-seg-btn mono${t.streamMode==="stacked"?" is-active":""}" data-stream-mode="stacked">Count</button>
          <button type="button" class="viz-seg-btn mono${t.streamMode==="stream"?" is-active":""}" data-stream-mode="stream">Stream</button>
        </div>
      `}else if(t.activeChart==="heatmap")de.innerHTML=`
        <div class="viz-seg-group" role="group" aria-label="Heatmap emphasis mode">
          <button type="button" class="viz-seg-btn mono${t.heatmapMode==="density"?" is-active":""}" data-heatmap-mode="density">Density</button>
          <button type="button" class="viz-seg-btn mono${t.heatmapMode==="whitespace"?" is-active":""}" data-heatmap-mode="whitespace">White Space</button>
        </div>
      `;else if(t.activeChart==="treemap")de.innerHTML=`
        <div class="viz-legend-scale" aria-label="2025-27 frontier ratio color scale">
          <div class="viz-legend-labels mono">
            <span>0% Classic</span>
            <span>50% Active</span>
            <span>100% 2025–27</span>
          </div>
          <div class="viz-legend-bar viz-legend-bar--treemap" style="background:linear-gradient(90deg,${S.treemapCool} 0%,#0284c7 33%,#d97706 66%,#14b8a6 100%)"></div>
        </div>
      `;else if(t.activeChart==="scatter"){const d=[{id:"domain",label:"Domain"},{id:"family",label:"Venue Family"},{id:"code",label:"Code"},{id:"frontier",label:"2025–27"}];de.innerHTML=`
        <div class="viz-seg-group" role="group" aria-label="Color papers by">
          ${d.map(s=>`
            <button type="button" class="viz-seg-btn mono${t.scatterColorBy===s.id?" is-active":""}" data-scatter-color="${s.id}">
              ${Ne(s.label)}
            </button>`).join("")}
        </div>
      `}Ue()}function Ue(){const o=ca();if(t.activeChart==="network")B.innerHTML=`
        <span class="viz-footer-hint mono">Node size = corpus count · Edge width = co-occurring papers · Hover to isolate 1-hop neighborhood · Click node to filter</span>
      `;else if(t.activeChart==="stream")B.innerHTML=`
        <div class="viz-footer-legend" aria-label="Click domain to filter">
          ${h.map(S=>`
            <button type="button" class="viz-legend-pill mono${t.sectionId===S.id?" is-active":""}" data-legend-section="${Ne(S.id)}">
              <span class="viz-legend-dot" style="background:${Ne(S.color)}"></span>
              <span>${Ne(S.shortTitle)}</span>
            </button>`).join("")}
        </div>
      `;else if(t.activeChart==="heatmap")t.heatmapMode==="whitespace"?B.innerHTML=`
          <span class="viz-footer-hint mono">
            <strong style="color:${o.amber}">Dashed Amber (0)</strong> = Open cross-community gap ·
            <strong style="color:${o.teal}">Teal Border (1–2)</strong> = Emerging foothold ·
            Click any cell, row label, or venue header to inspect
          </span>
        `:B.innerHTML=`
          <span class="viz-footer-hint mono">
            Cell color = √(paper count) intensity · Click a cell for exact Domain × Venue slice · Click any row or column label to filter broadly
          </span>
        `;else if(t.activeChart==="treemap")B.innerHTML=`
        <span class="viz-footer-hint mono">
          67 chronological mechanism buckets grouped across 11 domains · Click a domain header or subsection tile to slice the Live Paper Feed
        </span>
      `;else if(t.activeChart==="scatter")if(t.scatterColorBy==="domain")B.innerHTML=`
          <div class="viz-footer-legend">
            ${h.map(S=>`
              <button type="button" class="viz-legend-pill mono${t.sectionId===S.id?" is-active":""}" data-legend-section="${Ne(S.id)}">
                <span class="viz-legend-dot" style="background:${Ne(S.color)}"></span>
                <span>${Ne(S.shortTitle)}</span>
              </button>`).join("")}
          </div>
        `;else if(t.scatterColorBy==="family"){const S=Object.keys(o.familyColors);B.innerHTML=`
          <div class="viz-footer-legend">
            ${S.map(d=>`
              <button type="button" class="viz-legend-pill mono${t.venueFamily===d?" is-active":""}" data-legend-family="${Ne(d)}">
                <span class="viz-legend-dot" style="background:${o.familyColors[d]}"></span>
                <span>${Ne(d)}</span>
              </button>`).join("")}
          </div>
        `}else t.scatterColorBy==="code"?B.innerHTML=`
          <div class="viz-footer-legend">
            <button type="button" class="viz-legend-pill mono${t.codeOnly?" is-active":""}" data-legend-code="true">
              <span class="viz-legend-dot" style="background:${o.teal}"></span>
              <span>Official Code Available (${g})</span>
            </button>
            <span class="viz-legend-pill mono" style="cursor:default">
              <span class="viz-legend-dot" style="background:${o.slate}"></span>
              <span>Paper / Resource Only (${l.length-g})</span>
            </span>
          </div>
        `:B.innerHTML=`
          <div class="viz-footer-legend">
            <button type="button" class="viz-legend-pill mono${t.frontierOnly?" is-active":""}" data-legend-frontier="true">
              <span class="viz-legend-dot" style="background:${o.amber}"></span>
              <span>2025–2027 Frontier Wave (${u})</span>
            </button>
            <span class="viz-legend-pill mono" style="cursor:default">
              <span class="viz-legend-dot" style="background:${o.slate}"></span>
              <span>Foundations ≤2024 &amp; Living (${l.length-u})</span>
            </span>
          </div>
        `}function Qe(){D&&(D.stop(),D=null),z=null,ae=null}function ee(){const o=se.getBoundingClientRect(),S=Math.floor(o.width||se.clientWidth||0),d=Math.floor(j.clientHeight||0),s=S>0?Math.round(Math.min(580,Math.max(440,S*.62))):520,r=d>=420?Math.min(640,d):s;return{width:S,height:r}}function Y(o,S){var It,zt;const d=ca(),s=((It=n.concepts)==null?void 0:It.nodes)||[],r=((zt=n.concepts)==null?void 0:zt.edges)||[],x=s.map((W,fe)=>{const H=fe*2.399963229728653,le=28*Math.sqrt(fe+1);return{...W,frontierRatio:W.count?W.frontierCount/W.count:0,x:o/2+Math.cos(H)*le,y:S/2+Math.sin(H)*le}}),_=new Map(x.map(W=>[W.id,W])),C=r.filter(W=>_.has(W.source)&&_.has(W.target)).map(W=>({...W})),ce=new Map(x.map(W=>[W.id,[]]));for(const W of C)ce.get(W.source).push({id:W.target,node:_.get(W.target),weight:W.weight}),ce.get(W.target).push({id:W.source,node:_.get(W.source),weight:W.weight});for(const W of ce.values())W.sort((fe,H)=>H.weight-fe.weight);const ye=ga(x,W=>W.count)||120,Le=ga(C,W=>W.weight)||20,ke=Us().domain([0,ye]).range([o<520?10:12,o<520?28:34]),Z=oa().domain([.08,.36,.64]).range([d.slate,d.amber,d.teal]).clamp(!0),he=oa().domain([1,Le]).range([1.1,5.8]),He=oa().domain([1,Le]).range([.22,.65]),Be=Tt(se).append("svg").attr("class","viz-svg viz-network-svg").style("display","block").attr("width",o).attr("height",S).attr("viewBox",`0 0 ${o} ${S}`);Be.append("rect").attr("width",o).attr("height",S).attr("fill","transparent").on("click",()=>{t.concept&&(t.concept=null,pe({rerenderChart:!1}),ot(null))});const Je=Be.append("g").attr("class","net-root"),Ie=On().scaleExtent([.45,3.2]).on("zoom",W=>{Je.attr("transform",W.transform)});Be.call(Ie),z=()=>{Be.transition().duration(320).call(Ie.transform,fs)};const Ke=zn(x).force("link",Hn(C).id(W=>W.id).distance(W=>Math.max(76,148-W.weight*3.1)).strength(W=>.16+Math.min(.45,W.weight/28))).force("charge",Dn().strength(o<520?-390:-620)).force("center",Gn(o/2,S/2)).force("collide",Vn().radius(W=>ke(W.count)+(o<520?18:30)).iterations(4)).force("x",qn(o/2).strength(.05)).force("y",jn(S/2).strength(.08));Ke.stop();for(let W=0;W<150;W+=1)Ke.tick();const _e=x.map(W=>W.x),Ge=x.map(W=>W.y),dt=o<520?74:118,re=58,Ee=(Xa(_e)??0)-dt,De=(ga(_e)??o)+dt,tt=(Xa(Ge)??0)-re,gt=(ga(Ge)??S)+re,ut=Math.max(1,De-Ee),wt=Math.max(1,gt-tt),$t=Math.min(1,Math.min(o/ut,S/wt)),Mt=o/2-(Ee+De)/2*$t,At=S/2-(tt+gt)/2*$t;Be.call(Ie.transform,fs.translate(Mt,At).scale($t)),z=()=>{Be.transition().duration(320).call(Ie.transform,fs.translate(Mt,At).scale($t))};const U=Je.append("g").attr("class","net-links").selectAll("line").data(C).join("line").attr("class","net-link").attr("stroke",d.textFaint).attr("stroke-width",W=>he(W.weight)).attr("stroke-opacity",W=>He(W.weight)).attr("stroke-linecap","round"),ne=Je.append("g").attr("class","net-nodes").selectAll("g").data(x).join("g").attr("class","net-node").style("cursor","grab");ne.append("circle").attr("class","net-ring").attr("r",W=>ke(W.count)+5).attr("fill","none").attr("stroke",d.highlight).attr("stroke-width",2).attr("stroke-dasharray","4 3").attr("opacity",0),ne.append("circle").attr("class","net-circle").attr("r",W=>ke(W.count)).attr("fill",W=>Z(W.frontierRatio)).attr("stroke",d.stroke).attr("stroke-width",2),ne.append("text").attr("class","net-count mono").attr("text-anchor","middle").attr("dy","0.35em").attr("font-size",W=>ke(W.count)>22?"11.5px":"10px").attr("font-weight","600").attr("fill",W=>ks(Z(W.frontierRatio))).style("pointer-events","none").text(W=>W.count),ne.append("text").attr("class","net-label").attr("text-anchor","middle").attr("y",W=>ke(W.count)+14).attr("font-size",o<520?"10px":"11px").attr("font-weight","600").attr("fill",d.text).attr("stroke",d.haloBg).attr("stroke-width",3.5).attr("paint-order","stroke").attr("stroke-linejoin","round").style("pointer-events","none").text(W=>W.name);function ot(W){const fe=t.concept?x.find(me=>me.name===t.concept):null,H=W||fe;if(!H){ne.classed("is-dimmed",!1).classed("is-selected",!1).classed("is-neighbor",!1).attr("opacity",1),ne.select(".net-ring").attr("opacity",0),U.attr("stroke",d.textFaint).attr("stroke-opacity",me=>He(me.weight)).attr("stroke-width",me=>he(me.weight));return}const le=new Set([H.id,...(ce.get(H.id)||[]).map(me=>me.id)]);ne.classed("is-selected",me=>fe&&me.id===fe.id).classed("is-neighbor",me=>le.has(me.id)&&me.id!==H.id).classed("is-dimmed",me=>!le.has(me.id)).attr("opacity",me=>le.has(me.id)?1:.16),ne.select(".net-ring").attr("opacity",me=>fe&&me.id===fe.id||W&&me.id===W.id?.95:0).attr("stroke",me=>fe&&me.id===fe.id?d.teal:d.highlight),U.attr("stroke",me=>{const ct=typeof me.source=="object"?me.source.id:me.source,rt=typeof me.target=="object"?me.target.id:me.target;return ct===H.id||rt===H.id?d.amber:d.textFaint}).attr("stroke-opacity",me=>{const ct=typeof me.source=="object"?me.source.id:me.source,rt=typeof me.target=="object"?me.target.id:me.target;return ct===H.id||rt===H.id?.9:.05}).attr("stroke-width",me=>{const ct=typeof me.source=="object"?me.source.id:me.source,rt=typeof me.target=="object"?me.target.id:me.target;return ct===H.id||rt===H.id?he(me.weight)+.9:he(me.weight)})}function ht(){U.attr("x1",W=>W.source.x).attr("y1",W=>W.source.y).attr("x2",W=>W.target.x).attr("y2",W=>W.target.y),ne.attr("transform",W=>`translate(${W.x},${W.y})`)}ht(),ot(null);let Bt=!1;const bt=Un().on("start",(W,fe)=>{Bt=!1,W.active||Ke.alphaTarget(.24).restart(),fe.fx=fe.x,fe.fy=fe.y}).on("drag",(W,fe)=>{Math.hypot(W.dx,W.dy)>1.5&&(Bt=!0),fe.fx=W.x,fe.fy=W.y}).on("end",(W,fe)=>{W.active||Ke.alphaTarget(0),fe.fx=null,fe.fy=null});ne.call(bt),ne.on("mouseenter",function(W,fe){Tt(this).raise(),ot(fe);const H=Math.round(fe.frontierRatio*100),le=(ce.get(fe.id)||[]).slice(0,4),me=t.concept===fe.name;w(W,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">${Ne(fe.name)}</strong>
          </div>
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${fe.count} papers</span>
            <span class="viz-tt-pill" style="color:${d.teal}">${fe.frontierCount} frontier (${H}%)</span>
          </div>
          ${le.length?`<div class="viz-tt-list">
                  <div class="viz-tt-sub mono">Top Co-Occurring Concepts</div>
                  ${le.map(ct=>`
                    <div class="viz-tt-row">
                      <span>${Ne(ct.node.name)}</span>
                      <span class="viz-tt-val mono">${ct.weight}</span>
                    </div>`).join("")}
                </div>`:""}
          <div class="viz-tt-hint mono">${me?"Click to clear concept filter":"Click to filter Live Paper Feed"}</div>
        `)}).on("mousemove",W=>M(W)).on("mouseleave",()=>{ue(),ot(null)}).on("click",(W,fe)=>{W.stopPropagation(),!Bt&&(t.concept=t.concept===fe.name?null:fe.name,pe({rerenderChart:!1}),ot(null))}),Ke.on("tick",ht),Ke.alpha(.14).restart(),D=Ke}function je(o,S){const d=ca(),s=h.map(H=>H.id),r=Da.map(H=>{const le={...H,total:0};for(const me of s)le[me]=0;return le});for(const H of l){if(H.year==null)continue;const le=Za(H.year,!1),me=r[le];me&&Object.prototype.hasOwnProperty.call(me,H.sectionId)&&(me[H.sectionId]+=1,me.total+=1)}const x=t.streamMode==="stream",C=Wn().keys(s).offset(x?Yn:_n).order(x?Kn:Xn)(r),ce={top:34,right:20,bottom:24,left:o<520?34:44},ye=28,Le=52,ke=Math.max(180,o-ce.left-ce.right),Z=Math.max(210,S-ce.top-ce.bottom-ye-Le-20),he=oa().domain([0,Da.length-1]).range([0,ke]),He=Xa(C,H=>Xa(H,le=>le[0]))??0,Be=ga(C,H=>ga(H,le=>le[1]))??150,Je=(Be-He)*.06,Ie=oa().domain([x?He-Je:0,Be+Je]).nice().range([Z,0]),Ke=Ws().x(H=>he(H.data.idx)).y0(H=>Ie(H[0])).y1(H=>Ie(H[1])).curve(Ys),_e=Tt(se).append("svg").attr("class","viz-svg viz-stream-svg").style("display","block").attr("width",o).attr("height",S).attr("viewBox",`0 0 ${o} ${S}`),Ge=_e.append("g").attr("transform",`translate(${ce.left},${ce.top})`);Ge.append("rect").attr("width",ke).attr("height",Z).attr("fill","transparent").on("mouseenter",H=>At(H,null)).on("mousemove",H=>At(H,null)).on("mouseleave",()=>{wt.attr("opacity",0),De(null),ue()});const dt=x?[]:Ie.ticks(5);if(Ge.append("g").attr("class","stream-grid").selectAll("line").data(dt).join("line").attr("x1",0).attr("x2",ke).attr("y1",H=>Ie(H)).attr("y2",H=>Ie(H)).attr("stroke",d.grid).attr("stroke-dasharray","2 3"),!x){const H=Ge.append("g").attr("class","stream-axis mono").call(cn(Ie).ticks(5).tickSize(0).tickPadding(8));H.select(".domain").remove(),H.selectAll("text").attr("fill",d.textFaint).attr("font-size","10px")}const re=Ge.append("g").attr("class","stream-milestones");for(const H of xi){const le=he(Za(H.year));if(re.append("line").attr("class","stream-milestone").attr("x1",le).attr("x2",le).attr("y1",-4).attr("y2",Z).attr("stroke",d.axis).attr("stroke-dasharray","3 3"),o>=560||H.year===2020||H.year===2025){const ct=H.year===2023?-21:-8,rt=H.year===2025||H.year===2023?"end":"middle",vt=H.year===2025?8:H.year===2023?-4:0;re.append("text").attr("class","stream-milestone-label mono").attr("x",le).attr("y",ct).attr("text-anchor",rt).attr("dx",vt).attr("font-size","9.5px").attr("fill",d.textFaint).text(`${H.year} ${H.label}`)}}const Ee=Ge.append("g").attr("class","stream-layers").selectAll("path").data(C).join("path").attr("class","stream-layer").attr("d",Ke).attr("fill",H=>{var le;return((le=i.get(H.key))==null?void 0:le.color)||d.teal}).attr("stroke",d.stroke).attr("stroke-width",.8).style("cursor","pointer");function De(H=null){const le=H||t.sectionId;Ee.attr("fill-opacity",me=>le?me.key===le?.96:.2:.86).attr("stroke-width",me=>le&&me.key===le?1.5:.7).attr("stroke",me=>le&&me.key===le?d.highlight:d.stroke)}De();const tt=Ge.append("rect").attr("class","stream-veil").attr("x",0).attr("y",0).attr("width",0).attr("height",Z).attr("fill",d.veil).style("pointer-events","none"),gt=Ge.append("rect").attr("class","stream-veil").attr("x",ke).attr("y",0).attr("width",0).attr("height",Z).attr("fill",d.veil).style("pointer-events","none");function ut(H,le){if(H==null||le==null){tt.attr("width",0),gt.attr("x",ke).attr("width",0);return}tt.attr("x",0).attr("width",Math.max(0,H)),gt.attr("x",le).attr("width",Math.max(0,ke-le))}const wt=Ge.append("line").attr("class","stream-crosshair").attr("y1",0).attr("y2",Z).attr("stroke",d.highlight).attr("stroke-width",1).attr("stroke-dasharray","3 2").attr("opacity",0).style("pointer-events","none"),$t=o<540?[0,3,6,9,12,15,16]:[0,2,4,6,8,10,12,14,15,16],Mt=Ge.append("g").attr("class","stream-axis mono").attr("transform",`translate(0,${Z})`).call(Cs(he).tickValues($t).tickFormat(H=>{var le;return((le=Da[H])==null?void 0:le.label)||""}).tickSize(4));Mt.select(".domain").attr("stroke",d.axis),Mt.selectAll(".tick line").attr("stroke",d.axis),Mt.selectAll("text").attr("fill",d.textMuted).attr("font-size","10px");function At(H,le){const[me]=ln(H,Ge.node()),ct=he.invert(me),rt=Math.max(0,Math.min(Da.length-1,Math.round(ct))),vt=r[rt],ft=he(rt);wt.attr("x1",ft).attr("x2",ft).attr("opacity",.85),De((le==null?void 0:le.key)||null);const Lt=h.map(yt=>({sec:yt,count:vt[yt.id]||0})).filter(yt=>yt.count>0).sort((yt,Nt)=>Nt.count-yt.count);w(H,`
        <div class="viz-tt-head">
          <strong class="viz-tt-title mono">${Ne(vt.label)}</strong>
          <span class="viz-tt-val mono">${vt.total} papers</span>
        </div>
        <div class="viz-tt-list">
          ${Lt.slice(0,7).map(yt=>`
            <div class="viz-tt-row${le&&le.key===yt.sec.id?" is-emphasized":""}">
              <span>
                <span class="viz-tt-swatch" style="background:${Ne(yt.sec.color)}"></span>
                ${Ne(yt.sec.shortTitle)}
              </span>
              <span class="viz-tt-val mono">${yt.count}</span>
            </div>`).join("")}
          ${Lt.length>7?`<div class="viz-tt-sub mono">+${Lt.length-7} more domains</div>`:""}
        </div>
        <div class="viz-tt-hint mono">Click layer to filter domain · Drag scrubber below for year range</div>
      `)}Ee.on("mouseenter",function(H,le){At(H,le)}).on("mousemove",function(H,le){At(H,le)}).on("mouseleave",()=>{wt.attr("opacity",0),De(null),ue()}).on("click",(H,le)=>{H.stopPropagation(),t.sectionId=t.sectionId===le.key?null:le.key,t.subsectionSlug=null,pe({rerenderChart:!1}),De(null),Ue()});const U=ce.top+Z+ye+12,ne=_e.append("g").attr("transform",`translate(${ce.left},${U})`);ne.append("text").attr("class","stream-brush-label mono").attr("x",0).attr("y",-6).attr("font-size","9.5px").attr("fill",d.textFaint).text("DRAG TIMELINE BRUSH TO FILTER YEAR RANGE");const ot=ne.append("text").attr("class","stream-brush-range mono").attr("x",ke).attr("y",-6).attr("text-anchor","end").attr("font-size","10px").attr("font-weight","600").attr("fill",d.amber).text("All Years (1988–2027)");function ht(){if(t.yearMin==null&&t.yearMax==null)ot.text("All Years (1988–2027)");else{const H=t.yearMin??1988,le=t.yearMax??2027;ot.text(H===le?`Selected: ${H}`:`Selected: ${H}–${le}`)}}ne.append("rect").attr("class","stream-brush-bg").attr("width",ke).attr("height",Le).attr("rx",4).attr("fill",d.surface2).attr("stroke",d.grid);const Bt=oa().domain([0,ga(r,H=>H.total)||145]).range([Le-4,6]),bt=Ws().x(H=>he(H.idx)).y0(Le-2).y1(H=>Bt(H.total)).curve(Ys);ne.append("path").datum(r).attr("class","stream-brush-area").attr("d",bt).attr("fill",d.amber).attr("fill-opacity",.25).attr("stroke",d.amber).attr("stroke-width",1.4);const It=ne.append("g").attr("class","stream-axis mono").attr("transform",`translate(0,${Le})`).call(Cs(he).tickValues(o<520?[0,4,8,12,16]:[0,2,4,6,8,10,12,14,16]).tickFormat(H=>{var le;return((le=Da[H])==null?void 0:le.label)||""}).tickSize(3));It.select(".domain").remove(),It.selectAll(".tick line").attr("stroke",d.axis),It.selectAll("text").attr("fill",d.textFaint).attr("font-size","9.5px");const zt=Qn().extent([[0,0],[ke,Le]]).on("brush end",H=>{const le=H.selection;if(!le){ut(null,null),H.sourceEvent&&(t.yearMin=null,t.yearMax=null,ht(),fe());return}const[me,ct]=le;if(ut(me,ct),!H.sourceEvent)return;const rt=Math.max(0,Math.min(16,Math.round(he.invert(me)))),vt=Math.max(rt,Math.min(16,Math.round(he.invert(ct)))),ft=tn(rt,!1),Lt=tn(vt,!0);(t.yearMin!==ft||t.yearMax!==Lt)&&(t.yearMin=ft,t.yearMax=Lt,ht(),fe())}),W=ne.append("g").attr("class","stream-brush").call(zt);W.selectAll(".selection").attr("fill",d.brushSel).attr("stroke",d.amber).attr("stroke-width",1.5);function fe(){L&&cancelAnimationFrame(L),L=requestAnimationFrame(()=>{L=null,Se(!0);const H=Ze();de.querySelectorAll(".viz-ctrl-chip[data-era]").forEach(le=>{le.classList.toggle("is-active",le.getAttribute("data-era")===H)})})}ae=(H,le)=>{if(H==null&&le==null){W.call(zt.move,null),ut(null,null),ht();return}const me=Za(H??1988,!1),ct=Za(le??2027,!0),rt=Math.max(0,he(me)-(me===ct?10:0)),vt=Math.min(ke,he(ct)+(me===ct?10:0));W.call(zt.move,[rt,Math.max(rt+6,vt)]),ut(rt,Math.max(rt+6,vt)),ht()},ht(),(t.yearMin!=null||t.yearMax!=null)&&ae(t.yearMin,t.yearMax)}function Fe(o,S){var Mt,At;const d=ca(),s=((Mt=n.heatmap)==null?void 0:Mt.venues)||[],r=((At=n.heatmap)==null?void 0:At.cells)||{},x=t.heatmapMode==="whitespace",_=new Map,C=new Map(s.map(U=>[U,0]));for(const U of l){C.has(U.venueBase)&&C.set(U.venueBase,C.get(U.venueBase)+1);const ne=`${U.sectionId}|${U.venueBase}`;U.isFrontier&&_.set(ne,(_.get(ne)||0)+1)}const ce=[];let ye=1;for(let U=0;U<h.length;U+=1){const ne=h[U];for(let ot=0;ot<s.length;ot+=1){const ht=s[ot],Bt=`${ne.id}|${ht}`,bt=r[Bt]||0;bt>ye&&(ye=bt);const It=ne.id!=="resources"&&ht!=="arXiv";ce.push({row:U,col:ot,section:ne,sectionId:ne.id,venue:ht,count:bt,frontierCount:_.get(Bt)||0,isGap:It&&bt===0,isEmerging:It&&(bt===1||bt===2)})}}const Le=o<560,ke={top:Le?68:74,right:16,bottom:18,left:Le?116:176},Z=Math.max(210,o-ke.left-ke.right),he=Math.max(280,S-ke.top-ke.bottom),He=gs().domain(s).range([0,Z]).padding(.08),Be=gs().domain(h.map(U=>U.id)).range([0,he]).padding(.1),Je=Zn(d.densityStops),Ie=Us().domain([1,ye]).range([.08,1]).clamp(!0),_e=Tt(se).append("svg").attr("class","viz-svg viz-heatmap-svg").style("display","block").attr("width",o).attr("height",S).attr("viewBox",`0 0 ${o} ${S}`).append("g").attr("transform",`translate(${ke.left},${ke.top})`),Ge=_e.append("rect").attr("class","heatmap-crosshair").attr("x",-ke.left+6).attr("width",Z+ke.left-6).attr("height",Be.bandwidth()).attr("rx",4).attr("fill",d.text).attr("opacity",0).style("pointer-events","none"),dt=_e.append("rect").attr("class","heatmap-crosshair").attr("y",-4).attr("width",He.bandwidth()).attr("height",he+8).attr("rx",4).attr("fill",d.text).attr("opacity",0).style("pointer-events","none");_e.append("g").attr("class","heatmap-col-headers").selectAll("g").data(s).join("g").attr("class","heatmap-col-label").attr("transform",U=>`translate(${He(U)+He.bandwidth()/2}, -10)`).style("cursor","pointer").on("mouseenter",(U,ne)=>{dt.attr("x",He(ne)).attr("opacity",.06),w(U,`
          <div class="viz-tt-head"><strong class="viz-tt-title">${Ne(ne)}</strong></div>
          <div class="viz-tt-pills mono"><span class="viz-tt-pill">${C.get(ne)||0} papers in corpus</span></div>
          <div class="viz-tt-hint mono">Click column header to filter all ${Ne(ne)} papers</div>
        `)}).on("mousemove",U=>M(U)).on("mouseleave",()=>{dt.attr("opacity",0),ue()}).on("click",(U,ne)=>{const ot=t.venueBase===ne&&!t.sectionId;t.venueBase=ot?null:ne,t.sectionId=null,t.subsectionSlug=null,pe({rerenderChart:!0})}).append("text").attr("class","mono").attr("transform","rotate(-38)").attr("text-anchor","start").attr("font-size",Le?"9.5px":"10.5px").attr("font-weight",U=>t.venueBase===U?"700":"500").attr("fill",U=>t.venueBase===U?d.amber:d.textMuted).text(U=>U);const Ee=_e.append("g").attr("class","heatmap-row-headers").selectAll("g").data(h).join("g").attr("class","heatmap-row-label").attr("transform",U=>`translate(-10, ${Be(U.id)+Be.bandwidth()/2})`).style("cursor","pointer").on("mouseenter",(U,ne)=>{Ge.attr("y",Be(ne.id)).attr("opacity",.06),w(U,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">
              <span class="viz-tt-swatch" style="background:${Ne(ne.color)}"></span>
              ${Ne(ne.shortTitle)}
            </strong>
          </div>
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${ne.count} papers</span>
            <span class="viz-tt-pill" style="color:${d.teal}">${ne.frontierCount} frontier</span>
          </div>
          <div class="viz-tt-hint mono">Click row label to filter entire domain</div>
        `)}).on("mousemove",U=>M(U)).on("mouseleave",()=>{Ge.attr("opacity",0),ue()}).on("click",(U,ne)=>{const ot=t.sectionId===ne.id&&!t.venueBase;t.sectionId=ot?null:ne.id,t.venueBase=null,t.subsectionSlug=null,pe({rerenderChart:!0})});Ee.append("circle").attr("cx",-(Le?100:158)).attr("cy",0).attr("r",3.6).attr("fill",U=>U.color),Ee.append("text").attr("x",-2).attr("dy","0.35em").attr("text-anchor","end").attr("font-size",Le?"10px":"11.5px").attr("font-weight",U=>t.sectionId===U.id?"700":"500").attr("fill",U=>t.sectionId===U.id?d.highlight:d.text).text(U=>pa(U.shortTitle,Le?15:24));const De=He.bandwidth(),tt=Be.bandwidth(),gt=_e.append("g").attr("class","heatmap-cells").selectAll("g").data(ce).join("g").attr("class","heatmap-cell-g").attr("transform",U=>`translate(${He(U.venue)},${Be(U.sectionId)})`).style("cursor","pointer");function ut(U){return x?U.isGap?d.gapFill:U.isEmerging?d.emergingFill:d.cellZero:U.count===0?d.cellZero:Je(Ie(U.count))}function wt(U){if(t.sectionId===U.sectionId&&t.venueBase===U.venue)return d.highlight;if(x){if(U.isGap)return d.gapStroke;if(U.isEmerging)return d.emergingStroke}return d.cellStroke}function $t(U){return x?U.isGap?d.amber:U.isEmerging?d.teal:d.textFaint:U.count===0?d.textFaint:ks(ut(U))}gt.append("rect").attr("class",U=>{const ne=["heatmap-cell"];return x&&U.isGap&&ne.push("heatmap-cell--gap"),x&&U.isEmerging&&ne.push("heatmap-cell--emerging"),t.sectionId===U.sectionId&&t.venueBase===U.venue&&ne.push("heatmap-cell--selected"),ne.join(" ")}).attr("width",De).attr("height",tt).attr("rx",4).attr("fill",ut).attr("fill-opacity",U=>x&&!U.isGap&&!U.isEmerging?.45:t.sectionId&&t.venueBase?t.sectionId===U.sectionId&&t.venueBase===U.venue?1:.42:t.sectionId?t.sectionId===U.sectionId?1:.38:t.venueBase?t.venueBase===U.venue?1:.38:1).attr("stroke",wt).attr("stroke-width",U=>t.sectionId===U.sectionId&&t.venueBase===U.venue?2.2:x&&(U.isGap||U.isEmerging)?1.25:.75).attr("stroke-dasharray",U=>x&&U.isGap?"3 2":null),gt.append("text").attr("class","heatmap-cell-text mono").attr("x",De/2).attr("y",tt/2).attr("dy","0.35em").attr("text-anchor","middle").attr("font-size",De<28?"9.5px":"11px").attr("font-weight",U=>U.count>0||x&&U.isGap?"600":"400").attr("fill",$t).attr("opacity",U=>x&&!U.isGap&&!U.isEmerging?.35:!x&&U.count===0?.25:1).style("pointer-events","none").text(U=>U.count>0?String(U.count):x&&U.isGap?"0":"·"),gt.on("mouseenter",function(U,ne){Ge.attr("y",Be(ne.sectionId)).attr("opacity",.055),dt.attr("x",He(ne.venue)).attr("opacity",.055),Tt(this).select("rect").attr("stroke",d.highlight).attr("stroke-width",2);const ot=C.get(ne.venue)||0,ht=x?ne.isGap?'<span class="viz-tt-badge viz-tt-badge--gap mono">OPEN WHITE-SPACE GAP</span>':ne.isEmerging?`<span class="viz-tt-badge viz-tt-badge--emerging mono">EMERGING FOOTHOLD (${ne.count})</span>`:'<span class="viz-tt-badge viz-tt-badge--dense mono">ESTABLISHED CLUSTER</span>':"";w(U,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">
              <span class="viz-tt-swatch" style="background:${Ne(ne.section.color)}"></span>
              ${Ne(ne.section.shortTitle)} × ${Ne(ne.venue)}
            </strong>
          </div>
          ${ht}
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${ne.count} paper${ne.count===1?"":"s"}</span>
            ${ne.frontierCount>0?`<span class="viz-tt-pill" style="color:${d.teal}">${ne.frontierCount} frontier</span>`:""}
          </div>
          <div class="viz-tt-body">
            ${Ne(ne.section.shortTitle)} totals <strong>${ne.section.count}</strong> papers (${ne.section.frontierCount} from 2025–27); ${Ne(ne.venue)} totals <strong>${ot}</strong> corpus papers.
          </div>
          <div class="viz-tt-hint mono">Click cell to filter this exact intersection</div>
        `)}).on("mousemove",U=>M(U)).on("mouseleave",function(U,ne){Ge.attr("opacity",0),dt.attr("opacity",0);const ot=t.sectionId===ne.sectionId&&t.venueBase===ne.venue;Tt(this).select("rect").attr("stroke",wt(ne)).attr("stroke-width",ot?2.2:x&&(ne.isGap||ne.isEmerging)?1.25:.75),ue()}).on("click",(U,ne)=>{t.sectionId===ne.sectionId&&t.venueBase===ne.venue?(t.sectionId=null,t.venueBase=null):(t.sectionId=ne.sectionId,t.venueBase=ne.venue,t.subsectionSlug=null),pe({rerenderChart:!0})})}function We(o,S){const d=ca(),s={name:"Sparse Atlas",children:h.map(Z=>({id:Z.id,name:Z.shortTitle,fullTitle:Z.title,color:Z.color,count:Z.count,frontierCount:Z.frontierCount,children:(Z.subsections||[]).map(he=>({...he,sectionId:Z.id,sectionShort:Z.shortTitle,sectionColor:Z.color,frontierRatio:he.count?he.frontierCount/he.count:0}))}))},r=Jn(s).sum(Z=>Z.children?0:Z.count||0).sort((Z,he)=>(he.value||0)-(Z.value||0));ei().tile(ti.ratio(1.32)).size([o,S]).paddingOuter(4).paddingTop(22).paddingInner(2).round(!0)(r);const x=oa().domain([0,.33,.66,1]).range([d.treemapCool,"#0284c7","#d97706","#14b8a6"]).clamp(!0),_=Tt(se).append("svg").attr("class","viz-svg viz-treemap-svg").style("display","block").attr("width",o).attr("height",S).attr("viewBox",`0 0 ${o} ${S}`),C=_.append("defs"),ce=_.selectAll("g.treemap-group").data(r.children||[]).join("g").attr("class","treemap-group").attr("transform",Z=>`translate(${Z.x0},${Z.y0})`);ce.append("rect").attr("class","treemap-group-bg").attr("width",Z=>Math.max(0,Z.x1-Z.x0)).attr("height",Z=>Math.max(0,Z.y1-Z.y0)).attr("rx",5).attr("fill",d.treemapGroupBg).attr("stroke",Z=>t.sectionId===Z.data.id&&!t.subsectionSlug?d.highlight:d.treemapGroupStroke).attr("stroke-width",Z=>t.sectionId===Z.data.id&&!t.subsectionSlug?1.8:1);const ye=ce.append("g").attr("class","treemap-group-head").style("cursor","pointer").on("mouseenter",(Z,he)=>{const He=he.data.count?Math.round(he.data.frontierCount/he.data.count*100):0;w(Z,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">
              <span class="viz-tt-swatch" style="background:${Ne(he.data.color)}"></span>
              ${Ne(he.data.fullTitle||he.data.name)}
            </strong>
          </div>
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${he.data.count} papers</span>
            <span class="viz-tt-pill" style="color:${d.teal}">${he.data.frontierCount} frontier (${He}%)</span>
            <span class="viz-tt-pill">${(he.children||[]).length} buckets</span>
          </div>
          <div class="viz-tt-hint mono">Click domain header to filter all papers in this domain</div>
        `)}).on("mousemove",Z=>M(Z)).on("mouseleave",ue).on("click",(Z,he)=>{const He=t.sectionId===he.data.id&&!t.subsectionSlug;t.sectionId=He?null:he.data.id,t.subsectionSlug=null,pe({rerenderChart:!0})});ye.append("rect").attr("width",Z=>Math.max(0,Z.x1-Z.x0)).attr("height",21).attr("fill","transparent"),ye.append("circle").attr("cx",9).attr("cy",11).attr("r",3.2).attr("fill",Z=>Z.data.color),ye.append("text").attr("class","treemap-group-label").attr("x",17).attr("y",14.5).attr("font-size","10.5px").attr("font-weight","700").attr("fill",d.text).text(Z=>{const he=Math.max(0,Z.x1-Z.x0-44),He=Math.floor(he/6.3);return He<4?"":pa(Z.data.name,He)}),ye.append("text").attr("class","treemap-group-count mono").attr("x",Z=>Math.max(20,Z.x1-Z.x0-6)).attr("y",14.5).attr("text-anchor","end").attr("font-size","9.5px").attr("fill",d.textFaint).text(Z=>Z.x1-Z.x0>58?String(Z.value):"");const Le=r.leaves(),ke=_.selectAll("g.treemap-leaf").data(Le).join("g").attr("class","treemap-leaf").attr("transform",Z=>`translate(${Z.x0},${Z.y0})`).style("cursor","pointer");ke.each(function(Z,he){const He=Math.max(0,Z.x1-Z.x0),Be=Math.max(0,Z.y1-Z.y0),Je=`tm-clip-${he}`;C.append("clipPath").attr("id",Je).append("rect").attr("width",Math.max(0,He-4)).attr("height",Math.max(0,Be-3)).attr("x",2).attr("y",1.5).attr("rx",2);const Ie=x(Z.data.frontierRatio),Ke=ks(Ie),_e=t.subsectionSlug===Z.data.slug,Ge=t.subsectionSlug&&!_e||!t.subsectionSlug&&t.sectionId&&Z.data.sectionId!==t.sectionId,dt=Tt(this);dt.append("rect").attr("class","treemap-leaf-rect").attr("width",He).attr("height",Be).attr("rx",3).attr("fill",Ie).attr("fill-opacity",Ge?.28:.94).attr("stroke",_e?d.highlight:d.stroke).attr("stroke-width",_e?2.2:.8);const re=dt.append("g").attr("clip-path",`url(#${Je})`).style("pointer-events","none");if(He>=54&&Be>=28){const Ee=Math.max(6,Math.floor((He-10)/5.9)),De=Be>=64?3:Be>=44?2:1,tt=Si(Z.data.title,Ee,De),gt=re.append("text").attr("class","treemap-leaf-title").attr("x",5).attr("y",13).attr("font-size",He>=110?"10.5px":"9.5px").attr("font-weight","600").attr("fill",Ke).attr("opacity",Ge?.55:.96);if(tt.forEach((ut,wt)=>{gt.append("tspan").attr("x",5).attr("dy",wt===0?0:12).text(ut)}),Be>=tt.length*12+19){const ut=Math.round(Z.data.frontierRatio*100);re.append("text").attr("class","treemap-leaf-count mono").attr("x",5).attr("y",Be-5).attr("font-size","9px").attr("fill",Ke).attr("opacity",Ge?.45:.82).text(He>=76?`${Z.data.count} · ${ut}%`:String(Z.data.count))}}else He>=22&&Be>=16&&re.append("text").attr("class","treemap-leaf-count mono").attr("x",He/2).attr("y",Be/2+3.5).attr("text-anchor","middle").attr("font-size","9px").attr("font-weight","600").attr("fill",Ke).attr("opacity",Ge?.4:.88).text(Z.data.count)}),ke.on("mouseenter",function(Z,he){Tt(this).select(".treemap-leaf-rect").attr("stroke",d.highlight).attr("stroke-width",2);const He=Math.round(he.data.frontierRatio*100),Be=t.subsectionSlug===he.data.slug;w(Z,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">${Ne(he.data.title)}</strong>
          </div>
          <div class="viz-tt-sub">
            <span class="viz-tt-swatch" style="background:${Ne(he.data.sectionColor)}"></span>
            ${Ne(he.data.sectionShort)}
          </div>
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${he.data.count} papers</span>
            <span class="viz-tt-pill" style="color:${d.teal}">${he.data.frontierCount} frontier (${He}%)</span>
            <span class="viz-tt-pill">${he.data.codeCount||0} w/ code</span>
          </div>
          ${he.data.note?`<div class="viz-tt-body">${Ne(he.data.note)}</div>`:""}
          <div class="viz-tt-hint mono">${Be?"Click to clear bucket filter":"Click tile to view chronological bucket in Feed"}</div>
        `)}).on("mousemove",Z=>M(Z)).on("mouseleave",function(Z,he){const He=t.subsectionSlug===he.data.slug;Tt(this).select(".treemap-leaf-rect").attr("stroke",He?d.highlight:d.stroke).attr("stroke-width",He?2.2:.8),ue()}).on("click",(Z,he)=>{t.subsectionSlug===he.data.slug?(t.subsectionSlug=null,t.sectionId=null):(t.subsectionSlug=he.data.slug,t.sectionId=he.data.sectionId),pe({rerenderChart:!0})})}function Ve(o,S){const d=ca(),s=o<560,r={top:22,right:18,bottom:34,left:s?112:172},x=Math.max(200,o-r.left-r.right),_=Math.max(290,S-r.top-r.bottom),C=oa().domain([1988,2014,2027]).range([4,x*.16,x*.9]),ce=x*.962,ye=Math.max(10,x*.026),Le=x*.922,ke=gs().domain(h.map(re=>re.id)).range([0,_]).paddingInner(.12).paddingOuter(.06),Z=ke.bandwidth(),he=l.map(re=>{const Ee=en(`${re.id}:x`),De=en(`${re.id}:y`);let tt;if(re.year==null)tt=ce+(Ee-.5)*2*ye;else{const wt=C(Math.max(1988,Math.min(2027,re.year))),$t=re.year<2014?4:Math.min(12,(C(2025)-C(2024))*.36);tt=Math.max(4,Math.min(Le-6,wt+(Ee-.5)*2*$t))}const ut=(ke(re.sectionId)??0)+Z*(.16+De*.68);return{entry:re,id:re.id,cx:tt,cy:ut}});function He(re){return t.scatterColorBy==="domain"?re.sectionColor||d.teal:t.scatterColorBy==="family"?d.familyColors[re.venueFamily]||d.slate:t.scatterColorBy==="code"?re.hasCode?d.teal:d.slate:re.isFrontier?d.amber:d.slate}const Je=Tt(se).append("svg").attr("class","viz-svg viz-scatter-svg").style("display","block").attr("width",o).attr("height",S).attr("viewBox",`0 0 ${o} ${S}`).append("g").attr("transform",`translate(${r.left},${r.top})`);Je.append("g").attr("class","scatter-bands").selectAll("rect").data(h).join("rect").attr("class","scatter-band").attr("x",0).attr("y",re=>ke(re.id)).attr("width",x).attr("height",Z).attr("rx",4).attr("fill",(re,Ee)=>Ee%2===0?d.surface2:"transparent").attr("fill-opacity",.52);const Ie=s?[1988,2014,2018,2021,2024,2026]:[1988,2014,2016,2018,2020,2022,2024,2026,2027];Je.append("g").attr("class","scatter-grid").selectAll("line").data(Ie).join("line").attr("x1",re=>C(re)).attr("x2",re=>C(re)).attr("y1",0).attr("y2",_).attr("stroke",d.grid).attr("stroke-dasharray","2 3"),Je.append("line").attr("class","scatter-divider").attr("x1",Le).attr("x2",Le).attr("y1",-6).attr("y2",_+4).attr("stroke",d.axis).attr("stroke-dasharray","4 3"),Je.append("text").attr("class","scatter-divider-label mono").attr("x",ce).attr("y",-7).attr("text-anchor","middle").attr("font-size","9px").attr("fill",d.textFaint).text("LIVING");const Ke=Je.append("g").attr("class","scatter-axis mono").attr("transform",`translate(0,${_+16})`);Ke.selectAll("text.year-tick").data(Ie).join("text").attr("class","year-tick").attr("x",re=>C(re)).attr("text-anchor","middle").attr("font-size","10px").attr("fill",d.textMuted).text(re=>String(re)),Ke.append("text").attr("x",ce).attr("text-anchor","middle").attr("font-size","9.5px").attr("fill",d.textFaint).text("N/A");const _e=Je.append("g").attr("class","scatter-row-headers").selectAll("g").data(h).join("g").attr("class","scatter-row-label").attr("transform",re=>`translate(-10, ${ke(re.id)+Z/2})`).style("cursor","pointer").on("mouseenter",(re,Ee)=>{w(re,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">
              <span class="viz-tt-swatch" style="background:${Ne(Ee.color)}"></span>
              ${Ne(Ee.shortTitle)}
            </strong>
          </div>
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${Ee.count} papers</span>
            <span class="viz-tt-pill" style="color:${d.teal}">${Ee.frontierCount} frontier</span>
          </div>
          <div class="viz-tt-hint mono">Click domain label to highlight in landscape</div>
        `)}).on("mousemove",re=>M(re)).on("mouseleave",()=>{ue()}).on("click",(re,Ee)=>{t.sectionId=t.sectionId===Ee.id?null:Ee.id,t.subsectionSlug=null,pe({rerenderChart:!0})});_e.append("circle").attr("cx",-(s?96:154)).attr("cy",0).attr("r",3.4).attr("fill",re=>re.color),_e.append("text").attr("x",-2).attr("dy","0.35em").attr("text-anchor","end").attr("font-size",s?"9.5px":"11px").attr("font-weight",re=>t.sectionId===re.id?"700":"500").attr("fill",re=>t.sectionId===re.id?d.highlight:d.text).text(re=>pa(re.shortTitle,s?14:24));const Ge=xe();Je.append("g").attr("class","scatter-dots").selectAll("circle.scatter-dot").data(he,re=>re.id).join("circle").attr("class",re=>{var De;const Ee=["scatter-dot"];return Ge&&!te(re.entry)&&Ee.push("is-dimmed"),(De=a==null?void 0:a.isPinned)!=null&&De.call(a,re.id)&&Ee.push("is-pinned"),Ee.join(" ")}).attr("cx",re=>re.cx).attr("cy",re=>re.cy).attr("r",re=>{var Ee;return Ge&&!te(re.entry)?2.5:(Ee=a==null?void 0:a.isPinned)!=null&&Ee.call(a,re.id)?4.8:3.9}).attr("fill",re=>He(re.entry)).attr("fill-opacity",re=>Ge&&!te(re.entry)?.13:.86).attr("stroke",re=>{var Ee;return(Ee=a==null?void 0:a.isPinned)!=null&&Ee.call(a,re.id)?d.highlight:d.stroke}).attr("stroke-width",re=>{var Ee;return(Ee=a==null?void 0:a.isPinned)!=null&&Ee.call(a,re.id)?1.8:.7}).style("cursor","pointer").on("mouseenter",function(re,Ee){const De=Ee.entry;Tt(this).raise().classed("is-hovered",!0).attr("r",7).attr("fill-opacity",1).attr("stroke",d.highlight).attr("stroke-width",2);const tt=De.shortName&&De.shortName.toLowerCase()!==(De.title||"").toLowerCase()?`${De.shortName} — ${De.title}`:De.title||De.label;w(re,`
          <div class="viz-tt-head">
            <strong class="viz-tt-title">${Ne(tt)}</strong>
          </div>
          <div class="viz-tt-sub">
            <span class="viz-tt-swatch" style="background:${Ne(De.sectionColor)}"></span>
            ${Ne(De.sectionShort)}
          </div>
          <div class="viz-tt-pills mono">
            <span class="viz-tt-pill">${Ne(De.venue||De.venueBase||"—")}</span>
            <span class="viz-tt-pill">${De.year!=null?De.year:"Living"}</span>
            ${De.hasCode?`<span class="viz-tt-pill" style="color:${d.teal}">[code]</span>`:""}
            ${De.isFrontier?`<span class="viz-tt-pill" style="color:${d.amber}">2025–27</span>`:""}
          </div>
          <div class="viz-tt-body">${Ne(De.contribution||"")}</div>
          <div class="viz-tt-hint mono">Click dot to open Paper Inspector</div>
        `)}).on("mousemove",re=>M(re)).on("mouseleave",function(re,Ee){var gt;const De=Ge&&!te(Ee.entry),tt=!!((gt=a==null?void 0:a.isPinned)!=null&&gt.call(a,Ee.id));Tt(this).classed("is-hovered",!1).attr("r",De?2.5:tt?4.8:3.9).attr("fill-opacity",De?.13:.86).attr("stroke",tt?d.highlight:d.stroke).attr("stroke-width",tt?1.8:.7),ue()}).on("click",(re,Ee)=>{re.stopPropagation(),p==null||p(Ee.entry)})}function Oe(){ue(),Qe();const{width:o,height:S}=ee();o<120||(k=o,A=S,se.innerHTML="",t.activeChart==="network"?Y(o,S):t.activeChart==="stream"?je(o,S):t.activeChart==="heatmap"?Fe(o,S):t.activeChart==="treemap"?We(o,S):t.activeChart==="scatter"&&Ve(o,S))}function pe({rerenderChart:o=!0}={}){ve(),Se(!0),o&&Oe()}return V.forEach(o=>{o.addEventListener("click",()=>{const S=o.getAttribute("data-viz");!S||S===t.activeChart||(t.activeChart=S,ve(),Oe())})}),m.addEventListener("click",o=>{const S=o.target.closest("[data-clear-filter]");S&&J(S.getAttribute("data-clear-filter"))}),G.addEventListener("click",ge),N.addEventListener("click",()=>{var S;const o={};t.feedQuery.trim()&&(o.query=t.feedQuery.trim()),t.sectionId&&(o.sectionId=t.sectionId),t.subsectionSlug&&(o.subsectionSlug=t.subsectionSlug),t.concept&&(o.concept=t.concept),t.venueBase&&(o.venueBase=t.venueBase),t.venueFamily&&(o.venueFamily=t.venueFamily),t.yearMin!=null?o.yearMin=t.yearMin:t.frontierOnly&&(o.yearMin=2025),t.yearMax!=null&&(o.yearMax=t.yearMax),t.codeOnly&&(o.codeOnly=!0),(S=a==null?void 0:a.setFilters)==null||S.call(a,o,{openPapers:!0,reset:!0}),c==null||c(`Opened ${X.length} papers in Workbench`)}),de.addEventListener("click",o=>{if(o.target.closest('[data-net-action="reset-zoom"]')){z==null||z();return}const d=o.target.closest("[data-era]");if(d){const _=$s.find(C=>C.id===d.getAttribute("data-era"));if(!_)return;t.yearMin=_.min,t.yearMax=_.max,de.querySelectorAll(".viz-ctrl-chip[data-era]").forEach(C=>{C.classList.toggle("is-active",C===d)}),ae&&ae(_.min,_.max),Se(!0);return}const s=o.target.closest("[data-stream-mode]");if(s){const _=s.getAttribute("data-stream-mode");_&&_!==t.streamMode&&(t.streamMode=_,ve(),Oe());return}const r=o.target.closest("[data-heatmap-mode]");if(r){const _=r.getAttribute("data-heatmap-mode");_&&_!==t.heatmapMode&&(t.heatmapMode=_,ve(),Oe());return}const x=o.target.closest("[data-scatter-color]");if(x){const _=x.getAttribute("data-scatter-color");_&&_!==t.scatterColorBy&&(t.scatterColorBy=_,ve(),Oe())}}),B.addEventListener("click",o=>{const S=o.target.closest("[data-legend-section]");if(S){const x=S.getAttribute("data-legend-section");t.sectionId=t.sectionId===x?null:x,t.subsectionSlug=null,pe({rerenderChart:!0});return}const d=o.target.closest("[data-legend-family]");if(d){const x=d.getAttribute("data-legend-family");t.venueFamily=t.venueFamily===x?null:x,pe({rerenderChart:!0});return}if(o.target.closest("[data-legend-code]")){t.codeOnly=!t.codeOnly,pe({rerenderChart:!0});return}o.target.closest("[data-legend-frontier]")&&(t.frontierOnly=!t.frontierOnly,pe({rerenderChart:!0}))}),Pe.addEventListener("input",()=>{t.feedQuery=Pe.value,Te.hidden=!t.feedQuery,Se(!0)}),Te.addEventListener("click",()=>{t.feedQuery="",Pe.value="",Te.hidden=!0,Se(!0),Pe.focus()}),oe.forEach(o=>{o.addEventListener("click",()=>{const S=o.getAttribute("data-sort");!S||S===t.feedSort||(t.feedSort=S,oe.forEach(d=>d.classList.toggle("is-active",d===o)),Se(!0))})}),Q.addEventListener("click",o=>{var x,_,C;if(o.target.closest('[data-stop-inspect="true"]'))return;if(o.target.closest("#feedLoadMoreBtn")){Ce();return}const d=o.target.closest("[data-empty-action]");if(d){const ce=d.getAttribute("data-empty-action");ce==="domain-only"?(t.venueBase=null,pe({rerenderChart:!0})):ce==="venue-only"?(t.sectionId=null,t.subsectionSlug=null,pe({rerenderChart:!0})):ge();return}const s=o.target.closest(".feed-pin-btn");if(s){o.stopPropagation();const ce=s.getAttribute("data-pin-id");if(!ce)return;const ye=(x=a==null?void 0:a.togglePin)==null?void 0:x.call(a,ce);Ae();const Le=(_=a==null?void 0:a.entryById)==null?void 0:_.get(ce),ke=(Le==null?void 0:Le.shortName)||pa((Le==null?void 0:Le.title)||"Paper",34);c==null||c(ye?`Pinned "${ke}" to Curate stack`:`Removed "${ke}" from stack`);return}const r=o.target.closest(".feed-item");if(r){const ce=r.getAttribute("data-id"),ye=((C=a==null?void 0:a.entryById)==null?void 0:C.get(ce))||l.find(Le=>Le.id===ce);ye&&(p==null||p(ye))}}),Q.addEventListener("keydown",o=>{var r;if(o.key!=="Enter"&&o.key!==" ")return;const S=o.target.closest(".feed-item");if(!S||o.target.closest("button, a"))return;o.preventDefault();const d=S.getAttribute("data-id"),s=((r=a==null?void 0:a.entryById)==null?void 0:r.get(d))||l.find(x=>x.id===d);s&&(p==null||p(s))}),Q.addEventListener("scroll",()=>{if(T>=X.length)return;Q.scrollTop+Q.clientHeight>=Q.scrollHeight-160&&Ce()}),typeof(a==null?void 0:a.subscribe)=="function"&&a.subscribe(()=>{Ae()}),typeof ResizeObserver<"u"&&new ResizeObserver(S=>{var x;const d=(x=S[0])==null?void 0:x.contentRect;if(!d||d.width<120)return;const s=Math.floor(d.width),r=Math.floor(d.height||0);Math.abs(s-k)<8&&(A===0||Math.abs(r-A)<40)||(clearTimeout($),$=setTimeout(()=>{Oe()},90))}).observe(se),typeof MutationObserver<"u"&&new MutationObserver(()=>{ve(),se.clientWidth>=120&&Oe()}).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),ve(),Se(!0),se.clientWidth>=120&&Oe(),{refresh(){Ae(),ve(),Se(!1),requestAnimationFrame(()=>{Oe()})}}}const un=[{id:"gpu",name:"Hopper / Blackwell GPU",short:"Hopper / Blackwell",badge:"1000 TFLOP/s · 3.35 TB/s",spec:"Peak 1000 TFLOP/s FP8 (2000 2:4 STC) · 3.35 TB/s HBM3e · Ridge ~299 F/B",peak:1e3,stcPeak:2e3,bw:3.35,bwLabel:"3.35 TB/s HBM3e",denseUtil:.9},{id:"asic",name:"Gustavson SpMM ASIC",short:"Gustavson ASIC",badge:"128 TFLOP/s · 1.0 TB/s",spec:"Peak 128 TFLOP/s · 1.0 TB/s HBM · FiberCache & radix merge network",peak:128,stcPeak:128,bw:1,bwLabel:"1.00 TB/s HBM",denseUtil:.88},{id:"pim",name:"HBM-PIM / CXL-PNM",short:"HBM-PIM / PNM",badge:"32 TFLOP/s · 4.8 TB/s",spec:"Peak 32 TFLOP/s · 4.8 TB/s internal bank BW · Ridge 6.7 F/B",peak:32,stcPeak:32,bw:4.8,bwLabel:"4.80 TB/s Internal",denseUtil:.86},{id:"fpga",name:"HBM FPGA / Versal",short:"HBM FPGA",badge:"48 TFLOP/s · 0.9 TB/s",spec:"Peak 48 TFLOP/s (64 N:M mux) · 0.9 TB/s HBM · Custom streaming pipelines",peak:48,stcPeak:64,bw:.9,bwLabel:"0.90 TB/s HBM2e",denseUtil:.84}],hn=[{id:"unstructured",name:"Unstructured CSR/CSF",short:"Unstructured CSR",tag:"FINE · STATIC",desc:"Arbitrary zeros; index arrays compete with values and irregular gathers stall wide SIMD."},{id:"nm24",name:"2:4 Semi-Structured",short:"2:4 Semi-Structured",tag:"50% N:M · STC",desc:"Fixed 2-of-4 lane mux; 2-bit metadata unlocks 2× Sparse Tensor Core compute ceiling."},{id:"block",name:"Block / Tile (16×16)",short:"Block / Tile",tag:"COARSE · STATIC",desc:"Dense inner tiles reuse Tensor Core MMA; index overhead amortizes over 256 elements."},{id:"activation",name:"Dynamic Activation",short:"Activation Sparsity",tag:"FINE · DYNAMIC",desc:"Runtime zero-gating or lightweight predictor skips dead channels minus predictor cost."},{id:"attention",name:"Sparse Attention / KV",short:"Attention / KV",tag:"DYNAMIC · PAGE",desc:"Top-K block / KV-page selection cuts quadratic score and HBM traffic minus indexer tax."},{id:"moe",name:"MoE Expert Routing",short:"MoE Routing",tag:"COARSE · DYNAMIC",desc:"Token-to-expert routing skips whole FFN blocks; pays all-to-all dispatch & straggler tax."}],mn=[{id:"decode",name:"Batch-1 LLM Decode",short:"LLM Decode (B=1)",aiLabel:"AI ≈ 1.5 F/B",desc:"Memory-bound GEMV + KV scan",denseAI:1.5,sparseFrac:.86,irreg:1,denseMod:.96},{id:"prefill",name:"Long-Context Prefill (128K)",short:"128K Prefill",aiLabel:"AI ≈ 180 F/B",desc:"Attention & compute-bound",denseAI:180,sparseFrac:.78,irreg:1.05,denseMod:1},{id:"gnn",name:"GNN / SpMM Aggregation",short:"GNN / SpMM",aiLabel:"AI ≈ 4 F/B",desc:"Power-law irregular gather",denseAI:4,sparseFrac:.84,irreg:1.35,denseMod:.84},{id:"train",name:"Batched Training GEMM",short:"Training GEMM",aiLabel:"AI ≈ 320 F/B",desc:"Deeply compute-bound Fwd+Bwd",denseAI:320,sparseFrac:.72,irreg:1,denseMod:1}],an=[{id:"gpu-trap",label:"Unstructured GPU Trap",sparsity:75,pattern:"unstructured",regime:"train",silicon:"gpu"},{id:"stc-24",label:"2:4 Sparse Tensor Core",sparsity:50,pattern:"nm24",regime:"train",silicon:"gpu"},{id:"gustavson-gnn",label:"Gustavson GNN ASIC",sparsity:90,pattern:"unstructured",regime:"gnn",silicon:"asic"},{id:"attn-128k",label:"128K Sparse Attention",sparsity:88,pattern:"attention",regime:"prefill",silicon:"gpu"},{id:"pim-kv",label:"HBM-PIM KV Decode",sparsity:80,pattern:"attention",regime:"decode",silicon:"pim"}],fn=Object.fromEntries(un.map(e=>[e.id,e])),Ja=Object.fromEntries(hn.map(e=>[e.id,e])),gn=Object.fromEntries(mn.map(e=>[e.id,e]));function bn(e,n,a,p){const c=Math.max(0,Math.min(.98,e/100)),h=1-c,l=fn[p],g=gn[a],u=Math.min(.94,l.denseUtil*g.denseMod),i=l.peak/l.bw,t=Math.min(l.peak,l.bw*g.denseAI)*u,D=1-g.sparseFrac;let z=D+g.sparseFrac*h,ae=0,X=0,T=1,k=u,A=u,$=l.peak,L=null;if(n==="unstructured"){const se=p==="asic"?.4:p==="fpga"?.46:.68;ae=g.sparseFrac*(h*se+.04),p==="gpu"?(X=g.sparseFrac*(.2+.24*Math.pow(h,.55)*g.irreg),T=Math.max(.16,D+g.sparseFrac*h),k=Math.min(u,.13+.09*c),A=Math.min(u,.54+.16*c)):p==="asic"?(X=g.sparseFrac*(.035+.045*g.irreg*Math.sqrt(h)),T=Math.max(.14,D+g.sparseFrac*h),k=Math.min(u*.99,.86-.04*(g.irreg-1)),A=Math.min(u*.99,.88)):p==="pim"?(X=g.sparseFrac*(.1+.14*g.irreg*Math.sqrt(h)),T=Math.max(.16,D+g.sparseFrac*h),k=Math.min(u*.96,.58+.1*c),A=Math.min(u*.96,.7+.1*c)):(X=g.sparseFrac*(.055+.065*g.irreg*Math.sqrt(h)),T=Math.max(.15,D+g.sparseFrac*h),k=Math.min(u*.98,.78),A=Math.min(u*.98,.82))}else if(n==="nm24")if(c<.5)L="below50",z=1,ae=g.sparseFrac*.06,X=.05,T=1.04,$=l.peak,k=u*.94,A=u*.96;else{L=c===.5?"exact50":"above50";const se=p==="asic"?Math.max(.25,h):.5;z=D+g.sparseFrac*se,ae=g.sparseFrac*se*.16;const E=Math.max(0,c-.5);X=p==="gpu"?.02+E*.045:.04+E*.03,p==="gpu"?($=l.stcPeak,T=1,k=Math.min(u,.88-.04*(g.irreg-1)),A=u*.98):p==="fpga"?($=l.stcPeak,T=1,k=u*.96,A=u*.97):p==="asic"?($=l.peak,T=Math.max(.32,D+g.sparseFrac*se),k=u*.98,A=u*.98):($=l.peak,T=Math.max(.45,D+g.sparseFrac*.5),k=u*.94,A=u*.97)}else if(n==="block"){ae=g.sparseFrac*(.015+.03*h);const se=.05+.05*Math.sin(Math.PI*c)+(g.irreg-1)*.14;X=g.sparseFrac*se,T=Math.max(.42,D+g.sparseFrac*(h+.04*(1-h))),p==="gpu"?(k=Math.min(u*.96,.84-.12*(g.irreg-1)),A=Math.min(u*.98,.88-.08*(g.irreg-1))):(k=u*.97,A=u*.98)}else if(n==="activation"){ae=g.sparseFrac*(.04+.1*h);const se=p==="asic"?.05:p==="gpu"?.11:.08;X=se+g.sparseFrac*.05*g.irreg,T=Math.max(.42,D+g.sparseFrac*h+se*.5),k=p==="gpu"?Math.min(u*.82,.72):u*.95,A=p==="gpu"?u*.94:u*.97}else if(n==="attention"){const se=a==="prefill"||a==="decode"?1:.55,E=g.sparseFrac*se,be=1-E;z=be+E*h,ae=E*(.025+.06*h);const K=(a==="prefill"?.055:.045)+(p==="gpu"?.02:.01);X=K+(1-se)*.08,T=Math.max(.38,be+E*h+K*.4),k=p==="gpu"?a==="prefill"?u*.94:u*.88:u*.96,A=p==="pim"?u*.99:u*.97}else if(n==="moe"){const se=a==="gnn"?.55:1,E=g.sparseFrac*se,be=1-E;z=be+E*h,ae=.02+E*.03*h;const K=(p==="gpu"?.085:p==="pim"?.12:.07)+.05*Math.pow(c,2);X=K,T=Math.max(.42,be+E*h+K*.35),k=p==="gpu"?u*(.94-.04*c):u*.92,A=p==="pim"?u*.93:u*.96}const V=z+ae+X,m=g.denseAI/V,q=l.bw*A*m,N=$*k/T,G=Math.min(q,N),R=G/t;let ie="Memory-Bound",de="amber";n==="unstructured"&&p==="gpu"&&(N<q*1.15||A<.72)?(ie="Irregular Gather-Bound",de="coral"):n==="moe"&&X>=.105?(ie=q<N?"Memory & Dispatch-Bound":"Dispatch / Straggler-Bound",de="amber"):N<q?(ie="Compute-Bound",de="teal"):A<.76?(ie="Irregular Gather-Bound",de="coral"):(ie="Memory-Bound",de="sky");const B=Math.max(0,1-V),j=Math.max(0,V-1);return{sparsityPct:e,patternId:n,regimeId:a,siliconId:p,sil:l,reg:g,denseAI:g.denseAI,densePerf:t,denseRidge:i,stcActive:n==="nm24"&&c>=.5&&l.stcPeak>l.peak,nm24Mode:L,effectiveAI:m,sparsePerf:G,compCeilingEff:N,memPerf:q,speedup:R,usefulBytesFrac:z,metaFrac:ae,overheadFrac:X,taxFrac:ae+X,totalTrafficFrac:V,savedFrac:B,inflationFrac:j,bottleneck:ie,bottleneckTone:de}}function Mi(e,n,a){for(let p=1;p<=98;p+=1)if(bn(p,e,n,a).speedup>=1)return p;return null}function ki(e,n){const{sparsityPct:a,patternId:p,regimeId:c,siliconId:h,speedup:l,taxFrac:g,nm24Mode:u,sil:i,reg:v}=e,t=Math.round(g*100),D=l>=1.03,z=l<=.97,ae=D?"win":z?"loss":"neutral";let X="",T="";return p==="nm24"&&u==="below50"?(X="2:4 Hardware Path Disabled Below 50% Sparsity",T=`A fixed-width 2:4 mux cannot pack more than two nonzeros into a four-element group, so ${a}% sparsity falls back to the dense datapath while still paying formatting tax. Dial to 50% to engage the ${i.stcPeak>i.peak?"2× Sparse Tensor Core roof":"2:4 packed lane datapath"}.`):p==="nm24"&&h==="gpu"?(X=u==="above50"?`2:4 STC Wins (${l.toFixed(2)}×), But Zeros Past 50% Sit Idle`:`Rigging the Draw: 2:4 Sparse Tensor Core Wins (${l.toFixed(2)}×)`,T=u==="above50"?`NVIDIA's 2:4 mux locks lane density at 50%, so pushing sparsity to ${a}% packs explicit zeros into the active slots without doubling throughput again. ${c==="train"?"Notice also that doubling peak compute to 2000 TFLOP/s shifts the ridge point to 597 F/B, making HBM3e bandwidth the gating factor.":"You collect the 2:4 bandwidth win cleanly, but extra pruning yields diminishing returns without hierarchical compression."}`:`2:4 is not a natural property of trained weights—it exists because a 2-bit mux in front of the Tensor Core array decodes it at line rate (${t}% metadata + overhead). ${c==="train"?"Doubling the compute roof to 2000 TFLOP/s shifts the ridge point to 597 F/B, turning dense compute-bound GEMM into a lean HBM3e-paced speedup.":"On bandwidth-bound workloads, halving weight fetches minus 2-bit indices converts straight into wall-clock time."}`):p==="unstructured"&&h==="gpu"?z?(X=`Hardware Lottery Loss: ${a}% Unstructured Loses to Dense cuBLAS (${l.toFixed(2)}×)`,T=`Sparsity ratio is a property of the tensor; time is a property of the machine. On ${i.short}, CSR indices and uncoalesced gathers consume ${t}% of dense traffic while forcing execution off dense Tensor Cores${n?`—you need ≥${n}% sparsity just to break even on ${v.short}.`:"—on compute-bound training GEMM, unstructured CSR never breaks even against dense Tensor Cores."}`):(X=`Past the Cliff: ${a}% Unstructured Finally Clears GPU Gather Tax (${l.toFixed(2)}×)`,T=`At ${a}% sparsity (above the ${n}% breakeven), shrinking HBM3e weight fetches finally outruns CSR index bloat and irregular gather overhead (${t}% tax). Even here, block tiling or bitmap-decoded STC silicon (e.g. Coruscant) captures far more of the theoretical win.`):p==="unstructured"&&h==="asic"?(X=D?`Silicon Built for the Zeros: Gustavson ASIC Cashes In (${l.toFixed(2)}×)`:`Low Sparsity Tax: Even a Sparse ASIC Pays ${t}% Metadata Overhead`,T=D?`Dedicated fiber caches, coordinate intersection units, and radix merge trees remove GPU warp divergence, dropping breakeven to ${n}% on ${v.short}. At ${a}% sparsity, irregular ${c==="gnn"?"power-law graph edges":"CSR fibers"} translate directly into memory and cycle savings.`:`At only ${a}% zeros, CSR/CSF coordinate indices and merge staging (${t}% tax) cost more than the skipped MACs. Push past ${n}% sparsity and the Gustavson dataflow pulls cleanly ahead of dense execution.`):p==="attention"?(X=D?`${h==="pim"?"Near-Bank KV Scan + ":""}Sparse Attention Cuts Quadratic & KV Traffic (${l.toFixed(2)}×)`:`Indexer Tax Exceeds Savings at ${a}% Sparsity (${l.toFixed(2)}×)`,T=D?`Runtime page/block selection eliminates ${Math.round(e.savedFrac*100)}% of HBM traffic while paying only ${t}% for key-bound summaries or a lightning indexer. ${h==="pim"?"Paired with HBM-PIM's 4.8 TB/s internal bank bandwidth, Batch-1 KV scanning moves out of the off-chip memory wall.":"Aligning selected blocks to Tensor Core tiles (NSA/MInference style) keeps both SRAM reuse and compute occupancy high."}`:`Attention sparsity is dynamic—you have to predict which QKᵀ blocks matter before computing them, and that predictor (${t}% tax) comes straight out of the win. Above ${n||25}% sparsity, the quadratic and KV savings dominate.`):p==="moe"?(X=D?`Coarse Dynamic Sparsity Pays Off (${l.toFixed(2)}×), Gated by Dispatch Balance`:`All-to-All Routing Tax Eats Low-Sparsity MoE Gains (${l.toFixed(2)}×)`,T=D?`Because MoE skips entire dense FFN blocks, inner GEMMs run at near-dense Tensor Core efficiency without fine-grained index decoders. The remaining ${t}% tax is pure systems physics: router dispatch, all-to-all collectives, and straggler expert skew.`:`Routing tables and all-to-all dispatch add ${t}% fixed overhead regardless of how many experts you skip. Activate fewer experts per token (past ${n||22}% sparsity) so DRAM parameter-read savings clear the dispatch barrier.`):p==="activation"?(X=D?`Dynamic Activation Gating Clears Predictor Cost (${l.toFixed(2)}×)`:`Runtime Predictor Overhead Outweighs ${a}% Activation Zeros (${l.toFixed(2)}×)`,T=D?`Runtime zero-gating skips dead feature channels on the fly; once sparsity crosses ${n}%, the avoided reads and MACs exceed the ${t}% predictor and compaction tax. ${h==="gpu"?"On GPUs, coarse neuron/column prediction (DejaVu/TEAL style) is mandatory to keep warps coalesced.":"Custom zero-gating datapaths harvest fine-grained activation zeros without warp divergence."}`:`Unlike static weight pruning, activation zeros are discovered mid-kernel—so predictor probes and bitmask compaction (${t}% tax) subtract directly from wall-clock time until sparsity passes ${n}%.`):(X=D?`Dense Inner Tiles Win the Hardware Lottery (${l.toFixed(2)}×)`:`Tile Padding & Bitmask Overhead Slightly Trail Dense at ${a}% (${l.toFixed(2)}×)`,T=D?`16×16 block sparsity amortizes coordinate metadata down to a negligible bitmask (${t}% total tax) while feeding dense MMA tiles straight into ${i.short}. ${c==="gnn"?"Power-law graph hubs still leave partial-tile padding waste, but dense tile reuse beats unstructured gathers.":"This is why block-sparse kernels ship across Triton, FlashAttention, and production GPU libraries."}`:`At ${a}% sparsity, partial-tile padding and block-table scheduling (${t}% tax) cost slightly more than the few skipped tiles. Cross ${n||18}% sparsity and dense tile execution takes off cleanly.`),{status:ae,headline:X,diagnosis:T,breakeven:n}}const vn={unstructured:{concepts:["Post-Training Pruning","SpMM / SpGEMM / SpMV","Gustavson / Row-Wise","Outer / Inner Product"],sections:["accelerator-architectures","llm-sparsity","gpu-kernels-and-systems"],regex:/\b(unstructured|csr|csc|csf|spmm|spgemm|gustavson|prun|sparsegpt|wanda|coruscant|sputnik|flash-llm|marlin|bitmap)\b/i,papersFilter:{concept:"SpMM / SpGEMM / SpMV"}},nm24:{concepts:["2:4 & N:M Sparsity"],sections:["structured-nm-sparsity"],regex:/\b(2:4|n:m|v:n:m|semi-structured|sparse tensor core|cusparselt|sr-ste|domino|venom|transposable)\b/i,papersFilter:{concept:"2:4 & N:M Sparsity"}},block:{concepts:["SpMM / SpGEMM / SpMV","Load Balancing & Reordering"],sections:["structured-nm-sparsity","gpu-kernels-and-systems"],regex:/\b(block[- ]sparse|tile|16x16|bsr|bcsr|block pruning|blast|triton|block|structured)\b/i,papersFilter:{sectionId:"structured-nm-sparsity",subsectionSlug:"structured-nm-sparsity--block-sparsity-and-coarse-structure"}},activation:{concepts:["Activation & Dynamic Sparsity"],sections:["llm-sparsity","transformer-llm-hardware","accelerator-architectures"],regex:/\b(activation|contextual sparsity|relu|zero[- ]gating|zero[- ]skip|dejavu|predictor|teal|powerinfer|dynamic sparsity|turbo)\b/i,papersFilter:{concept:"Activation & Dynamic Sparsity"}},attention:{concepts:["Native Sparse Attention","KV-Cache & Eviction","IO-Aware / Flash Kernels"],sections:["sparse-attention","transformer-llm-hardware","llm-sparsity"],regex:/\b(sparse attention|kv[- ]cache|kv cache|flashattention|eviction|quest|minference|nsa|dsa|msa|sink|paged|long[- ]context)\b/i,papersFilter:{sectionId:"sparse-attention"}},moe:{concepts:["MoE & Expert Routing"],sections:["llm-sparsity","transformer-llm-hardware"],regex:/\b(moe|mixture[- ]of[- ]experts|expert routing|expert parallel|all-to-all|router|deepseekmoe|streamep|fiddler|moe-lightning)\b/i,papersFilter:{concept:"MoE & Expert Routing"}}},Ci={gpu:{concepts:["IO-Aware / Flash Kernels","2:4 & N:M Sparsity"],sections:["gpu-kernels-and-systems","structured-nm-sparsity"],regex:/\b(gpu|cuda|tensor core|hopper|blackwell|ampere|triton|warp|wgmma|tma|cusparse|sputnik|flash|flash-llm)\b/i},asic:{concepts:["Gustavson / Row-Wise","Outer / Inner Product","SpMM / SpGEMM / SpMV"],sections:["accelerator-architectures","transformer-llm-hardware"],regex:/\b(asic|accelerator|gustavson|fiber|intersection|merger|systolic|dataflow|sparch|gamma|extensor|segfold|eie|scnn|datapath)\b/i},pim:{concepts:["PIM & Near-Memory"],sections:["pim-analog-fpga-neuromorphic","transformer-llm-hardware"],regex:/\b(pim|pnm|near-memory|in-memory|hbm-pim|cxl|dram|bank|crossbar|reram|cim|attacc|neupims|spacea)\b/i},fpga:{concepts:["FPGA & Reconfigurable"],sections:["pim-analog-fpga-neuromorphic","gnn-and-graph"],regex:/\b(fpga|versal|hls|bit-serial|bram|dsp|reconfigurable|cgra|sextans|graphlily|bank-balanced|overlay)\b/i}},Ai={decode:{concepts:["KV-Cache & Eviction","Activation & Dynamic Sparsity","MoE & Expert Routing"],sections:["llm-sparsity","transformer-llm-hardware"],regex:/\b(decode|decoding|inference|kv[- ]cache|gemv|spmv|batch[- ]1|memory[- ]bound|serving|llm)\b/i},prefill:{concepts:["Native Sparse Attention","IO-Aware / Flash Kernels"],sections:["sparse-attention","transformer-llm-hardware"],regex:/\b(prefill|long[- ]context|attention|128k|flash|score|token|sequence|transformer)\b/i},gnn:{concepts:["GNN & Graph Topology","SpMM / SpGEMM / SpMV"],sections:["gnn-and-graph","accelerator-architectures"],regex:/\b(gnn|graph|adjacency|power[- ]law|spmm|spgemm|neighbor|aggregat|irregular)\b/i},train:{concepts:["Lottery Tickets & Scaling","2:4 & N:M Sparsity"],sections:["why-sparsity-works","structured-nm-sparsity","accelerator-architectures"],regex:/\b(train|training|pretrain|backward|gradient|gemm|rigl|sparse-to-sparse|sr-ste|ste|fine-tun|transposable)\b/i}},Ii=new Set(["Library","List","Blog","Course","Dataset","Book","Microsoft","NVIDIA","Meta"]);function Li(e,n,a,p,c=8){const h=vn[n],l=Ci[a],g=Ai[p],u=[];for(const i of e){if(i.sectionId==="resources"||Ii.has(i.venueBase))continue;const v=`${i.label} ${i.contribution} ${i.subsection}`;let t=0,D=0,z=0;h.sections.includes(i.sectionId)&&(t+=3);for(const T of h.concepts)i.concepts.includes(T)&&(t+=4.5);h.regex.test(v)&&(t+=4),l.sections.includes(i.sectionId)&&(D+=2.5);for(const T of l.concepts)i.concepts.includes(T)&&(D+=4);l.regex.test(v)&&(D+=3.5),g.sections.includes(i.sectionId)&&(z+=2);for(const T of g.concepts)i.concepts.includes(T)&&(z+=3);g.regex.test(v)&&(z+=2.5);const ae=(t>0?1:0)+(D>0?1:0)+(z>0?1:0);let X=t*1.4+D*1.15+z*.95+(ae===3?5:ae===2?1.5:0);i.isFrontier&&(X+=.6),i.hasCode&&(X+=.4),n==="nm24"&&i.tags.includes("STC")&&(X+=3.5),a==="asic"&&i.tags.includes("HW")&&(X+=2),n==="unstructured"&&a==="gpu"&&/\b(flash-llm|coruscant|sputnik|marlin|uni-stc|unstructured)\b/i.test(v)&&(X+=5),n==="nm24"&&p==="train"&&/\b(sr-ste|transposable|bi-directional|dominosearch|training|pretrain)\b/i.test(v)&&(X+=5),u.push({entry:i,score:X,dimsHit:ae})}return u.sort((i,v)=>v.score-i.score||(v.entry.year||0)-(i.entry.year||0)),u.slice(0,c).map(i=>i.entry)}const Ei=[{id:"foundations",code:"TRACK 01",title:"Start Here: 5 Essential Foundations",short:"01 Foundations",tagline:"Shared vocabulary across ML pruning, sparse microarchitecture, and analytical modeling.",accent:"amber",items:[{match:{arxivId:"1703.09039",title:"Efficient Processing of Deep Neural Networks: A Tutorial"},why:"Establishes the dataflow vocabulary (WS/OS/RS, data reuse, energy per memory hop) that every sparse accelerator paper assumes you speak."},{match:{arxivId:"2102.00554",shortName:"Sparsity in Deep Learning"},why:"Unifies the ML side — pruning criteria, sparse training schedules, and ephemeral vs. model sparsity — before you read a single silicon paper."},{match:{arxivId:"2007.00864",title:"Hardware Acceleration of Sparse and Irregular Tensor Computations"},why:"Bridges the ML survey straight into microarchitecture by decomposing sparse accelerators into encoding, extraction, load balancing, and dataflow."},{match:{arxivId:"2205.05826",shortName:"Sparseloop"},why:"Gives you an analytical framework to separate format overhead, zero-gating, and zero-skipping before writing RTL or CUDA kernels."},{match:{shortName:"Sparse Tensor Accelerators",venue:"Tutorial"},why:"Hands-on ISCA'21 tutorial introducing the fibertree abstraction so you can read any modern sparse format or compiler paper fluently."}]},{id:"silicon",code:"TRACK 02",title:"Silicon & Dataflow Architect",short:"02 Silicon & Dataflow",tagline:"Eight milestones from CSC zero-skipping SRAM engines to ISCA'26 dynamic segment dataflows.",accent:"orange",items:[{match:{shortName:"EIE",arxivId:"1602.01528"},why:"The starting pistol for sparse DNN silicon: CSC-compressed SRAM weights paired with leading-nonzero detection to skip dual-sided zeros."},{match:{shortName:"SCNN",arxivId:"1708.04485"},why:"Moves from FC SpMV to dual-sided sparse convolution via a Cartesian-product PE array — exposing the scatter-crossbar bottleneck that haunts later chips."},{match:{shortName:"ExTensor",venue:"MICRO"},why:"Generalizes beyond CNNs to arbitrary sparse tensor algebra using hierarchical coordinate-space intersection units that prune empty tiles before DRAM."},{match:{shortName:"SpArch",arxivId:"2002.08947"},why:"Attacks outer-product SpGEMM's partial-matrix DRAM explosion with matrix condensing, high-radix merge trees, and Huffman-scheduled merges."},{match:{shortName:"Gamma",venue:"ASPLOS"},why:"Pivots to Gustavson's row-wise dataflow backed by FiberCache, trading outer-product output traffic for explicitly managed input fiber streaming."},{match:{shortName:"TeAAL",arxivId:"2304.07931"},why:"Formalizes everything from EIE to Gamma into one declarative Einsum-plus-mapping language that lowers straight to fibertree simulation."},{match:{shortName:"Coruscant",venue:"MICRO"},why:"Brings unstructured sparsity onto GPU Sparse Tensor Cores by co-designing on-chip bitmap decompression with a hardware bitmap decoder."},{match:{shortName:"SegFold",venue:"ISCA"},why:"Frontier ISCA'26 segment dataflow: remaps partially folded outputs across a local reuse window to break static-tiling load imbalance."}]},{id:"attention",code:"TRACK 03",title:"Sparse Attention & Long-Context Frontier",short:"03 Sparse Attention",tagline:"How attention evolved from fixed O(n√n) masks to IO-aware kernels and natively trained frontier sparsity.",accent:"teal",items:[{match:{shortName:"Sparse Transformer",arxivId:"1904.10509"},why:"Introduces factorized strided and fixed attention masks, cutting quadratic attention to O(n√n) and launching the entire sparse-attention line."},{match:{shortName:"FlashAttention",arxivId:"2205.14135"},why:"Sets the IO-aware dense floor every sparse kernel must beat: tiled SRAM online softmax makes unaligned sparsity slower than exact dense attention."},{match:{shortName:"Quest",arxivId:"2406.10774"},why:"Solves query-aware long-context decode by tracking per-page min/max key bounds and loading only top-scoring KV pages from HBM."},{match:{shortName:"MInference",arxivId:"2407.02490"},why:"Profiles heads offline into A-shape, vertical-slash, and block-sparse motifs, then synthesizes dynamic sparse masks online for 128K–1M prefill."},{match:{shortName:"NSA",arxivId:"2502.11089"},why:"Stops bolting sparsity on post-hoc: DeepSeek's Native Sparse Attention co-trains compressed, selected, and sliding branches matched to GQA Tensor Core tiles."},{match:{shortName:"DSA",arxivId:"2512.02556"},why:"DeepSeek-V3.2 pairs a cheap lightning indexer with fine-grained top-k token selection feeding MLA, installed cleanly via continued training."},{match:{shortName:"FlashAttention-4",arxivId:"2603.05451"},why:"Shows where the dense kernel floor moved on Blackwell: async MMA, TMEM, 2-CTA backward tiles, and FMA-emulated exp raise the bar again."},{match:{shortName:"MSA2",arxivId:"2612.07395"},why:"Frontier late-2026 co-design: exponential-free Max-Max block indexing, shared-KV MQA, and pre-MoE lookahead hide sparse indexing latency at scale."}]},{id:"llm-moe",code:"TRACK 04",title:"LLM Pruning, KV-Cache & MoE Systems",short:"04 LLM, KV & MoE",tagline:"From one-shot weight pruning to KV eviction, routing-aware compression, and barrier-free MoE serving.",accent:"coral",items:[{match:{shortName:"SparseGPT",arxivId:"2301.00774"},why:"Proves 175B-scale LLMs prune to 50% (including 2:4) in one shot without retraining via amortized inverse-Hessian column updates."},{match:{shortName:"Wanda",arxivId:"2306.11695"},why:"Drops the Hessian completely: scaling weight magnitude by input activation norm per output row matches SparseGPT with zero weight updates."},{match:{shortName:"H2O",arxivId:"2306.14048"},why:"Shifts attention from weights to the real serving wall — KV cache — showing a tiny heavy-hitter set plus a recent window retains generation quality."},{match:{shortName:"StreamingLLM",arxivId:"2309.17453"},why:'Explains why rolling eviction collapses unless the initial "attention sink" tokens stay pinned, unlocking bounded-memory infinite streaming.'},{match:{shortName:"DeepSeekMoE",arxivId:"2401.06066"},why:"Establishes coarse dynamic sparsity as the frontier architecture via fine-grained expert segmentation paired with always-on shared experts."},{match:{shortName:"ThinKV",arxivId:"2510.01290"},why:"Assigns token precision and progressive eviction per chain-of-thought phase on reasoning LLMs, extending PagedAttention to reclaim slots."},{match:{shortName:"MoEZip",arxivId:"2610.30206"},why:"Couples attention scores with Fisher routing sensitivity so KV-cache eviction never perturbs downstream MoE expert selection."},{match:{shortName:"StreamEP",venue:"SOSP"},why:"Attacks MoE's biggest systems bottleneck — collective barriers and straggler experts — using per-layer token queues for barrier-free decoding."}]}];function sn(e,n){if(n.arxivId){const a=e.find(p=>p.arxivId===n.arxivId);if(a)return a}if(n.shortName){const a=n.shortName.toLowerCase(),p=e.filter(c=>(c.shortName||"").toLowerCase()===a);if(p.length===1)return p[0];if(p.length>1&&n.venue){const c=n.venue.toLowerCase(),h=p.find(l=>(l.venue||"").toLowerCase().includes(c));if(h)return h}if(p.length>0)return p[0]}if(n.title){const a=n.title.toLowerCase(),p=e.find(c=>c.label.toLowerCase().includes(a));if(p)return p}return null}const Ti={"Unstructured weight":{filter:{concept:"Post-Training Pruning"},accent:"#fb7185"},"N:M semi-structured":{filter:{concept:"2:4 & N:M Sparsity"},accent:"#f97316"},"Block / tile":{filter:{sectionId:"structured-nm-sparsity",subsectionSlug:"structured-nm-sparsity--block-sparsity-and-coarse-structure"},accent:"#f59e0b"},"Structured (channel / head / layer)":{filter:{sectionId:"structured-nm-sparsity",subsectionSlug:"structured-nm-sparsity--structured-pruning-channel-filter-head-layer"},accent:"#eab308"},"Activation (ReLU-induced)":{filter:{concept:"Activation & Dynamic Sparsity"},accent:"#38bdf8"},"Attention map":{filter:{sectionId:"sparse-attention"},accent:"#14b8a6"},"KV cache":{filter:{concept:"KV-Cache & Eviction"},accent:"#0ea5e9"},"Expert routing (MoE)":{filter:{concept:"MoE & Expert Routing"},accent:"#f43f5e"},Gradient:{filter:{query:"gradient"},accent:"#94a3b8"},"Embedding lookup":{filter:{concept:"Embeddings & Recommenders"},accent:"#d97706"},"Graph adjacency":{filter:{sectionId:"gnn-and-graph"},accent:"#84cc16"},"Input data":{filter:{sectionId:"gpu-kernels-and-systems",subsectionSlug:"gpu-kernels-and-systems--sparse-convolution-for-3d-and-point-clouds"},accent:"#38bdf8"}},Fi={"Fine-grained|static":{tag:"OFF-DIAGONAL · FORMAT & MUX",label:"Fine-Grained × Static",tone:"amber",filter:{concept:"2:4 & N:M Sparsity"}},"Fine-grained|dynamic":{tag:"HARDEST · RUNTIME PREDICTOR",label:"Fine-Grained × Dynamic",tone:"coral",filter:{concept:"Activation & Dynamic Sparsity"}},"Coarse-grained|static":{tag:"FREE · SMALLER DENSE",label:"Coarse-Grained × Static",tone:"teal",filter:{sectionId:"structured-nm-sparsity",subsectionSlug:"structured-nm-sparsity--structured-pruning-channel-filter-head-layer"}},"Coarse-grained|dynamic":{tag:"OFF-DIAGONAL · SCHEDULING & EP",label:"Coarse-Grained × Dynamic",tone:"sky",filter:{concept:"MoE & Expert Routing"}}};function yn(e){let n=e>>>0;return function(){n|=0,n=n+1831565813|0;let p=Math.imul(n^n>>>15,1|n);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296}}function ss(e){const n=.2+e()*1.4,a=e()<.42?-1:1;return Number((a*n).toFixed(2))}function ba(e,n,a){const p=yn(a),c=Math.max(.02,Math.min(1,1-n/100)),h=new Array(64).fill(0);if(e==="unstructured"){const l=Math.max(1,Math.round(64*c)),g=Array.from({length:64},(u,i)=>i);for(let u=g.length-1;u>0;u-=1){const i=Math.floor(p()*(u+1));[g[u],g[i]]=[g[i],g[u]]}for(let u=0;u<l;u+=1)h[g[u]]=ss(p)}else if(e==="nm24"){const l=n<50?Math.min(4,Math.max(2,Math.round(4*c))):n<=62?2:n<=84?1:0;for(let g=0;g<8;g+=1)for(let u=0;u<2;u+=1){const i=g*8+u*4,v=[0,1,2,3];for(let D=3;D>0;D-=1){const z=Math.floor(p()*(D+1));[v[D],v[z]]=[v[z],v[D]]}let t=l;if(n>=50&&n>62){const D=4*c;t=Math.min(2,Math.floor(D)+(p()<D-Math.floor(D)?1:0))}else if(n<50){const D=4*c;t=Math.min(4,Math.floor(D)+(p()<D-Math.floor(D)?1:0))}for(let D=0;D<t;D+=1)h[i+v[D]]=ss(p)}}else if(e==="block"){const l=Math.max(1,Math.min(16,Math.round(16*c))),g=Array.from({length:16},(u,i)=>i);for(let u=15;u>0;u-=1){const i=Math.floor(p()*(u+1));[g[u],g[i]]=[g[i],g[u]]}for(let u=0;u<l;u+=1){const i=g[u],v=Math.floor(i/4)*2,t=i%4*2;for(let D=0;D<2;D+=1)for(let z=0;z<2;z+=1)h[(v+D)*8+(t+z)]=ss(p)}}else if(e==="activation"){const l=new Set,g=Math.max(1,Math.min(8,Math.round(8*Math.pow(c,.55)))),u=[0,1,2,3,4,5,6,7];for(let i=7;i>0;i-=1){const v=Math.floor(p()*(i+1));[u[i],u[v]]=[u[v],u[i]]}for(let i=0;i<g;i+=1)l.add(u[i]);for(let i=0;i<8;i+=1)for(let v=0;v<8;v+=1){const t=l.has(v)?Math.min(.95,c/(g/8)):c*.12;p()<t&&(h[i*8+v]=Number((.15+p()*1.6).toFixed(2)))}}else if(e==="attention"){const l=[];for(let v=0;v<8;v+=1)for(let t=0;t<8;t+=1)t>v?h[v*8+t]=null:l.push([v,t]);const g=Math.max(8,Math.min(36,Math.round(36*c)));let u=0;for(let v=0;v<8;v+=1)h[v*8+v]=Number((.45+p()*.5).toFixed(2)),u+=1;if(u<g)for(let v=1;v<8&&u<g;v+=1)h[v*8+0]=Number((.35+p()*.45).toFixed(2)),u+=1;const i=l.filter(([v,t])=>h[v*8+t]===0);i.sort((v,t)=>(v[0]-v[1]===1?-1:1)-(t[0]-t[1]===1?-1:1)||p()-.5);for(let v=0;v<i.length&&u<g;v+=1){const[t,D]=i[v];h[t*8+D]=Number((.12+p()*.6).toFixed(2)),u+=1}}else if(e==="moe"){const l=Math.max(1,Math.min(8,Math.round(8*c))),g=[.7,1.55,.9,.65,1.45,1.05,.8,.95];for(let u=0;u<8;u+=1){const i=g.map((t,D)=>({eIdx:D,score:t*(.45+p())}));i.sort((t,D)=>D.score-t.score);let v=0;for(let t=0;t<l;t+=1)v+=i[t].score;for(let t=0;t<l;t+=1)h[u*8+i[t].eIdx]=Number((i[t].score/v).toFixed(2))}}return h}function Re(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function nn(e){return Re(e).replace(/\*([^*]+)\*/g,"<em>$1</em>")}function Bi(e,n,a,{onInspect:p,onToast:c}={}){const h=(n==null?void 0:n.entries)||[],l=(n==null?void 0:n.taxonomy)||{whereZerosLive:[],whenYouFindOut:[],threeClaims:[]},g=Ei.map(b=>({...b,milestones:b.items.map((J,ge)=>{const Me=sn(h,J.match);return Me?{step:ge+1,entry:Me,why:J.why}:null}).filter(Boolean)})),u=sn(h,{arxivId:"1803.03635",shortName:"LTH"}),i={activeSubtab:"roofline",sparsity:75,pattern:"unstructured",regime:"decode",silicon:"gpu",matrixSeed:42,matrixCells:null,matrixManuallyEdited:!1,trackFilter:"all"};i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),e.innerHTML=`
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-header-copy">
          <span class="lab-eyebrow mono">DESIGN LAB · ENGINEERING SIMULATOR &amp; CURRICULUM</span>
          <h2 class="lab-title">Sparsity Engineering &amp; Learning Studio</h2>
        </div>
        <div class="lab-subtabs" role="tablist" aria-label="Design Lab modules">
          <button type="button" class="lab-subtab is-active" role="tab" aria-selected="true" data-subtab="roofline">
            <span class="lab-subtab-num mono">01</span>
            <span>Roofline &amp; Compression</span>
          </button>
          <button type="button" class="lab-subtab" role="tab" aria-selected="false" data-subtab="tracks">
            <span class="lab-subtab-num mono">02</span>
            <span>Guided Curricula</span>
            <span class="lab-subtab-pill mono" data-lab-mastery-pill>0/29</span>
          </button>
          <button type="button" class="lab-subtab" role="tab" aria-selected="false" data-subtab="taxonomy">
            <span class="lab-subtab-num mono">03</span>
            <span>Taxonomy &amp; Lotteries</span>
          </button>
        </div>
      </div>

      <!-- SUB-TAB 1: ROOFLINE & COMPRESSION SIMULATOR -->
      <div class="lab-panel is-active" data-panel="roofline" role="tabpanel">
        <div class="lab-presets-bar">
          <span class="lab-presets-label mono">PRESETS</span>
          <div class="lab-presets-list">
            ${an.map(b=>`
              <button type="button" class="lab-preset-btn mono" data-preset="${b.id}">${Re(b.label)}</button>
            `).join("")}
          </div>
        </div>

        <div class="lab-sim-grid">
          <!-- LEFT CONTROL DECK -->
          <aside class="lab-controls">
            <div class="lab-ctrl-block lab-slider-block">
              <div class="lab-ctrl-head">
                <label class="lab-ctrl-label" for="labSparsitySlider">Sparsity Ratio</label>
                <div class="lab-sparsity-readout mono" data-sparsity-readout>75%</div>
              </div>
              <input
                type="range"
                id="labSparsitySlider"
                class="lab-slider"
                min="0"
                max="98"
                step="1"
                value="${i.sparsity}"
                aria-label="Sparsity ratio percentage"
              />
              <div class="lab-slider-scale mono">
                <span>0% Dense</span>
                <span class="lab-scale-mark">50% (2:4)</span>
                <span>98% Extreme</span>
              </div>
              <div class="lab-nm24-notice" data-nm24-notice hidden></div>
            </div>

            <div class="lab-ctrl-block">
              <div class="lab-ctrl-head">
                <span class="lab-ctrl-label">Sparsity Pattern</span>
                <span class="lab-ctrl-hint mono">6 FORMATS</span>
              </div>
              <div class="lab-pattern-grid" data-pattern-group>
                ${hn.map(b=>`
                  <button type="button" class="lab-choice-card ${b.id===i.pattern?"is-active":""}" data-pattern="${b.id}">
                    <div class="lab-choice-top">
                      <strong>${Re(b.short)}</strong>
                      <span class="lab-choice-tag mono">${Re(b.tag)}</span>
                    </div>
                    <span class="lab-choice-desc">${Re(b.desc)}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="lab-ctrl-block">
              <div class="lab-ctrl-head">
                <span class="lab-ctrl-label">Workload Regime</span>
                <span class="lab-ctrl-hint mono">ARITHMETIC INTENSITY</span>
              </div>
              <div class="lab-option-grid" data-regime-group>
                ${mn.map(b=>`
                  <button type="button" class="lab-option-btn ${b.id===i.regime?"is-active":""}" data-regime="${b.id}">
                    <span class="lab-option-title">${Re(b.short)}</span>
                    <span class="lab-option-meta mono">${Re(b.aiLabel)}</span>
                    <span class="lab-option-sub">${Re(b.desc)}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="lab-ctrl-block">
              <div class="lab-ctrl-head">
                <span class="lab-ctrl-label">Target Silicon</span>
                <span class="lab-ctrl-hint mono">ROOFLINE ENVELOPE</span>
              </div>
              <div class="lab-option-grid" data-silicon-group>
                ${un.map(b=>`
                  <button type="button" class="lab-option-btn ${b.id===i.silicon?"is-active":""}" data-silicon="${b.id}">
                    <span class="lab-option-title">${Re(b.short)}</span>
                    <span class="lab-option-meta mono">${Re(b.badge)}</span>
                    <span class="lab-option-sub">${Re(b.spec)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </aside>

          <!-- MAIN ANALYTICAL STAGE -->
          <div class="lab-visuals">
            <!-- 4-KPI Readout Strip -->
            <div class="lab-kpi-strip" data-kpi-strip></div>

            <!-- Live D3 Log-Log Roofline Stage -->
            <div class="lab-card roofline-card">
              <div class="lab-card-head">
                <div>
                  <h3 class="lab-card-title">Log-Log Architectural Roofline</h3>
                  <p class="lab-card-sub" data-roofline-subtitle></p>
                </div>
                <div class="rf-hud mono" data-rf-cursor>Hover plot for (AI, TFLOP/s)</div>
              </div>
              <div class="roofline-stage">
                <svg class="roofline-svg" viewBox="0 0 680 340" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Interactive log-log roofline plot comparing dense baseline against sparse execution"></svg>
                <div class="rf-tooltip mono" data-rf-tooltip hidden></div>
              </div>
              <div class="rf-legend mono">
                <span class="rf-leg-item"><i class="rf-swatch rf-swatch-bw"></i>BW Slope</span>
                <span class="rf-leg-item"><i class="rf-swatch rf-swatch-peak"></i>Dense Peak</span>
                <span class="rf-leg-item"><i class="rf-swatch rf-swatch-stc"></i>2:4 STC / Zero-Skip Roof</span>
                <span class="rf-leg-item"><i class="rf-dot rf-dot-dense"></i>Dense Baseline</span>
                <span class="rf-leg-item"><i class="rf-dot rf-dot-sparse"></i>Sparse Achieved</span>
              </div>
            </div>

            <!-- Memory Breakdown + Hardware Lottery Verdict -->
            <div class="lab-analysis-row">
              <div class="lab-card breakdown-card">
                <div class="lab-card-head">
                  <h3 class="lab-card-title">Memory Traffic &amp; Overhead Decomposition</h3>
                  <span class="lab-card-badge mono" data-traffic-badge></span>
                </div>
                <div class="breakdown-bar" data-breakdown-bar></div>
                <div class="breakdown-legend mono" data-breakdown-legend></div>
              </div>

              <div class="verdict-box" data-verdict-box></div>
            </div>

            <!-- Interactive 8x8 Hardware Compression Cell Grid -->
            <div class="lab-card matrix-lab" data-matrix-lab>
              <div class="lab-card-head">
                <div>
                  <h3 class="lab-card-title">Interactive 8×8 Hardware Compression Cell Lab</h3>
                  <p class="lab-card-sub" data-matrix-sub>Click any cell to toggle nonzeros and inspect the physical memory layout in real time.</p>
                </div>
                <div class="matrix-actions">
                  <button type="button" class="lab-mini-btn mono" data-matrix-resample>Re-sample</button>
                  <button type="button" class="lab-mini-btn mono" data-matrix-sync>Sync Slider</button>
                </div>
              </div>
              <div class="matrix-lab-body">
                <div class="matrix-grid-pane">
                  <div class="matrix-axis-top mono" data-matrix-col-labels></div>
                  <div class="matrix-grid-shell">
                    <div class="matrix-axis-left mono" data-matrix-row-labels></div>
                    <div class="matrix-grid" data-matrix-grid role="grid" aria-label="Interactive 8 by 8 sparse matrix"></div>
                  </div>
                  <div class="matrix-grid-foot mono" data-matrix-foot></div>
                </div>
                <div class="matrix-encoded-pane" data-matrix-encoded></div>
              </div>
            </div>

            <!-- Matched Real Papers for This Exact Design Point -->
            <div class="lab-card lab-matched-papers">
              <div class="lab-card-head">
                <div>
                  <h3 class="lab-card-title">Matched Papers for This Design Point</h3>
                  <p class="lab-card-sub" data-matched-sub></p>
                </div>
                <button type="button" class="lab-mini-btn mono" data-open-matched-papers>Open Slice in Papers →</button>
              </div>
              <div class="matched-papers-grid" data-matched-grid></div>
            </div>
          </div>
        </div>
      </div>

      <!-- SUB-TAB 2: GUIDED LEARNING CURRICULA -->
      <div class="lab-panel" data-panel="tracks" role="tabpanel" hidden>
        <div class="tracks-shell" data-tracks-shell></div>
      </div>

      <!-- SUB-TAB 3: INTERACTIVE SPARSITY TAXONOMY & TWO LOTTERIES -->
      <div class="lab-panel" data-panel="taxonomy" role="tabpanel" hidden>
        <div class="taxonomy-shell" data-taxonomy-shell></div>
      </div>
    </div>
  `;const v=e.querySelector("#labSparsitySlider"),t=e.querySelector("[data-sparsity-readout]"),D=e.querySelector("[data-nm24-notice]"),z=e.querySelector("[data-kpi-strip]"),ae=e.querySelector("[data-roofline-subtitle]"),X=e.querySelector(".roofline-svg"),T=e.querySelector("[data-rf-tooltip]"),k=e.querySelector("[data-rf-cursor]"),A=e.querySelector("[data-traffic-badge]"),$=e.querySelector("[data-breakdown-bar]"),L=e.querySelector("[data-breakdown-legend]"),V=e.querySelector("[data-verdict-box]"),m=e.querySelector("[data-matrix-sub]"),q=e.querySelector("[data-matrix-col-labels]"),N=e.querySelector("[data-matrix-row-labels]"),G=e.querySelector("[data-matrix-grid]"),R=e.querySelector("[data-matrix-foot]"),ie=e.querySelector("[data-matrix-encoded]"),de=e.querySelector("[data-matched-sub]"),B=e.querySelector("[data-matched-grid]"),j=e.querySelector("[data-tracks-shell]"),se=e.querySelector("[data-taxonomy-shell]"),E=e.querySelector("[data-lab-mastery-pill]");function be(b){const J=Tt(X);J.selectAll("*").remove();const ge=680,Me=340,f={top:24,right:24,bottom:44,left:58},Se=ge-f.left-f.right,Ce=Me-f.top-f.bottom,Ae=.25,ve=1024,Ue=.5,Qe=2048,ee=_s().base(2).domain([Ae,ve]).range([f.left,ge-f.right]),Y=_s().base(2).domain([Ue,Qe]).range([Me-f.bottom,f.top]),je=fe=>ee(Math.max(Ae*1.02,Math.min(ve*.98,fe))),Fe=fe=>Y(Math.max(Ue*1.04,Math.min(Qe*.96,fe))),We=J.append("defs"),Ve=We.append("linearGradient").attr("id","rfEnvGrad").attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");Ve.append("stop").attr("offset","0%").attr("stop-color","var(--teal)").attr("stop-opacity",.14),Ve.append("stop").attr("offset","100%").attr("stop-color","var(--teal)").attr("stop-opacity",.01);const Oe=[{id:"rfArrowWin",color:"var(--teal)"},{id:"rfArrowLoss",color:"var(--coral)"},{id:"rfArrowNeutral",color:"var(--amber)"}];for(const fe of Oe)We.append("marker").attr("id",fe.id).attr("viewBox","0 0 10 10").attr("refX",8).attr("refY",5).attr("markerWidth",6.5).attr("markerHeight",6.5).attr("orient","auto-start-reverse").append("path").attr("d","M 1 1.5 L 8.5 5 L 1 8.5 z").attr("fill",fe.color);We.append("clipPath").attr("id","rfPlotClip").append("rect").attr("x",f.left).attr("y",f.top).attr("width",Se).attr("height",Ce);const pe=[.25,1,4,16,64,256,1024],o=[.5,2,8,32,128,512,2048],S=J.append("g").attr("class","rf-grid");S.selectAll(".rf-grid-x").data(pe).join("line").attr("class","rf-grid-line").attr("x1",fe=>ee(fe)).attr("x2",fe=>ee(fe)).attr("y1",f.top).attr("y2",Me-f.bottom),S.selectAll(".rf-grid-y").data(o).join("line").attr("class","rf-grid-line").attr("x1",f.left).attr("x2",ge-f.right).attr("y1",fe=>Y(fe)).attr("y2",fe=>Y(fe));const d=J.append("g").attr("clip-path","url(#rfPlotClip)"),s=b.sil,r=s.peak/s.bw,x=Math.max(Ae,Ue/s.bw),_=[[ee(x),Y(Math.max(Ue,s.bw*x))],[ee(r),Y(s.peak)],[ee(ve),Y(s.peak)],[ee(ve),Y(Ue)],[ee(x),Y(Ue)]];if(d.append("polygon").attr("class","rf-envelope").attr("points",_.map(fe=>fe.join(",")).join(" ")).attr("fill","url(#rfEnvGrad)"),b.stcActive){const fe=s.stcPeak/s.bw,H=[[ee(r),Y(s.peak)],[ee(Math.min(ve,fe)),Y(Math.min(Qe,s.stcPeak))],[ee(ve),Y(Math.min(Qe,s.stcPeak))],[ee(ve),Y(s.peak)]];d.append("polygon").attr("class","rf-stc-band").attr("points",H.map(le=>le.join(",")).join(" ")),d.append("line").attr("class","rf-bw-roof rf-bw-stc-ext").attr("x1",ee(r)).attr("y1",Y(s.peak)).attr("x2",ee(Math.min(ve,fe))).attr("y2",Y(Math.min(Qe,s.stcPeak))),d.append("line").attr("class","rf-stc-roof").attr("x1",ee(Math.min(ve,fe))).attr("y1",Y(Math.min(Qe,s.stcPeak))).attr("x2",ee(ve)).attr("y2",Y(Math.min(Qe,s.stcPeak))),d.append("text").attr("class","rf-roof-label rf-roof-label-stc mono").attr("x",ge-f.right-6).attr("y",Math.max(f.top+13,Y(Math.min(Qe,s.stcPeak))-6)).attr("text-anchor","end").text(`2:4 STC Roof · ${s.stcPeak} TFLOP/s`)}else if(b.sparsePerf>s.peak*1.03){const fe=Math.min(Qe*.92,b.compCeilingEff),H=fe/s.bw;d.append("line").attr("class","rf-skip-roof").attr("x1",ee(Math.max(Ae,Math.min(ve,H)))).attr("y1",Y(fe)).attr("x2",ee(ve)).attr("y2",Y(fe)),d.append("text").attr("class","rf-roof-label rf-roof-label-skip mono").attr("x",ge-f.right-6).attr("y",Math.max(f.top+13,Y(fe)-6)).attr("text-anchor","end").text(`Zero-Skip Eff. Ceiling · ${Math.round(fe)} TFLOP/s`)}const C=Math.min(ve,(b.stcActive?s.stcPeak:s.peak)/s.bw);d.append("line").attr("class","rf-bw-roof").attr("x1",ee(x)).attr("y1",Y(Math.max(Ue,s.bw*x))).attr("x2",ee(r)).attr("y2",Y(s.peak));const ce=Math.min(r*.45,Math.max(x*3.5,Math.sqrt(Math.max(8,x*6)*Math.min(r,180)))),ye=s.bw*ce,Le=ee(x),ke=Y(Math.max(Ue,s.bw*x)),Z=ee(r),he=Y(s.peak),He=Math.atan2(he-ke,Z-Le)*180/Math.PI;d.append("text").attr("class","rf-roof-label rf-roof-label-bw mono").attr("transform",`translate(${ee(ce)}, ${Y(ye)-10}) rotate(${He.toFixed(1)})`).attr("text-anchor","middle").text(s.bwLabel),d.append("line").attr("class","rf-compute-roof").attr("x1",ee(r)).attr("y1",Y(s.peak)).attr("x2",ee(ve)).attr("y2",Y(s.peak)),d.append("text").attr("class","rf-roof-label rf-roof-label-peak mono").attr("x",ge-f.right-6).attr("y",Y(s.peak)+(b.stcActive?14:-7)).attr("text-anchor","end").text(`Dense Peak · ${s.peak} TFLOP/s`);const Be=ee(r),Je=Y(s.peak);d.append("line").attr("class","rf-ridge-line").attr("x1",Be).attr("x2",Be).attr("y1",Je).attr("y2",Me-f.bottom),d.append("circle").attr("class","rf-ridge-dot").attr("cx",Be).attr("cy",Je).attr("r",3.5),d.append("text").attr("class","rf-ridge-label mono").attr("x",r>240?Be-6:Be+6).attr("y",Me-f.bottom-8).attr("text-anchor",r>240?"end":"start").text(`Ridge ${r<10?r.toFixed(1):Math.round(r)} F/B`);const Ie=je(b.denseAI),Ke=Fe(b.densePerf),_e=je(b.effectiveAI),Ge=Fe(b.sparsePerf),dt=b.speedup>=1.03?"is-win":b.speedup<=.97?"is-loss":"is-neutral",re=b.speedup>=1.03?"rfArrowWin":b.speedup<=.97?"rfArrowLoss":"rfArrowNeutral",Ee=Math.hypot(_e-Ie,Ge-Ke);if(Ee>6){const fe=(_e-Ie)/Ee,H=(Ge-Ke)/Ee,le=7,me=10,ct=Ie+fe*le,rt=Ke+H*le,vt=_e-fe*Math.min(me,Ee*.4),ft=Ge-H*Math.min(me,Ee*.4);d.append("line").attr("class",`rf-vector ${dt}`).attr("x1",ct).attr("y1",rt).attr("x2",vt).attr("y2",ft).attr("marker-end",`url(#${re})`);const Lt=(Ie+_e)/2,yt=Math.min(Ke,Ge),Nt=`${b.speedup.toFixed(2)}×`,Kt=Nt.length*7.2+14,ua=yt-30>f.top+14,Ta=Math.max(f.left+Kt/2+6,Math.min(ge-f.right-Kt/2-6,Lt)),Fa=ua?yt-26:Math.min(Me-f.bottom-14,Math.max(Ke,Ge)+28),Ba=d.append("g").attr("class",`rf-delta-pill ${dt}`);Ba.append("rect").attr("x",Ta-Kt/2).attr("y",Fa-10).attr("width",Kt).attr("height",19).attr("rx",4),Ba.append("text").attr("class","mono").attr("x",Ta).attr("y",Fa+3.5).attr("text-anchor","middle").text(Nt)}const De=d.append("g").attr("class","rf-point rf-point-dense");De.append("circle").attr("class","rf-point-halo").attr("cx",Ie).attr("cy",Ke).attr("r",10),De.append("circle").attr("class","rf-point-core").attr("cx",Ie).attr("cy",Ke).attr("r",5.5);const tt=Math.hypot(_e-Ie,Ge-Ke)<95,ut=Ie<=_e&&Ie>f.left+102||Ie>ge-f.right-105?"end":"start",wt=ut==="end"?-12:12,$t=tt?Ke>=Ge?15:4:Ke>Ge?15:-10;De.append("text").attr("class","rf-point-label mono").attr("x",Ie+wt).attr("y",Math.max(f.top+14,Math.min(Me-f.bottom-6,Ke+$t))).attr("text-anchor",ut).text(`Dense (${K(b.densePerf)})`);const Mt=d.append("g").attr("class",`rf-point rf-point-sparse ${dt}`);Mt.append("circle").attr("class","rf-point-halo").attr("cx",_e).attr("cy",Ge).attr("r",13),Mt.append("circle").attr("class","rf-point-core").attr("cx",_e).attr("cy",Ge).attr("r",6.5);const U=_e>=Ie&&_e<ge-f.right-110?"start":_e>ge-f.right-110?"end":"start",ne=U==="end"?-12:12,ot=tt?Ge<=Ke?-4:16:Ge<=Ke?-11:16;Mt.append("text").attr("class",`rf-point-label rf-point-label-sparse mono ${dt}`).attr("x",_e+ne).attr("y",Math.max(f.top+14,Math.min(Me-f.bottom-6,Ge+ot))).attr("text-anchor",U).text(`Sparse (${K(b.sparsePerf)})`);const ht=Cs(ee).tickValues(pe).tickFormat(fe=>fe<1?fe.toFixed(2):String(fe)),Bt=cn(Y).tickValues(o).tickFormat(fe=>fe<1?fe.toFixed(1):String(fe));J.append("g").attr("class","rf-axis rf-axis-x mono").attr("transform",`translate(0, ${Me-f.bottom})`).call(ht),J.append("g").attr("class","rf-axis rf-axis-y mono").attr("transform",`translate(${f.left}, 0)`).call(Bt),J.append("text").attr("class","rf-axis-title mono").attr("x",f.left+Se/2).attr("y",Me-7).attr("text-anchor","middle").text("Effective Arithmetic Intensity (FLOP / Byte)"),J.append("text").attr("class","rf-axis-title mono").attr("transform",`translate(15, ${f.top+Ce/2}) rotate(-90)`).attr("text-anchor","middle").text("Attainable Performance (Dense-Equiv. TFLOP/s)");const bt=d.append("g").attr("class","rf-crosshair").style("display","none"),It=bt.append("line").attr("y1",f.top).attr("y2",Me-f.bottom),zt=bt.append("line").attr("x1",f.left).attr("x2",ge-f.right),W=[{cx:Ie,cy:Ke,title:"Dense Baseline",lines:[`AI: ${b.denseAI.toFixed(1)} FLOP/Byte`,`Perf: ${K(b.densePerf)} TFLOP/s`,"Traffic: 100% (no metadata)"]},{cx:_e,cy:Ge,title:`Sparse Achieved (${Ja[b.patternId].short})`,lines:[`Eff. AI: ${b.effectiveAI.toFixed(1)} FLOP/Byte`,`Eff. Perf: ${K(b.sparsePerf)} TFLOP/s`,`Speedup: ${b.speedup.toFixed(2)}× · ${b.bottleneck}`]},{cx:Be,cy:Je,title:`${s.short} Dense Ridge`,lines:[`Ridge AI: ${r.toFixed(1)} FLOP/Byte`,`Peak: ${s.peak} TFLOP/s · BW: ${s.bw} TB/s`,C>r?`2:4 STC Ridge: ${(s.stcPeak/s.bw).toFixed(1)} FLOP/B`:"Left = Memory · Right = Compute"]}];J.append("rect").attr("class","rf-overlay").attr("x",f.left).attr("y",f.top).attr("width",Se).attr("height",Ce).attr("fill","transparent").on("mousemove",fe=>{const[H,le]=ln(fe,X),me=ee.invert(H),ct=Y.invert(le);bt.style("display",null),It.attr("x1",H).attr("x2",H),zt.attr("y1",le).attr("y2",le),k.textContent=`AI ${me<10?me.toFixed(2):me.toFixed(1)} F/B · ${ct<10?ct.toFixed(2):Math.round(ct)} TFLOP/s`;let rt=null,vt=24;for(const ft of W){const Lt=Math.hypot(H-ft.cx,le-ft.cy);Lt<vt&&(vt=Lt,rt=ft)}if(rt){T.hidden=!1,T.innerHTML=`
            <strong>${Re(rt.title)}</strong>
            ${rt.lines.map(yt=>`<span>${Re(yt)}</span>`).join("")}
          `;const ft=rt.cx/ge*100,Lt=rt.cy/Me*100;T.style.left=`${Math.min(72,Math.max(8,ft+(ft>55?-26:3)))}%`,T.style.top=`${Math.min(72,Math.max(8,Lt-12))}%`}else T.hidden=!0}).on("mouseleave",()=>{bt.style("display","none"),T.hidden=!0,k.textContent="Hover plot for (AI, TFLOP/s)"})}function K(b){return b>=100?`${Math.round(b)}`:b>=10?b.toFixed(1):b.toFixed(2)}function Pe(){const b=bn(i.sparsity,i.pattern,i.regime,i.silicon),J=Mi(i.pattern,i.regime,i.silicon),ge=ki(b,J);if(t.textContent=`${i.sparsity}%`,v.value=String(i.sparsity),i.pattern==="nm24"){D.hidden=!1;const Y=i.sparsity===50;D.className=`lab-nm24-notice ${Y?"is-locked":i.sparsity<50?"is-warn":"is-over"}`,D.innerHTML=`
        <span class="mono">${Y?"2:4 STC SWEET SPOT · 50% fixed lane mux active (slide freely to test fallback/padding)":i.sparsity<50?`BELOW 50% · 2:4 mux cannot pack ${100-i.sparsity}% nonzeros → dense fallback`:"ABOVE 50% · Extra zeros pad fixed 2:4 slots without doubling STC rate again"}</span>
        ${Y?"":'<button type="button" class="lab-snap-btn mono" data-snap-50>Snap 50%</button>'}
      `}else D.hidden=!0,D.innerHTML="";e.querySelectorAll("[data-pattern]").forEach(Y=>{Y.classList.toggle("is-active",Y.dataset.pattern===i.pattern)}),e.querySelectorAll("[data-regime]").forEach(Y=>{Y.classList.toggle("is-active",Y.dataset.regime===i.regime)}),e.querySelectorAll("[data-silicon]").forEach(Y=>{Y.classList.toggle("is-active",Y.dataset.silicon===i.silicon)});const Me=b.speedup>=1.03?"is-win":b.speedup<=.97?"is-loss":"is-neutral",f=b.speedup>=1.03?"WIN":b.speedup<=.97?"SLOWER":"EVEN",Se=Math.round(b.totalTrafficFrac*100),Ce=Math.round(b.taxFrac*100);z.innerHTML=`
      <div class="lab-kpi lab-kpi-primary ${Me}">
        <span class="lab-kpi-label">Effective Wall-Clock Speedup</span>
        <div class="lab-kpi-val mono">
          <strong>${b.speedup.toFixed(2)}×</strong>
          <span class="lab-kpi-badge ${Me}">[${f}]</span>
        </div>
        <span class="lab-kpi-foot mono">${K(b.densePerf)} → ${K(b.sparsePerf)} TFLOP/s</span>
      </div>

      <div class="lab-kpi">
        <span class="lab-kpi-label">Effective Memory Traffic</span>
        <div class="lab-kpi-val mono">
          <strong>${Se}%</strong>
          <span class="lab-kpi-unit">of dense</span>
        </div>
        <span class="lab-kpi-foot mono">${b.savedFrac>0?`${Math.round(b.savedFrac*100)}% bytes saved`:`+${Math.round(b.inflationFrac*100)}% bloated`}</span>
      </div>

      <div class="lab-kpi">
        <span class="lab-kpi-label">Metadata + Predictor Tax</span>
        <div class="lab-kpi-val mono">
          <strong>${Ce}%</strong>
          <span class="lab-kpi-unit">overhead</span>
        </div>
        <span class="lab-kpi-foot mono">Idx ${Math.round(b.metaFrac*100)}% · Ovh ${Math.round(b.overheadFrac*100)}%</span>
      </div>

      <div class="lab-kpi">
        <span class="lab-kpi-label">Bottleneck Regime</span>
        <div class="lab-kpi-val lab-kpi-regime is-${b.bottleneckTone}">
          <strong>${Re(b.bottleneck)}</strong>
        </div>
        <span class="lab-kpi-foot mono">Breakeven: ${J!==null?`${J}%`:"Never on silicon"}</span>
      </div>
    `,ae.textContent=`${b.sil.name} · ${Ja[i.pattern].name} @ ${i.sparsity}% sparsity · ${b.reg.name}`,be(b);const Ae=Math.max(1,b.totalTrafficFrac),ve=b.usefulBytesFrac/Ae*100,Ue=b.metaFrac/Ae*100,Qe=b.overheadFrac/Ae*100,ee=b.savedFrac/Ae*100;A.textContent=b.inflationFrac>.005?`${Se}% OF DENSE (+${Math.round(b.inflationFrac*100)}% BLOAT)`:`${Se}% OF DENSE (${Math.round(b.savedFrac*100)}% SAVED)`,$.innerHTML=`
      <div class="breakdown-seg seg-useful" style="width:${ve.toFixed(1)}%" title="Useful Nonzero & Unsparsified Bytes: ${Math.round(b.usefulBytesFrac*100)}%"></div>
      <div class="breakdown-seg seg-meta" style="width:${Ue.toFixed(1)}%" title="Index / Metadata Tax: ${Math.round(b.metaFrac*100)}%"></div>
      <div class="breakdown-seg seg-overhead" style="width:${Qe.toFixed(1)}%" title="Predictor / Gather / Imbalance Overhead: ${Math.round(b.overheadFrac*100)}%"></div>
      ${ee>.5?`<div class="breakdown-seg seg-saved" style="width:${ee.toFixed(1)}%" title="Bytes Eliminated: ${Math.round(b.savedFrac*100)}%"></div>`:""}
    `,L.innerHTML=`
      <span class="breakdown-item"><i class="bd-dot seg-useful"></i>Useful Bytes <b>${Math.round(b.usefulBytesFrac*100)}%</b></span>
      <span class="breakdown-item"><i class="bd-dot seg-meta"></i>Index / Metadata <b>${Math.round(b.metaFrac*100)}%</b></span>
      <span class="breakdown-item"><i class="bd-dot seg-overhead"></i>Predictor / Imbalance <b>${Math.round(b.overheadFrac*100)}%</b></span>
      <span class="breakdown-item"><i class="bd-dot seg-saved"></i>Eliminated <b>${Math.round(b.savedFrac*100)}%</b></span>
    `,V.className=`verdict-box is-${ge.status}`,V.innerHTML=`
      <div class="verdict-head">
        <span class="verdict-kicker mono">HARDWARE LOTTERY VERDICT</span>
        <span class="verdict-breakeven mono">${J!==null?`BREAKEVEN ${J}%`:"NO BREAKEVEN"}</span>
      </div>
      <h4 class="verdict-title">${Re(ge.headline)}</h4>
      <p class="verdict-text">${Re(ge.diagnosis)}</p>
    `,Q()}function Te(){const b=i.matrixCells,J=i.pattern,ge=J==="moe"?"E":J==="attention"?"K":"C",Me=J==="moe"?"T":J==="attention"?"Q":"R";q.innerHTML=Array.from({length:8},(ee,Y)=>`<span>${ge}${Y}</span>`).join(""),N.innerHTML=Array.from({length:8},(ee,Y)=>`<span>${Me}${Y}</span>`).join("");const f={unstructured:"Click cells to toggle arbitrary nonzeros; watch CSR col_idx + row_ptr arrays compete with values.",nm24:"Grouped into 2:4 hardware mux lanes (4-cell blocks). Click cells to test valid packing vs. constraint violation.",block:"Partitioned into 4×4 dense 2×2 tiles (schematic of 16×16 blocks). Click cells to test tile cleanliness.",activation:"Rows = tokens, Columns = channels. Click cells to inspect runtime zero-gating bitmap & lane compaction.",attention:"Causal lower-triangle QKᵀ map (sinks col 0 + diagonal + top-K). Click lower-tri cells to inspect KV page fetches.",moe:"Rows = tokens (T0–T7), Columns = experts (E0–E7). Click routes to observe per-expert load imbalance & stragglers."};m.textContent=f[J];const Se=new Set;if(J==="nm24")for(let ee=0;ee<8;ee+=1)for(let Y=0;Y<2;Y+=1){let je=0;for(let Fe=0;Fe<4;Fe+=1)b[ee*8+Y*4+Fe]&&(je+=1);je>2&&Se.add(`${ee}-${Y}`)}const Ce=new Set;if(J==="block")for(let ee=0;ee<4;ee+=1)for(let Y=0;Y<4;Y+=1){let je=!1;for(let Fe=0;Fe<2;Fe+=1)for(let We=0;We<2;We+=1)b[(ee*2+Fe)*8+(Y*2+We)]&&(je=!0);je&&Ce.add(`${ee}-${Y}`)}let Ae=0,ve=0;const Ue=[];for(let ee=0;ee<64;ee+=1){const Y=Math.floor(ee/8),je=ee%8,Fe=b[ee],We=Fe===null,Ve=!We&&Fe!==0;We||(Ae+=1),Ve&&(ve+=1);const Oe=["matrix-cell","mono"];We?Oe.push("is-masked"):Ve?Oe.push("is-nz"):Oe.push("is-zero"),J==="nm24"?(je===3&&Oe.push("is-group-split"),Se.has(`${Y}-${je<4?0:1}`)&&Oe.push("is-violation")):J==="block"?(je%2===1&&je<7&&Oe.push("is-tile-right"),Y%2===1&&Y<7&&Oe.push("is-tile-bottom"),Ce.has(`${Math.floor(Y/2)}-${Math.floor(je/2)}`)&&Oe.push("is-tile-active")):J==="attention"&&Ve&&(je===0?Oe.push("is-sink"):Y===je&&Oe.push("is-diag"));const pe=We?"×":Ve?Math.abs(Fe)>=1?Fe.toFixed(1):Fe.toFixed(2).replace(/^(-?)0/,"$1"):"·";Ue.push(`
        <button
          type="button"
          class="${Oe.join(" ")}"
          data-cell-idx="${ee}"
          ${We?'disabled aria-disabled="true"':""}
          aria-label="${Me}${Y} ${ge}${je}: ${We?"causally masked":Ve?`nonzero ${Fe}`:"zero"}"
          title="${Me}${Y},${ge}${je} = ${We?"masked":Fe}"
        >${pe}</button>
      `)}G.className=`matrix-grid pattern-${J}`,G.innerHTML=Ue.join("");const Qe=((1-ve/Math.max(1,Ae))*100).toFixed(1);R.innerHTML=`
      <span><b>${ve}</b> / ${Ae} NNZ</span>
      <span>Actual: <b>${Qe}%</b> sparse${i.matrixManuallyEdited?" (edited)":""}</span>
    `,ie.innerHTML=oe(J,b,ve,Ae,Se,Ce)}function oe(b,J,ge,Me,f,Se){const Ce=Me*2;if(b==="unstructured"){const ee=[0],Y=[],je=[];for(let o=0;o<8;o+=1){for(let S=0;S<8;S+=1){const d=J[o*8+S];d&&(Y.push(S),je.push(d))}ee.push(je.length)}const Fe=ge*2,We=ge*2+ee.length*2,Ve=Fe+We,Oe=Ce/Math.max(1,Ve);return`
        <div class="enc-head">
          <strong class="enc-title">Physical CSR Layout (FP16 + INT16 Index)</strong>
          <span class="enc-badge mono ${Ve>Ce?"is-loss":"is-win"}">${Ve}B vs ${Ce}B dense (${Oe.toFixed(2)}×)</span>
        </div>
        <div class="enc-stat-row mono">
          <span>Values: <b>${Fe} B</b></span>
          <span>CSR Indices: <b>${We} B</b> (${Math.round(We/Math.max(1,Ve)*100)}% of payload)</span>
        </div>
        <div class="enc-array-block">
          <div class="enc-array-label mono">row_ptr[9] (18 B)</div>
          <div class="enc-chips mono">${ee.map(o=>`<span class="enc-chip is-ptr">${o}</span>`).join("")}</div>
        </div>
        <div class="enc-array-block">
          <div class="enc-array-label mono">col_idx[${Y.length}] (${Y.length*2} B)</div>
          <div class="enc-chips mono">${Y.length?Y.slice(0,24).map(o=>`<span class="enc-chip is-idx">${o}</span>`).join("")+(Y.length>24?`<span class="enc-chip is-more">+${Y.length-24}</span>`:""):'<span class="enc-empty">empty</span>'}</div>
        </div>
        <div class="enc-array-block">
          <div class="enc-array-label mono">values[${je.length}] (${Fe} B)</div>
          <div class="enc-chips mono">${je.length?je.slice(0,24).map(o=>`<span class="enc-chip is-val">${o.toFixed(1)}</span>`).join("")+(je.length>24?`<span class="enc-chip is-more">+${je.length-24}</span>`:""):'<span class="enc-empty">empty</span>'}</div>
        </div>
      `}if(b==="nm24"){const ee=f.size===0,Y=[];for(let Ve=0;Ve<8;Ve+=1){const Oe=[],pe=[];for(let o=0;o<2;o+=1){const S=[];for(let s=0;s<4;s+=1){const r=J[Ve*8+o*4+s];r&&S.push({k:s,v:r})}const d=S.length>2;for(let s=0;s<2;s+=1){const r=S[s];Oe.push(`<span class="enc-lane ${r?d?"is-bad":"is-val":"is-pad"}">${r?r.v.toFixed(1):"0.0"}</span>`),pe.push(`<span class="enc-bit ${d?"is-bad":""}">${r?r.k.toString(2).padStart(2,"0"):"00"}</span>`)}}Y.push(`
          <div class="enc-nm-row mono">
            <span class="enc-nm-r">R${Ve}</span>
            <div class="enc-nm-lanes">${Oe.join("")}</div>
            <div class="enc-nm-bits">${pe.join("")}</div>
          </div>
        `)}const je=ee?64:128,Fe=ee?8:0,We=je+Fe;return`
        <div class="enc-head">
          <strong class="enc-title">Packed 8×4 STC Lanes + 2-Bit Mux Metadata</strong>
          <span class="enc-badge mono ${ee?"is-win":"is-loss"}">${ee?`VALID 2:4 · ${We}B (1.78×)`:`${f.size} VIOLATIONS → DENSE FALLBACK`}</span>
        </div>
        <div class="enc-stat-row mono">
          <span>Packed Values: <b>${je} B</b></span>
          <span>2-Bit Mux Index: <b>${Fe} B</b> (${ee?"11.1%":"disabled"})</span>
        </div>
        <div class="enc-nm-table">
          <div class="enc-nm-header mono">
            <span></span>
            <span>Packed 8×4 Dense Lanes</span>
            <span>2-Bit Mux</span>
          </div>
          ${Y.join("")}
        </div>
      `}if(b==="block"){const ee=Se.size,Y=ee*4*2,Fe=Y+2,We=Ce/Math.max(1,Fe),Ve=[];for(let Oe=0;Oe<4;Oe+=1)for(let pe=0;pe<4;pe+=1){const o=Se.has(`${Oe}-${pe}`);Ve.push(`<span class="enc-mask-bit ${o?"is-on":""}">${o?"1":"0"}</span>`)}return`
        <div class="enc-head">
          <strong class="enc-title">4×4 Tile Bitmask + Dense Inner Tiles</strong>
          <span class="enc-badge mono ${Fe<Ce?"is-win":"is-neutral"}">${Fe}B vs ${Ce}B (${We.toFixed(2)}×)</span>
        </div>
        <div class="enc-stat-row mono">
          <span>Active Tiles: <b>${ee} / 16</b></span>
          <span>Bitmask: <b>2 B</b> (0.25 b/el; 0.0625 b/el @ 16×16)</span>
        </div>
        <div class="enc-block-layout">
          <div>
            <div class="enc-array-label mono">16-bit Tile Presence Bitmask</div>
            <div class="enc-bitmask-grid mono">${Ve.join("")}</div>
          </div>
          <div class="enc-block-notes">
            <div class="enc-note-line"><span>Dense inner GEMM:</span> <b class="mono">100% Tensor Core MMA</b></div>
            <div class="enc-note-line"><span>Skipped zero tiles:</span> <b class="mono">${16-ee} tiles (${Math.round((16-ee)/16*100)}%)</b></div>
            <div class="enc-note-line"><span>Tile value payload:</span> <b class="mono">${Y} B</b></div>
          </div>
        </div>
      `}if(b==="activation"){const ee=[];for(let Oe=0;Oe<8;Oe+=1){let pe=0;for(let o=0;o<8;o+=1)J[Oe*8+o]&&(pe+=1);ee.push(pe)}const Y=Math.max(1,...ee),je=ge/8,Fe=8,We=ge*2,Ve=We+Fe;return`
        <div class="enc-head">
          <strong class="enc-title">Runtime Zero-Gating Bitmap &amp; Lane Compaction</strong>
          <span class="enc-badge mono ${Ve<Ce?"is-win":"is-neutral"}">${Ve}B compacted (${(Ce/Math.max(1,Ve)).toFixed(2)}×)</span>
        </div>
        <div class="enc-stat-row mono">
          <span>Active Values: <b>${We} B</b></span>
          <span>64-bit Mask: <b>8 B</b> · Row Skew: <b>${je>0?(Y/je).toFixed(2):"1.00"}×</b></span>
        </div>
        <div class="enc-bars">
          ${ee.map((Oe,pe)=>`
            <div class="enc-bar-row mono">
              <span>R${pe}</span>
              <div class="enc-bar-track"><div class="enc-bar-fill" style="width:${Oe/8*100}%"></div></div>
              <span>${Oe}/8</span>
            </div>
          `).join("")}
        </div>
      `}if(b==="attention"){const ee=[0,1,2,3].map(Fe=>{let We=0,Ve=0;for(let Oe=0;Oe<8;Oe+=1)for(let pe=0;pe<2;pe+=1){const o=J[Oe*8+Fe*2+pe];o&&(We+=1,o>Ve&&(Ve=o))}return{p:Fe,range:`K${Fe*2}–K${Fe*2+1}`,hits:We,maxScore:Ve,fetched:We>0}}),Y=ee.filter(Fe=>Fe.fetched).length;return`
        <div class="enc-head">
          <strong class="enc-title">Causal Score Pruning &amp; KV Page Indexer</strong>
          <span class="enc-badge mono is-win">${Math.round((1-ge/36)*100)}% QKᵀ Skipped · ${Y}/4 Pages</span>
        </div>
        <div class="enc-stat-row mono">
          <span>Causal Pairs: <b>${ge}/36</b></span>
          <span>Legend: <b class="txt-amber">Sink</b> · <b class="txt-teal">Diag</b> · <b class="txt-sky">Top-K</b></span>
        </div>
        <div class="enc-pages">
          ${ee.map(Fe=>`
            <div class="enc-page-card mono ${Fe.fetched?"is-fetched":"is-skipped"}">
              <div class="enc-page-top">
                <span>Page ${Fe.p} (${Fe.range})</span>
                <b>${Fe.fetched?"FETCH":"SKIP"}</b>
              </div>
              <div class="enc-page-meta">max=${Fe.maxScore.toFixed(2)} · ${Fe.hits} active</div>
            </div>
          `).join("")}
        </div>
      `}const Ae=new Array(8).fill(0);for(let ee=0;ee<8;ee+=1)for(let Y=0;Y<8;Y+=1)J[ee*8+Y]&&(Ae[Y]+=1);const ve=Math.max(1,...Ae),Ue=ge/8,Qe=Ue>0?ve/Ue:1;return`
      <div class="enc-head">
        <strong class="enc-title">Expert Load Histogram &amp; Straggler Skew</strong>
        <span class="enc-badge mono ${Qe>1.65?"is-loss":"is-win"}">Max/Mean ${Qe.toFixed(2)}× · ${ge} dispatches</span>
      </div>
      <div class="enc-stat-row mono">
        <span>Active Experts/Tok: <b>${Ue.toFixed(1)}/8</b></span>
        <span>Straggler Load: <b>${ve} tokens</b></span>
      </div>
      <div class="enc-bars">
        ${Ae.map((ee,Y)=>`
          <div class="enc-bar-row mono ${ee===ve&&ee>Ue*1.25?"is-straggler":""}">
            <span>E${Y}</span>
            <div class="enc-bar-track"><div class="enc-bar-fill" style="width:${ee/8*100}%"></div></div>
            <span>${ee} tok</span>
          </div>
        `).join("")}
      </div>
    `}function Q(){const b=Li(h,i.pattern,i.silicon,i.regime,8),J=Ja[i.pattern].short,ge=fn[i.silicon].short,Me=gn[i.regime].short;de.textContent=`Top ${b.length} real papers matching ${J} × ${ge} × ${Me}`,B.innerHTML=b.map(f=>{const Se=a.isPinned(f.id);return`
        <article class="matched-paper-card" data-inspect-id="${Re(f.id)}">
          <div class="matched-paper-top">
            <div class="matched-paper-meta mono">
              <span class="domain-dot" style="background:${Re(f.sectionColor)}"></span>
              <span class="matched-venue">${Re(f.venue)}</span>
              ${f.hasCode?'<span class="code-pill">code</span>':""}
            </div>
            <button
              type="button"
              class="pin-btn ${Se?"is-pinned":""}"
              data-pin-id="${Re(f.id)}"
              aria-pressed="${Se}"
              title="${Se?"Remove from curated stack":"Pin to curated stack"}"
            >★</button>
          </div>
          <h4 class="matched-paper-title">${Re(f.shortName||f.title)}</h4>
          ${f.shortName?`<div class="matched-paper-full">${Re(f.title)}</div>`:""}
          <p class="matched-paper-mech">${Re(f.contribution)}</p>
        </article>
      `}).join("")}function ue(){let b=0,J=0;const ge=new Set;for(const Me of g)for(const f of Me.milestones)ge.has(f.entry.id)||(ge.add(f.entry.id),b+=1,a.isLearningDone(f.entry.id)&&(J+=1));return{done:J,total:b}}function w(){const{done:b,total:J}=ue();E&&(E.textContent=`${b}/${J}`)}function M(){const{done:b,total:J}=ue();w();const ge=J?Math.round(b/J*100):0,Me=i.trackFilter==="all"?g:g.filter(f=>f.id===i.trackFilter);j.innerHTML=`
      <div class="tracks-header">
        <div class="tracks-mastery-card">
          <div class="tracks-mastery-top">
            <div>
              <span class="lab-eyebrow mono">PERSISTENT MASTERY TRACKER</span>
              <h3 class="tracks-mastery-title">4 Curated Reading Curricula</h3>
            </div>
            <div class="tracks-mastery-stat mono">
              <strong>${b}</strong> / ${J} learned (${ge}%)
            </div>
          </div>
          <div class="tracks-overall-bar">
            <div class="tracks-overall-fill" style="width:${ge}%"></div>
          </div>
        </div>

        <div class="tracks-filter-pills" role="group" aria-label="Filter learning track">
          <button type="button" class="track-filter-pill ${i.trackFilter==="all"?"is-active":""}" data-track-filter="all">All 4 Tracks (${J})</button>
          ${g.map(f=>{const Se=f.milestones.filter(Ce=>a.isLearningDone(Ce.entry.id)).length;return`
              <button type="button" class="track-filter-pill ${i.trackFilter===f.id?"is-active":""}" data-track-filter="${f.id}">
                <span>${Re(f.short)}</span>
                <span class="mono">${Se}/${f.milestones.length}</span>
              </button>
            `}).join("")}
        </div>
      </div>

      <div class="tracks-list">
        ${Me.map(f=>{const Se=f.milestones.filter(Ae=>a.isLearningDone(Ae.entry.id)).length,Ce=f.milestones.length?Math.round(Se/f.milestones.length*100):0;return`
            <section class="track-card track-accent-${f.accent}">
              <div class="track-card-head">
                <div class="track-card-title-wrap">
                  <span class="track-code mono">${Re(f.code)}</span>
                  <h4 class="track-title">${Re(f.title)}</h4>
                  <p class="track-tagline">${Re(f.tagline)}</p>
                </div>
                <div class="track-head-right">
                  <div class="track-progress-meta mono">
                    <span><b>${Se}</b> / ${f.milestones.length} learned</span>
                    <span>${Ce}%</span>
                  </div>
                  <div class="track-progress-bar">
                    <div class="track-progress-fill" style="width:${Ce}%"></div>
                  </div>
                  <button type="button" class="lab-mini-btn mono" data-pin-track="${f.id}">★ Pin Track (${f.milestones.length})</button>
                </div>
              </div>

              <ol class="track-milestones">
                ${f.milestones.map(Ae=>{const ve=Ae.entry,Ue=a.isLearningDone(ve.id),Qe=a.isPinned(ve.id);return`
                    <li class="milestone-card ${Ue?"is-done":""}" data-milestone-id="${Re(ve.id)}">
                      <button
                        type="button"
                        class="milestone-check ${Ue?"is-done":""}"
                        data-toggle-learned="${Re(ve.id)}"
                        aria-pressed="${Ue}"
                        aria-label="Mark ${Re(ve.shortName||ve.title)} as learned"
                        title="${Ue?"Mark unread":"Mark learned"}"
                      >
                        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M3.2 8.4l3.1 3.1 6.5-6.8" />
                        </svg>
                      </button>

                      <span class="milestone-step mono">${String(Ae.step).padStart(2,"0")}</span>

                      <div class="milestone-body" data-inspect-id="${Re(ve.id)}">
                        <div class="milestone-top">
                          <strong class="milestone-name">${Re(ve.shortName||ve.title)}</strong>
                          <span class="milestone-venue mono">${Re(ve.venue)}</span>
                          ${ve.hasCode?'<span class="code-pill mono">code</span>':""}
                        </div>
                        ${ve.shortName?`<div class="milestone-full-title">${Re(ve.title)}</div>`:""}
                        <p class="milestone-why"><span class="milestone-why-label mono">WHY HERE:</span> ${Re(Ae.why)}</p>
                      </div>

                      <div class="milestone-actions">
                        <button
                          type="button"
                          class="pin-btn ${Qe?"is-pinned":""}"
                          data-pin-id="${Re(ve.id)}"
                          aria-pressed="${Qe}"
                          title="${Qe?"Unpin paper":"Pin paper"}"
                        >★</button>
                        <button type="button" class="lab-inspect-btn mono" data-inspect-id="${Re(ve.id)}">Inspect →</button>
                      </div>
                    </li>
                  `}).join("")}
              </ol>
            </section>
          `}).join("")}
      </div>
    `}function xe(b){return typeof a.getFilteredEntries=="function"?a.getFilteredEntries({query:"",sectionId:"",subsectionSlug:"",concept:"",venueFamily:"",venueBase:"",yearMin:null,yearMax:null,tag:"",codeOnly:!1,...b}).length:h.filter(J=>{if(b.sectionId&&J.sectionId!==b.sectionId||b.subsectionSlug&&J.subsectionSlug!==b.subsectionSlug||b.concept&&!J.concepts.includes(b.concept))return!1;if(b.query){const ge=b.query.toLowerCase();if(!`${J.label} ${J.contribution} ${J.subsection}`.toLowerCase().includes(ge))return!1}return!0}).length}function te(){const b=l.whenYouFindOut||[],J=l.whereZerosLive||[],ge=l.threeClaims||[],Me=[];for(const f of b)for(const Se of["static","dynamic"]){const Ce=`${f.granularity}|${Se}`,Ae=Fi[Ce];if(!Ae)continue;const ve=xe(Ae.filter);Me.push({key:Ce,granularity:f.granularity,timing:Se,text:f[Se],count:ve,...Ae})}se.innerHTML=`
      <!-- 1. THE TWO LOTTERIES FRAMING -->
      <section class="tax-section">
        <div class="tax-section-head">
          <span class="lab-eyebrow mono">THE THESIS OF THE ATLAS</span>
          <h3 class="tax-heading">Two Lotteries, Put in the Same Room</h3>
        </div>

        <div class="lottery-grid">
          <article class="lottery-card lottery-lth">
            <div class="lottery-card-top mono">
              <span>LOTTERY 01 · ALGORITHMIC</span>
              <span>Frankle &amp; Carbin · ICLR'19</span>
            </div>
            <h4>The Lottery Ticket Hypothesis</h4>
            <p>
              Dense, randomly-initialized networks already contain sparse <em>winning tickets</em> that train in isolation to full accuracy. Most of a trained network is surplus—sparsity is a description of what the network was all along.
            </p>
            <div class="lottery-card-foot">
              ${u?`<button type="button" class="lab-mini-btn mono" data-inspect-id="${Re(u.id)}">Inspect LTH in Atlas →</button>`:""}
              <button type="button" class="lab-mini-btn mono" data-tax-filter='${Re(JSON.stringify({concept:"Lottery Tickets & Scaling"}))}'>Browse Theory Slice →</button>
            </div>
          </article>

          <article class="lottery-card lottery-hw">
            <div class="lottery-card-top mono">
              <span>LOTTERY 02 · MICROARCHITECTURAL</span>
              <span>Sara Hooker · CACM'21</span>
            </div>
            <h4>The Hardware Lottery</h4>
            <p>
              Research ideas win when they fit the hardware and software of the day, not when they are superior. Fine-grained unstructured sparsity won initialization and lost silicon for a decade because dense MAC arrays have no mechanism to skip zeros they cannot see.
            </p>
            <div class="lottery-card-foot">
              <a class="lab-mini-btn mono" href="https://arxiv.org/abs/2009.06489" target="_blank" rel="noopener noreferrer">Read Hooker (arXiv) ↗</a>
              <button type="button" class="lab-mini-btn mono" data-jump-subtab="roofline">Test in Roofline Sim →</button>
            </div>
          </article>
        </div>

        <div class="lottery-synthesis">
          <strong class="mono">THE INVERSION:</strong>
          <span>Instead of waiting for silicon to catch up to arbitrary zeros, the field began rigging the draw—2:4 Sparse Tensor Cores, tile-aligned Native Sparse Attention, and MoE routing pick structures the datapath can cash in at line rate.</span>
        </div>
      </section>

      <!-- 2. INTERACTIVE 2x2 TIMING x GRANULARITY MATRIX -->
      <section class="tax-section">
        <div class="tax-section-head">
          <span class="lab-eyebrow mono">WHEN YOU FIND OUT × GRANULARITY</span>
          <h3 class="tax-heading">The 2×2 Sparsity Design Matrix</h3>
          <p class="tax-sub">Click any quadrant to open the Papers Workbench pre-filtered to that exact slice.</p>
        </div>

        <div class="timing-matrix">
          <div class="timing-col-heads mono">
            <span></span>
            <span>Static — known before kernel launches</span>
            <span>Dynamic — discovered during execution</span>
          </div>

          ${["Fine-grained","Coarse-grained"].map(f=>{const Se=Me.filter(Ce=>Ce.granularity===f);return`
              <div class="timing-row">
                <div class="timing-row-head mono">${Re(f)}</div>
                ${Se.map(Ce=>`
                  <button
                    type="button"
                    class="timing-cell tone-${Ce.tone}"
                    data-tax-filter='${Re(JSON.stringify(Ce.filter))}'
                    data-tax-label="${Re(Ce.label)}"
                  >
                    <div class="timing-cell-top mono">
                      <span class="timing-tag">${Re(Ce.tag)}</span>
                      <span class="timing-count">${Ce.count} papers →</span>
                    </div>
                    <p class="timing-cell-text">${nn(Ce.text)}</p>
                  </button>
                `).join("")}
              </div>
            `}).join("")}
        </div>

        <p class="tax-footnote">
          <strong>The diagonal matters.</strong> Static-coarse sparsity needs no hardware support and ships quietly everywhere. Dynamic-fine sparsity demands the most hardware support and produces the most papers. Most of this 769-paper atlas lives on the two off-diagonal cells.
        </p>
      </section>

      <!-- 3. INTERACTIVE 12-ROW "WHERE THE ZEROS ARE" MATRIX -->
      <section class="tax-section">
        <div class="tax-section-head">
          <span class="lab-eyebrow mono">12 TENSOR FAMILIES · CLICK ANY ROW TO FILTER PAPERS</span>
          <h3 class="tax-heading">Where the Zeros Are</h3>
          <p class="tax-sub">Which tensor you empty decides whether you save capacity, bandwidth, or arithmetic—and those are not interchangeable.</p>
        </div>

        <div class="where-table-wrap">
          <table class="where-table">
            <thead>
              <tr class="mono">
                <th>Sparsity Form</th>
                <th>Zeros Live In</th>
                <th>Typical Density</th>
                <th>Known At</th>
                <th>What It Saves</th>
                <th>Hardware Consequence</th>
                <th>Atlas</th>
              </tr>
            </thead>
            <tbody>
              ${J.map(f=>{const Se=Ti[f.type]||{filter:{query:f.type.split(" ")[0]},accent:"#94a3b8"},Ce=xe(Se.filter),Ae=f.knownAt.toLowerCase().includes("runtime");return`
                  <tr
                    class="where-row"
                    tabindex="0"
                    role="button"
                    data-tax-filter='${Re(JSON.stringify(Se.filter))}'
                    data-tax-label="${Re(f.type)}"
                  >
                    <td class="where-col-type">
                      <span class="domain-dot" style="background:${Se.accent}"></span>
                      <strong>${Re(f.type)}</strong>
                    </td>
                    <td>${Re(f.tensor)}</td>
                    <td class="mono where-density">${Re(f.density)}</td>
                    <td><span class="where-known mono ${Ae?"is-runtime":"is-compile"}">${Re(f.knownAt)}</span></td>
                    <td>${Re(f.saves)}</td>
                    <td class="where-conseq">${nn(f.consequence)}</td>
                    <td class="where-col-count mono"><span class="where-count-pill">${Ce} →</span></td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4. THREE CLAIMS, RANKED BY EVIDENCE -->
      <section class="tax-section">
        <div class="tax-section-head">
          <span class="lab-eyebrow mono">CALIBRATING THE LITERATURE</span>
          <h3 class="tax-heading">Three Claims, Ranked by Evidence</h3>
        </div>

        <div class="claims-grid">
          ${ge.map(f=>{const Se=f.verdict.toLowerCase(),Ce=Se.startsWith("solid")?"solid":Se.startsWith("conditional")?"conditional":"folklore",Ae=f.verdict.match(/^([^.]+\.)\s*(.*)$/),ve=Ae?Ae[1]:f.verdict,Ue=Ae?Ae[2]:"";return`
              <article class="claim-card claim-${Ce}">
                <div class="claim-top">
                  <span class="claim-verdict-badge mono">${Re(ve)}</span>
                </div>
                <h4 class="claim-title">${Re(f.claim)}</h4>
                <div class="claim-detail">
                  <span class="claim-label mono">MECHANISM</span>
                  <p>${Re(f.mechanism)}</p>
                </div>
                <div class="claim-detail">
                  <span class="claim-label mono">EVIDENCE</span>
                  <p>${Re(f.evidence)}</p>
                </div>
                ${Ue?`<div class="claim-takeaway">${Re(Ue)}</div>`:""}
              </article>
            `}).join("")}
        </div>
      </section>
    `}function I(b){i.activeSubtab=b,e.querySelectorAll(".lab-subtab").forEach(J=>{const ge=J.dataset.subtab===b;J.classList.toggle("is-active",ge),J.setAttribute("aria-selected",String(ge))}),e.querySelectorAll(".lab-panel").forEach(J=>{const ge=J.dataset.panel===b;J.classList.toggle("is-active",ge),J.hidden=!ge}),b==="roofline"?(Pe(),Te()):b==="tracks"?M():b==="taxonomy"&&te()}function Ze(b,J){try{const ge=JSON.parse(b);a.setFilters(ge,{openPapers:!0,reset:!0}),c==null||c(`Opened Papers filtered to ${J||"taxonomy slice"}`)}catch{}}return v.addEventListener("input",()=>{i.sparsity=Number(v.value),i.matrixManuallyEdited=!1,i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),Pe(),Te()}),e.addEventListener("click",b=>{var Fe,We,Ve,Oe;const J=b.target.closest(".lab-subtab");if(J){I(J.dataset.subtab);return}const ge=b.target.closest("[data-jump-subtab]");if(ge){I(ge.dataset.jumpSubtab);return}const Me=b.target.closest("[data-preset]");if(Me){const pe=an.find(o=>o.id===Me.dataset.preset);pe&&(i.sparsity=pe.sparsity,i.pattern=pe.pattern,i.regime=pe.regime,i.silicon=pe.silicon,i.matrixManuallyEdited=!1,i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),Pe(),Te(),c==null||c(`Loaded preset: ${pe.label}`));return}if(b.target.closest("[data-snap-50]")){i.sparsity=50,i.matrixManuallyEdited=!1,i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),Pe(),Te();return}const f=b.target.closest("[data-pattern]");if(f){i.pattern=f.dataset.pattern,i.pattern==="nm24"&&(i.sparsity=50),i.matrixManuallyEdited=!1,i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),Pe(),Te();return}const Se=b.target.closest("[data-regime]");if(Se){i.regime=Se.dataset.regime,Pe();return}const Ce=b.target.closest("[data-silicon]");if(Ce){i.silicon=Ce.dataset.silicon,Pe();return}if(b.target.closest("[data-matrix-resample]")){i.matrixSeed+=17,i.matrixManuallyEdited=!1,i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),Te();return}if(b.target.closest("[data-matrix-sync]")){i.matrixManuallyEdited=!1,i.matrixCells=ba(i.pattern,i.sparsity,i.matrixSeed),Te();return}const Ae=b.target.closest("[data-cell-idx]");if(Ae&&!Ae.disabled){const pe=Number(Ae.dataset.cellIdx),o=i.matrixCells[pe];if(o!==null){if(o!==0)i.matrixCells[pe]=0;else{const S=yn(i.matrixSeed+pe*31+7);i.matrixCells[pe]=i.pattern==="activation"||i.pattern==="attention"||i.pattern==="moe"?Number((.25+S()*.7).toFixed(2)):ss(S)}i.matrixManuallyEdited=!0,Te()}return}if(b.target.closest("[data-open-matched-papers]")){const pe=((Fe=vn[i.pattern])==null?void 0:Fe.papersFilter)||{};a.setFilters(pe,{openPapers:!0,reset:!0}),c==null||c(`Opened Papers for ${Ja[i.pattern].short}`);return}const ve=b.target.closest("[data-pin-id]");if(ve){b.stopPropagation();const pe=ve.dataset.pinId,o=a.togglePin(pe),S=(We=a.entryById)==null?void 0:We.get(pe);c==null||c(o?`Pinned ${(S==null?void 0:S.shortName)||"paper"} to Curate stack`:"Removed from Curate stack");return}const Ue=b.target.closest("[data-toggle-learned]");if(Ue){b.stopPropagation();const pe=Ue.dataset.toggleLearned,o=a.toggleLearningDone(pe),S=(Ve=a.entryById)==null?void 0:Ve.get(pe);c==null||c(o?`Marked learned: ${(S==null?void 0:S.shortName)||(S==null?void 0:S.title)||"paper"}`:"Marked unread");return}const Qe=b.target.closest("[data-pin-track]");if(Qe){const pe=g.find(o=>o.id===Qe.dataset.pinTrack);if(pe){const o=new Set(a.getState().pinnedIds||[]);let S=0;for(const d of pe.milestones)o.has(d.entry.id)||(o.add(d.entry.id),S+=1);if(typeof a.setPinnedIds=="function")a.setPinnedIds(Array.from(o));else for(const d of pe.milestones)a.isPinned(d.entry.id)||a.togglePin(d.entry.id);c==null||c(S>0?`Pinned ${S} papers from ${pe.short}`:`All ${pe.milestones.length} papers already pinned`)}return}const ee=b.target.closest("[data-track-filter]");if(ee){i.trackFilter=ee.dataset.trackFilter,M();return}const Y=b.target.closest("[data-tax-filter]");if(Y){Ze(Y.dataset.taxFilter,Y.dataset.taxLabel);return}const je=b.target.closest("[data-inspect-id]");if(je){const pe=je.dataset.inspectId,o=((Oe=a.entryById)==null?void 0:Oe.get(pe))||h.find(S=>S.id===pe);o&&typeof p=="function"&&p(o)}}),e.addEventListener("keydown",b=>{if(b.key!=="Enter"&&b.key!==" ")return;const J=b.target.closest("tr[data-tax-filter]");J&&(b.preventDefault(),Ze(J.dataset.taxFilter,J.dataset.taxLabel))}),typeof a.subscribe=="function"&&a.subscribe(()=>{w(),e.querySelectorAll("[data-pin-id]").forEach(b=>{const J=a.isPinned(b.dataset.pinId);b.classList.toggle("is-pinned",J),b.setAttribute("aria-pressed",String(J))}),i.activeSubtab==="tracks"&&M()}),Pe(),Te(),M(),te(),{refresh(){w(),i.activeSubtab==="roofline"?(Pe(),Te()):i.activeSubtab==="tracks"?M():i.activeSubtab==="taxonomy"&&te()}}}const Pi={STC:"Executes on NVIDIA Sparse Tensor Cores (Ampere/Hopper/Blackwell 2:4) as shipped.",HW:"Requires custom accelerator silicon, datapath modification, or ISA extension.",none:"Needs no dedicated sparsity hardware; runs on standard dense GPUs/CPUs.",sparse:"First-class sparse tensor IR, co-iteration compiler, or sparse accelerator cost model.",dense:"Dense-baseline compiler/IR substrate extended or tile-skipped for sparsity."};function ya(e){switch(e){case"Architecture":return"vf-arch";case"ML & Theory":return"vf-ml";case"Systems & HPC":return"vf-systems";case"EDA, FPGA & Silicon":return"vf-eda";case"arXiv":return"vf-arxiv";default:return"vf-resources"}}function nt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ni(e,n,{onToast:a}={}){const p=document.getElementById("paperDrawer"),c=document.getElementById("drawerBackdrop"),h=document.getElementById("drawerBreadcrumb"),l=document.getElementById("drawerBody"),g=document.getElementById("drawerCloseBtn"),u=Array.isArray(e==null?void 0:e.entries)?e.entries:[],i=new Map;for(const m of u){if(!m.subsectionSlug)continue;let q=i.get(m.subsectionSlug);q||(q=[],i.set(m.subsectionSlug,q)),q.push(m)}for(const m of i.values())m.sort((q,N)=>(q.indexInSub??q.index)-(N.indexInSub??N.index));let v=null,t=!1,D=null,z=null;function ae(m){typeof a=="function"&&a(m)}function X(m){const q=i.get(m.subsectionSlug)||[],N=q.findIndex(ie=>ie.id===m.id);if(N===-1)return{pos:0,total:1,prevEntry:null,nextEntry:null,predecessors:[],successors:[]};const G=q.slice(Math.max(0,N-2),N),R=q.slice(N+1,Math.min(q.length,N+3));return{pos:N,total:q.length,prevEntry:N>0?q[N-1]:null,nextEntry:N<q.length-1?q[N+1]:null,predecessors:G,successors:R}}function T(m){const q=new Set(m.concepts||[]);if(q.size===0)return[];const N=[];for(const G of u){if(G.sectionId===m.sectionId||G.id===m.id||!G.concepts||G.concepts.length===0)continue;const R=[];for(const B of G.concepts)q.has(B)&&R.push(B);if(R.length===0)continue;const ie=m.year&&G.year?Math.abs(m.year-G.year):10,de=R.length*100+(G.isFrontier?12:0)+(G.hasCode?4:0)+(G.venueFamily===m.venueFamily?3:0)-Math.min(ie,15)*.5;N.push({entry:G,shared:R,score:de})}return N.sort((G,R)=>R.score-G.score||G.entry.index-R.entry.index),N.slice(0,3)}function k(){if(!t||!v||!l)return;const m=l.querySelector("[data-inspector-pin]");if(!m)return;const q=n.isPinned(v.id);m.classList.toggle("is-pinned",q),m.setAttribute("aria-pressed",String(q)),m.innerHTML=q?'<span class="pin-star" aria-hidden="true">★</span> Pinned in Curate Stack':'<span class="pin-star" aria-hidden="true">☆</span> Pin to Curate Stack'}function A(m){if(!m||!h||!l)return;v=m,h.innerHTML=`
      <span class="domain-dot" style="--dot-color: ${nt(m.sectionColor||"var(--amber)")}"></span>
      <button type="button" class="breadcrumb-link" data-filter-section="${nt(m.sectionId)}">${nt(m.sectionShort||m.sectionTitle)}</button>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <button type="button" class="breadcrumb-link" data-filter-sub="${nt(m.subsectionSlug)}">${nt(m.subsection||"General")}</button>
    `;const q=n.isPinned(m.id),N=ya(m.venueFamily),G=n.getNote(m.id),R=Ga(m),ie=X(m),de=T(m),B=m.arxivId?`<a class="id-pill mono" href="https://arxiv.org/abs/${encodeURIComponent(m.arxivId)}" target="_blank" rel="noopener noreferrer">arXiv:${nt(m.arxivId)}</a>`:m.doi?`<a class="id-pill mono" href="https://doi.org/${encodeURI(m.doi)}" target="_blank" rel="noopener noreferrer">DOI:${nt(m.doi)}</a>`:"",j=m.tags&&m.tags.length?`
          <div class="inspector-section">
            <div class="inspector-label mono">HARDWARE &amp; COMPILER TAGS</div>
            <div class="inspector-tag-legend">
              ${m.tags.map(Q=>`
                    <div class="tag-legend-row">
                      <button type="button" class="hw-tag mono" data-filter-tag="${nt(Q)}">[${nt(Q)}]</button>
                      <span class="tag-legend-desc">${nt(Pi[Q]||"Hardware / compiler classification tag.")}</span>
                    </div>
                  `).join("")}
            </div>
          </div>
        `:"",se=m.concepts&&m.concepts.length?`
          <div class="inspector-section">
            <div class="inspector-label mono">CONCEPTS · CLICK TO FILTER PAPERS</div>
            <div class="inspector-concepts">
              ${m.concepts.map(Q=>`<button type="button" class="concept-chip" data-filter-concept="${nt(Q)}">${nt(Q)}</button>`).join("")}
            </div>
          </div>
        `:"",E=(Q,ue)=>`
      <button type="button" class="lineage-item" data-inspect-id="${nt(Q.id)}">
        <div class="lineage-item-top">
          <span class="lineage-dir mono">${ue}</span>
          <span class="mono lineage-meta">${nt(Q.venue||"")}${Q.year?` · ${Q.year}`:""}</span>
        </div>
        <strong class="lineage-name">${nt(Q.shortName||Q.title||Q.label)}</strong>
        ${Q.shortName&&Q.title?`<span class="lineage-sub">${nt(Q.title)}</span>`:""}
      </button>
    `,K=ie.predecessors.length>0||ie.successors.length>0?`
        <div class="inspector-section inspector-lineage">
          <div class="inspector-section-head">
            <div class="inspector-label mono">SUBSECTION LINEAGE (${ie.pos+1} / ${ie.total})</div>
            <div class="lineage-nav-btns mono">
              <button type="button" class="lineage-step-btn" data-step-dir="prev" ${ie.prevEntry?"":"disabled"} title="Previous paper in subsection (←)">← Prev</button>
              <button type="button" class="lineage-step-btn" data-step-dir="next" ${ie.nextEntry?"":"disabled"} title="Next paper in subsection (→)">Next →</button>
            </div>
          </div>
          <div class="lineage-grid">
            ${ie.predecessors.length?`
                  <div class="lineage-col">
                    <div class="lineage-col-label mono">Built before this</div>
                    ${ie.predecessors.map(Q=>E(Q,"← Earlier")).join("")}
                  </div>
                `:""}
            ${ie.successors.length?`
                  <div class="lineage-col">
                    <div class="lineage-col-label mono">Followed by</div>
                    ${ie.successors.map(Q=>E(Q,"Later →")).join("")}
                  </div>
                `:""}
          </div>
        </div>
      `:"",Pe=de.length?`
        <div class="inspector-section inspector-neighbors">
          <div class="inspector-label mono">CROSS-DOMAIN CONCEPT NEIGHBORS</div>
          <div class="neighbor-list">
            ${de.map(({entry:Q,shared:ue})=>`
                  <button type="button" class="neighbor-card" data-inspect-id="${nt(Q.id)}">
                    <div class="neighbor-top">
                      <span class="neighbor-domain mono">
                        <span class="domain-dot" style="--dot-color: ${nt(Q.sectionColor||"var(--teal)")}"></span>
                        ${nt(Q.sectionShort||Q.sectionTitle)}
                      </span>
                      <span class="mono neighbor-venue">${nt(Q.venue||"")}</span>
                    </div>
                    <strong class="neighbor-title">${nt(Q.shortName?`${Q.shortName}: ${Q.title}`:Q.label)}</strong>
                    <div class="neighbor-shared mono">
                      ${ue.map(w=>`<span class="neighbor-chip">${nt(w)}</span>`).join("")}
                    </div>
                  </button>
                `).join("")}
          </div>
        </div>
      `:"";l.innerHTML=`
      <div class="inspector-badges">
        ${m.venue?`<button type="button" class="venue-pill ${N} mono" data-filter-venue="${nt(m.venueBase||m.venue)}" title="Filter Papers by ${nt(m.venueBase||m.venue)}">${nt(m.venue)}</button>`:""}
        ${m.year?`<span class="meta-pill mono">${nt(m.year)}</span>`:""}
        ${m.isFrontier?'<span class="frontier-pill mono">2025–27 FRONTIER</span>':""}
        ${B}
      </div>

      <div class="inspector-head-block">
        ${m.shortName?`<div class="inspector-shortname mono">${nt(m.shortName)}</div>`:""}
        <h2 id="drawerTitle" class="inspector-title">${nt(m.title||m.label)}</h2>
      </div>

      <div class="inspector-pin-row">
        <button type="button" class="pin-cta-btn ${q?"is-pinned":""}" data-inspector-pin aria-pressed="${String(q)}">
          <span class="pin-star" aria-hidden="true">${q?"★":"☆"}</span>
          ${q?"Pinned in Curate Stack":"Pin to Curate Stack"}
        </button>
      </div>

      <div class="inspector-ctas">
        ${m.url?`<a class="btn-primary" href="${nt(m.url)}" target="_blank" rel="noopener noreferrer">Open Paper <span aria-hidden="true">↗</span></a>`:""}
        ${m.hasCode&&m.codeUrl?`<a class="btn-secondary" href="${nt(m.codeUrl)}" target="_blank" rel="noopener noreferrer">Official Code <span class="mono" aria-hidden="true">&lt;&gt;</span></a>`:""}
      </div>

      <div class="inspector-section">
        <div class="inspector-label mono">MECHANISM &amp; CORE CONTRIBUTION</div>
        <p class="inspector-mechanism">${nt(m.contribution||"No contribution summary recorded.")}</p>
      </div>

      ${j}
      ${se}

      <div class="inspector-section inspector-note-box">
        <div class="inspector-section-head">
          <label class="inspector-label mono" for="inspectorNoteInput">PERSONAL RESEARCH NOTE</label>
          <span class="note-save-status mono" id="inspectorNoteStatus">${G?"Saved locally":"Stored in browser"}</span>
        </div>
        <textarea
          id="inspectorNoteInput"
          class="inspector-note-input"
          rows="3"
          placeholder="Record your takeaway, hardware bottleneck, or how this compares to your baseline..."
        >${nt(G)}</textarea>
      </div>

      <div class="inspector-section inspector-export">
        <div class="inspector-label mono">COPY &amp; EXPORT</div>
        <div class="inspector-export-strip">
          <button type="button" class="export-btn mono" data-copy-action="bibtex">Copy BibTeX</button>
          <button type="button" class="export-btn mono" data-copy-action="markdown">Copy Markdown Row</button>
          <button type="button" class="export-btn mono" data-copy-action="link">Copy Deep Link</button>
        </div>
        <details class="bibtex-preview">
          <summary class="mono">Preview BibTeX</summary>
          <pre class="bibtex-code mono"><code>${nt(R)}</code></pre>
        </details>
      </div>

      ${K}
      ${Pe}
    `,l.scrollTop=0;const Te=l.querySelector("#inspectorNoteInput"),oe=l.querySelector("#inspectorNoteStatus");if(Te){const Q=m.id,ue=()=>{n.setNote(Q,Te.value),oe&&(oe.textContent=Te.value.trim()?"Saved locally ✓":"Cleared",oe.classList.add("is-saved"))};Te.addEventListener("input",()=>{oe&&(oe.textContent="Saving...",oe.classList.remove("is-saved")),window.clearTimeout(z),z=window.setTimeout(ue,220)}),Te.addEventListener("blur",()=>{window.clearTimeout(z),ue()})}}function $(m){const q=typeof m=="string"?n.entryById.get(m):m;!q||!p||!c||(t||(D=document.activeElement instanceof HTMLElement?document.activeElement:null),t=!0,A(q),c.hidden=!1,p.hidden=!1,requestAnimationFrame(()=>{c.classList.add("is-open"),p.classList.add("is-open")}),document.body.classList.add("has-drawer-open"),n.syncUrlHash({paperId:q.id}),g&&g.focus({preventScroll:!0}))}function L(){!t||!p||!c||(t=!1,window.clearTimeout(z),c.classList.remove("is-open"),p.classList.remove("is-open"),c.hidden=!0,p.hidden=!0,document.body.classList.remove("has-drawer-open"),n.syncUrlHash(),D&&document.contains(D)&&D.focus({preventScroll:!0}),D=null)}function V(){return t}return h==null||h.addEventListener("click",m=>{const q=m.target.closest("[data-filter-section]");if(q){L(),n.setFilters({sectionId:q.dataset.filterSection},{openPapers:!0,reset:!0});return}const N=m.target.closest("[data-filter-sub]");N&&(L(),n.setFilters({subsectionSlug:N.dataset.filterSub},{openPapers:!0,reset:!0}))}),l==null||l.addEventListener("click",async m=>{if(!v)return;if(m.target.closest("[data-inspector-pin]")){const j=n.togglePin(v.id);k(),ae(j?`Pinned "${v.shortName||v.title}" to Curate Stack`:`Removed "${v.shortName||v.title}" from Curate Stack`);return}const N=m.target.closest("[data-filter-concept]");if(N){const j=N.dataset.filterConcept;L(),n.setFilters({concept:j},{openPapers:!0,reset:!0}),ae(`Filtered Papers by concept: ${j}`);return}const G=m.target.closest("[data-filter-venue]");if(G){const j=G.dataset.filterVenue;L(),n.setFilters({venueBase:j},{openPapers:!0,reset:!0}),ae(`Filtered Papers by venue: ${j}`);return}const R=m.target.closest("[data-filter-tag]");if(R){const j=R.dataset.filterTag;L(),n.setFilters({tag:j},{openPapers:!0,reset:!0}),ae(`Filtered Papers by tag: [${j}]`);return}const ie=m.target.closest("[data-copy-action]");if(ie){const j=ie.dataset.copyAction;if(j==="bibtex"){const se=await La(Ga(v));ae(se?"Copied BibTeX entry to clipboard":"Could not copy BibTeX")}else if(j==="markdown"){const se=await La(ns(v));ae(se?"Copied Markdown table row to clipboard":"Could not copy Markdown row")}else if(j==="link"){const se=`${window.location.origin}${window.location.pathname}#paper=${encodeURIComponent(v.id)}`,E=await La(se);ae(E?"Copied paper deep link to clipboard":"Could not copy deep link")}return}const de=m.target.closest("[data-step-dir]");if(de&&!de.disabled){const j=X(v),se=de.dataset.stepDir==="prev"?j.prevEntry:j.nextEntry;se&&$(se);return}const B=m.target.closest("[data-inspect-id]");if(B){const j=n.entryById.get(B.dataset.inspectId);j&&$(j)}}),g==null||g.addEventListener("click",L),c==null||c.addEventListener("click",L),document.addEventListener("keydown",m=>{var G;if(!t)return;const q=document.getElementById("cmdModal");if(q&&!q.hidden)return;if(m.key==="Escape"){m.preventDefault(),L();return}const N=(((G=document.activeElement)==null?void 0:G.tagName)||"").toLowerCase();if(!(N==="textarea"||N==="input"||N==="select")){if(m.key==="ArrowLeft"&&v){const{prevEntry:R}=X(v);R&&(m.preventDefault(),$(R))}else if(m.key==="ArrowRight"&&v){const{nextEntry:R}=X(v);R&&(m.preventDefault(),$(R))}}}),n.subscribe((m,q)=>{q==="pins"&&t&&k()}),{open:$,close:L,isOpen:V}}const Ri={STC:"[STC] NVIDIA Sparse Tensor Core",HW:"[HW] Custom Silicon / ISA",none:"[none] Standard Dense HW",sparse:"[sparse] Sparse IR / Cost Model",dense:"[dense] Dense Compiler Substrate"},es={table:100,grouped:120,cards:60};function $e(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function qt(e,n){const a=String(e??"");if(!n||n.length===0||!a)return $e(a);const p=[...new Set(n.filter(u=>u.length>=2))].sort((u,i)=>i.length-u.length);if(p.length===0)return $e(a);const c=new RegExp(`(${p.map(Oi).join("|")})`,"gi");let h="",l=0,g;for(;(g=c.exec(a))!==null;)g.index>l&&(h+=$e(a.slice(l,g.index))),h+=`<mark class="search-hit">${$e(g[0])}</mark>`,l=c.lastIndex,g[0].length===0&&c.lastIndex++;return l<a.length&&(h+=$e(a.slice(l))),h}function zi(e,n,a,{onInspect:p,onToast:c}={}){var o,S,d;if(!e)return{refresh(){}};const h=Array.isArray(n==null?void 0:n.entries)?n.entries:[],l=Array.isArray(n==null?void 0:n.sections)?n.sections:[],g=Array.isArray((o=n==null?void 0:n.concepts)==null?void 0:o.nodes)?n.concepts.nodes:[],u=h.length,i=new Map(l.map(s=>[s.id,s])),v=new Map;for(const s of l)for(const r of s.subsections||[])v.set(r.slug,{...r,sectionId:s.id,sectionShort:s.shortTitle});const t=Object.entries(((S=n==null?void 0:n.stats)==null?void 0:S.byFamily)||{}).sort((s,r)=>r[1]-s[1]).map(([s,r])=>({name:s,count:r})),D=new Map;for(const s of h)s.venueBase&&D.set(s.venueBase,(D.get(s.venueBase)||0)+1);const z=[...D.entries()].map(([s,r])=>({name:s,count:r})).sort((s,r)=>r.count-s.count||s.name.localeCompare(r.name)),ae=Object.keys(((d=n==null?void 0:n.stats)==null?void 0:d.byYear)||{}).map(Number).filter(s=>!Number.isNaN(s)).sort((s,r)=>s-r),X=new Map;for(const s of h)for(const r of s.tags||[])X.set(r,(X.get(r)||0)+1);const T=["STC","HW","none","sparse","dense"].filter(s=>X.has(s)),k=new Set;let A=!1,$=!1,L=es.table,V="",m=h,q=null;function N(s){typeof c=="function"&&c(s)}function G(){var s;e.innerHTML=`
      <div class="papers-workbench" id="papersWorkbench">
        <div class="papers-sidebar-backdrop" id="papersSidebarBackdrop" hidden></div>

        <aside class="papers-sidebar" id="papersSidebar" aria-label="Paper filters">
          <div class="papers-sidebar-head">
            <span class="sidebar-title mono">FILTER WORKBENCH</span>
            <div class="sidebar-head-actions">
              <button type="button" class="papers-reset-btn mono" id="papersResetAllBtn">Reset All</button>
              <button type="button" class="icon-btn papers-sidebar-close" id="papersSidebarCloseBtn" aria-label="Close filter sidebar">×</button>
            </div>
          </div>

          <div class="papers-search-box">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" stroke-linecap="round" />
            </svg>
            <input
              type="search"
              id="papersSearch"
              class="papers-search-input"
              placeholder="Search title, mechanism, arXiv..."
              autocomplete="off"
              spellcheck="false"
              aria-label="Search papers"
            />
            <button type="button" class="papers-search-clear" id="papersSearchClear" aria-label="Clear search" hidden>×</button>
          </div>

          <div class="papers-quick-pills" id="papersQuickPills" role="group" aria-label="Quick presets">
            <button type="button" class="quick-pill is-active" data-quick="all">All ${u}</button>
            <button type="button" class="quick-pill" data-quick="frontier">2025–27 Frontier</button>
            <button type="button" class="quick-pill" data-quick="code">Official Code Only</button>
          </div>

          <div class="papers-facet">
            <div class="facet-heading mono">
              <span>DOMAINS &amp; SUBSECTIONS</span>
              <span class="facet-sub-meta">${l.length} · ${((s=n==null?void 0:n.meta)==null?void 0:s.totalSubsections)||67}</span>
            </div>
            <div class="papers-tree" id="papersTree" role="tree" aria-label="Domains and subsections"></div>
          </div>

          <div class="papers-facet">
            <div class="facet-heading mono">
              <label for="papersConceptSelect">CONCEPTS (${g.length})</label>
              <button type="button" class="facet-toggle-link mono" id="toggleAllConceptsBtn">Show all ${g.length}</button>
            </div>
            <select id="papersConceptSelect" class="facet-select">
              <option value="">All ${g.length} concepts</option>
              ${g.map(r=>`<option value="${$e(r.name)}">${$e(r.name)} (${r.count})</option>`).join("")}
            </select>
            <div class="concept-chips-wrap" id="papersConceptChips"></div>
          </div>

          <div class="papers-facet papers-facet-grid">
            <div class="facet-field">
              <label class="facet-label mono" for="papersVenueFamilySelect">VENUE FAMILY</label>
              <select id="papersVenueFamilySelect" class="facet-select">
                <option value="">All families</option>
                ${t.map(r=>`<option value="${$e(r.name)}">${$e(r.name)} (${r.count})</option>`).join("")}
              </select>
            </div>

            <div class="facet-field">
              <label class="facet-label mono" for="papersVenueBaseSelect">EXACT VENUE</label>
              <select id="papersVenueBaseSelect" class="facet-select">
                <option value="">All venues (${z.length})</option>
                ${z.map(r=>`<option value="${$e(r.name)}">${$e(r.name)} (${r.count})</option>`).join("")}
              </select>
            </div>

            <div class="facet-year-row">
              <div class="facet-field">
                <label class="facet-label mono" for="papersYearMinSelect">YEAR FROM</label>
                <select id="papersYearMinSelect" class="facet-select mono">
                  <option value="">Any</option>
                  ${ae.map(r=>`<option value="${r}">${r}</option>`).join("")}
                </select>
              </div>
              <div class="facet-field">
                <label class="facet-label mono" for="papersYearMaxSelect">YEAR TO</label>
                <select id="papersYearMaxSelect" class="facet-select mono">
                  <option value="">Any</option>
                  ${[...ae].reverse().map(r=>`<option value="${r}">${r}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="facet-field">
              <label class="facet-label mono" for="papersTagSelect">HARDWARE / IR TAG</label>
              <select id="papersTagSelect" class="facet-select">
                <option value="">All tags</option>
                ${T.map(r=>`<option value="${$e(r)}">${$e(Ri[r]||r)} (${X.get(r)})</option>`).join("")}
              </select>
            </div>
          </div>
        </aside>

        <div class="papers-main">
          <div class="papers-toolbar">
            <div class="papers-toolbar-left">
              <button type="button" class="papers-sidebar-toggle mono" id="papersSidebarToggle" aria-expanded="false" aria-controls="papersSidebar">
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M3 5h14M5 10h10M8 15h4" stroke-linecap="round" />
                </svg>
                <span>Filters</span>
                <span class="filter-count-pill mono" id="mobileFilterCount" hidden>0</span>
              </button>

              <div class="papers-match-count mono" id="papersMatchCount">
                Showing <strong>${u}</strong> of ${u}
              </div>

              <div class="active-filter-chips" id="activeFilterChips"></div>
            </div>

            <div class="papers-toolbar-right">
              <select id="papersSortSelect" class="toolbar-select mono" aria-label="Sort papers">
                <option value="section">Section Order</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title A–Z</option>
              </select>

              <div class="mode-switcher" id="papersModeSwitcher" role="group" aria-label="Display mode">
                <button type="button" class="mode-btn is-active" data-mode="table">Table</button>
                <button type="button" class="mode-btn" data-mode="grouped">Grouped</button>
                <button type="button" class="mode-btn" data-mode="cards">Cards</button>
              </div>

              <div class="export-strip" id="papersExportStrip" role="group" aria-label="Export filtered papers">
                <button type="button" class="export-mini-btn mono" data-export="bib" title="Download filtered entries as BibTeX">BibTeX</button>
                <button type="button" class="export-mini-btn mono" data-export="md" title="Download filtered entries as Markdown table">MD</button>
                <button type="button" class="export-mini-btn mono" data-export="csv" title="Download filtered entries as CSV">CSV</button>
              </div>
            </div>
          </div>

          <div class="papers-results" id="papersResults"></div>
        </div>
      </div>
    `}G();const R=e.querySelector("#papersWorkbench"),ie=e.querySelector("#papersSidebar"),de=e.querySelector("#papersSidebarBackdrop"),B=e.querySelector("#papersSidebarToggle"),j=e.querySelector("#papersSidebarCloseBtn"),se=e.querySelector("#mobileFilterCount"),E=e.querySelector("#papersSearch"),be=e.querySelector("#papersSearchClear"),K=e.querySelector("#papersQuickPills"),Pe=e.querySelector("#papersTree"),Te=e.querySelector("#papersConceptSelect"),oe=e.querySelector("#papersConceptChips"),Q=e.querySelector("#toggleAllConceptsBtn"),ue=e.querySelector("#papersVenueFamilySelect"),w=e.querySelector("#papersVenueBaseSelect"),M=e.querySelector("#papersYearMinSelect"),xe=e.querySelector("#papersYearMaxSelect"),te=e.querySelector("#papersTagSelect"),I=e.querySelector("#papersResetAllBtn"),Ze=e.querySelector("#papersMatchCount"),b=e.querySelector("#activeFilterChips"),J=e.querySelector("#papersSortSelect"),ge=e.querySelector("#papersModeSwitcher"),Me=e.querySelector("#papersExportStrip"),f=e.querySelector("#papersResults");function Se(s){$=!!s,R==null||R.classList.toggle("is-sidebar-open",$),ie==null||ie.classList.toggle("is-open",$),de&&(de.hidden=!$),B==null||B.setAttribute("aria-expanded",String($))}function Ce(s){let r=0;return s.query.trim()&&r++,s.sectionId&&r++,s.subsectionSlug&&r++,s.concept&&r++,s.venueFamily&&r++,s.venueBase&&r++,s.yearMin!==""&&r++,s.yearMax!==""&&r++,s.tag&&r++,s.codeOnly&&r++,r}function Ae(s){if(!Pe)return;const r=a.getFilteredEntries({...s,sectionId:"",subsectionSlug:""}),x=new Map,_=new Map;for(const C of r)x.set(C.sectionId,(x.get(C.sectionId)||0)+1),C.subsectionSlug&&_.set(C.subsectionSlug,(_.get(C.subsectionSlug)||0)+1);s.sectionId&&k.add(s.sectionId),Pe.innerHTML=l.map(C=>{const ce=k.has(C.id),ye=s.sectionId===C.id&&!s.subsectionSlug,Le=s.sectionId===C.id&&!!s.subsectionSlug,ke=x.get(C.id)||0,Z=ce?`
            <div class="tree-sub-list" role="group">
              ${(C.subsections||[]).map(he=>{const He=s.subsectionSlug===he.slug,Be=_.get(he.slug)||0;return`
                    <button
                      type="button"
                      class="tree-sub-btn ${He?"is-active":""} ${Be===0?"is-zero":""}"
                      data-sub-slug="${$e(he.slug)}"
                      data-sec-id="${$e(C.id)}"
                    >
                      <span class="tree-sub-label">${$e(he.title)}</span>
                      <span class="tree-count mono">${Be}</span>
                    </button>
                  `}).join("")}
            </div>
          `:"";return`
          <div class="tree-section ${ce?"is-expanded":""} ${ye||Le?"has-active":""}" role="treeitem" aria-expanded="${String(ce)}">
            <div class="tree-section-row">
              <button
                type="button"
                class="tree-chevron"
                data-toggle-sec="${$e(C.id)}"
                aria-label="${ce?"Collapse":"Expand"} ${$e(C.shortTitle)} subsections"
              >
                <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 2.5L7.5 6 4 9.5" />
                </svg>
              </button>
              <button
                type="button"
                class="tree-section-btn ${ye?"is-active":""} ${ke===0?"is-zero":""}"
                data-select-sec="${$e(C.id)}"
              >
                <span class="domain-dot" style="--dot-color: ${$e(C.color)}"></span>
                <span class="tree-sec-label">${$e(C.shortTitle||C.title)}</span>
                <span class="tree-count mono">${ke}</span>
              </button>
            </div>
            ${Z}
          </div>
        `}).join("")}function ve(s){if(!oe)return;const x=[...A?g:g.slice(0,8)];if(s.concept&&!x.some(_=>_.name===s.concept)){const _=g.find(C=>C.name===s.concept);_&&x.unshift(_)}oe.innerHTML=x.map(_=>`
          <button
            type="button"
            class="concept-filter-chip ${s.concept===_.name?"is-active":""}"
            data-concept-chip="${$e(_.name)}"
          >
            <span>${$e(_.name)}</span>
            <span class="mono">${_.count}</span>
          </button>
        `).join(""),Q&&(Q.textContent=A?"Show fewer":`Show all ${g.length}`)}function Ue(s){if(!b)return;const r=[];if(s.query.trim()&&r.push({key:"query",label:`"${s.query.trim()}"`}),s.sectionId){const x=i.get(s.sectionId);r.push({key:"sectionId",label:`Domain: ${(x==null?void 0:x.shortTitle)||s.sectionId}`})}if(s.subsectionSlug){const x=v.get(s.subsectionSlug);r.push({key:"subsectionSlug",label:`Bucket: ${(x==null?void 0:x.title)||s.subsectionSlug}`})}if(s.concept&&r.push({key:"concept",label:`Concept: ${s.concept}`}),s.venueFamily&&r.push({key:"venueFamily",label:`Family: ${s.venueFamily}`}),s.venueBase&&r.push({key:"venueBase",label:`Venue: ${s.venueBase}`}),s.yearMin!==""||s.yearMax!==""){const x=s.yearMin&&s.yearMax?`Years: ${s.yearMin}–${s.yearMax}`:s.yearMin?`Year ≥ ${s.yearMin}`:`Year ≤ ${s.yearMax}`;r.push({key:"years",label:x})}if(s.tag&&r.push({key:"tag",label:`Tag: [${s.tag}]`}),s.codeOnly&&r.push({key:"codeOnly",label:"Official Code Only"}),!r.length){b.innerHTML="";return}b.innerHTML=r.map(x=>`
            <button type="button" class="active-chip mono" data-dismiss-filter="${$e(x.key)}" title="Remove filter">
              <span>${$e(x.label)}</span>
              <span aria-hidden="true">×</span>
            </button>
          `).join("")+(r.length>1?'<button type="button" class="active-chip-clear mono" data-dismiss-filter="all">Clear all</button>':"")}function Qe(s){const r=a.isPinned(s.id);return`
      <button
        type="button"
        class="pin-btn ${r?"is-pinned":""}"
        data-action="pin"
        data-entry-id="${$e(s.id)}"
        aria-pressed="${String(r)}"
        title="${r?"Remove from Curate Stack":"Pin to Curate Stack"}"
      >${r?"★":"☆"}</button>
    `}function ee(s,r,x){if(s>=r)return"";const _=es[x]||100,C=r-s,ce=Math.min(_,C);return`
      <div class="papers-pagination">
        <span class="mono pagination-meta">Showing ${s} of ${r} matching papers</span>
        <div class="pagination-btns">
          <button type="button" class="btn-secondary mono" data-action="show-more">Show next ${ce}</button>
          <button type="button" class="btn-ghost mono" data-action="show-all">Show all ${r}</button>
        </div>
      </div>
    `}function Y(s,r){const x=s.slice(0,L);return`
      <div class="papers-table-wrap">
        <table class="papers-table">
          <thead>
            <tr>
              <th class="col-pin" aria-label="Pin">★</th>
              <th class="col-paper">Paper</th>
              <th class="col-venue">Venue</th>
              <th class="col-year">Year</th>
              <th class="col-mech">Mechanism &amp; Contribution</th>
              <th class="col-meta">Concepts &amp; Tags</th>
              <th class="col-code">Code</th>
            </tr>
          </thead>
          <tbody>${x.map(C=>{const ce=!!a.getNote(C.id).trim(),ye=ya(C.venueFamily),Le=(C.concepts||[]).slice(0,2).map(he=>`<button type="button" class="mini-concept-chip" data-action="filter-concept" data-concept="${$e(he)}">${$e(he)}</button>`).join(""),ke=(C.concepts||[]).length>2?`<span class="mini-more-pill mono">+${C.concepts.length-2}</span>`:"",Z=(C.tags||[]).map(he=>`<button type="button" class="hw-tag mono" data-action="filter-tag" data-tag="${$e(he)}">[${$e(he)}]</button>`).join("");return`
          <tr class="paper-row" data-row-id="${$e(C.id)}">
            <td class="col-pin">${Qe(C)}</td>
            <td class="col-paper">
              <div class="paper-cell-top">
                <span class="domain-dot" style="--dot-color: ${$e(C.sectionColor)}" title="${$e(C.sectionShort)}"></span>
                <button type="button" class="paper-title-btn" data-action="inspect" data-entry-id="${$e(C.id)}">
                  ${C.shortName?`<strong class="paper-short">${qt(C.shortName,r)}</strong><span class="paper-sep">: </span>`:""}
                  <span class="paper-full-title">${qt(C.title||C.label,r)}</span>
                </button>
                ${C.url?`<a class="paper-ext-link" href="${$e(C.url)}" target="_blank" rel="noopener noreferrer" title="Open paper source" aria-label="Open paper external link">↗</a>`:""}
                ${ce?`<span class="note-dot mono" data-note-indicator="${$e(C.id)}" title="Has personal note">note</span>`:""}
              </div>
              <div class="paper-cell-sub mono">
                <span>${$e(C.sectionShort)}</span>
                <span aria-hidden="true">·</span>
                <span>${$e(C.subsection)}</span>
              </div>
            </td>
            <td class="col-venue">
              ${C.venue?`<button type="button" class="venue-pill ${ye} mono" data-action="filter-venue" data-venue="${$e(C.venueBase||C.venue)}">${qt(C.venue,r)}</button>`:'<span class="muted mono">—</span>'}
            </td>
            <td class="col-year mono">${C.year??"—"}</td>
            <td class="col-mech">
              <p class="paper-mech-text">${qt(C.contribution,r)}</p>
            </td>
            <td class="col-meta">
              <div class="paper-meta-chips">
                ${Z}
                ${Le}
                ${ke}
              </div>
            </td>
            <td class="col-code mono">
              ${C.hasCode&&C.codeUrl?`<a class="code-pill mono" href="${$e(C.codeUrl)}" target="_blank" rel="noopener noreferrer">code ↗</a>`:'<span class="muted">—</span>'}
            </td>
          </tr>
        `}).join("")}</tbody>
        </table>
      </div>
      ${ee(x.length,s.length,"table")}
    `}function je(s,r){const x=s.slice(0,L),_=new Map;for(const ye of x){let Le=_.get(ye.sectionId);Le||(Le={section:i.get(ye.sectionId),subs:new Map,count:0},_.set(ye.sectionId,Le)),Le.count++;let ke=Le.subs.get(ye.subsectionSlug);ke||(ke={meta:v.get(ye.subsectionSlug),title:ye.subsection||"General",items:[]},Le.subs.set(ye.subsectionSlug,ke)),ke.items.push(ye)}return`<div class="papers-grouped">${l.filter(ye=>_.has(ye.id)).map(ye=>_.get(ye.id)).map(({section:ye,subs:Le,count:ke})=>{const Z=Be=>$e(Be).replace(/\*([^*]+)\*/g,"<em>$1</em>"),he=ye!=null&&ye.designNote?`
            <div class="design-note-box">
              <div class="design-note-label mono">DESIGN-SPACE NOTE</div>
              <p>${Z(ye.designNote)}</p>
            </div>
          `:"",He=[...Le.values()].map(Be=>{var Je;return`
              <div class="grouped-subsection">
                <div class="grouped-sub-head">
                  <h4 class="grouped-sub-title">${$e(Be.title)}</h4>
                  <span class="mono grouped-sub-count">${Be.items.length} ${Be.items.length===1?"paper":"papers"}</span>
                </div>
                ${(Je=Be.meta)!=null&&Je.note?`<p class="grouped-sub-note">${$e(Be.meta.note)}</p>`:""}
                <div class="grouped-rows">
                  ${Be.items.map(Ie=>{const Ke=ya(Ie.venueFamily),_e=!!a.getNote(Ie.id).trim();return`
                        <div class="grouped-row" data-row-id="${$e(Ie.id)}">
                          ${Qe(Ie)}
                          <div class="grouped-row-body">
                            <div class="grouped-row-top">
                              <button type="button" class="paper-title-btn" data-action="inspect" data-entry-id="${$e(Ie.id)}">
                                ${Ie.shortName?`<strong class="paper-short">${qt(Ie.shortName,r)}</strong><span class="paper-sep">: </span>`:""}
                                <span class="paper-full-title">${qt(Ie.title||Ie.label,r)}</span>
                              </button>
                              ${Ie.url?`<a class="paper-ext-link" href="${$e(Ie.url)}" target="_blank" rel="noopener noreferrer" title="Open paper">↗</a>`:""}
                              ${_e?`<span class="note-dot mono" data-note-indicator="${$e(Ie.id)}">note</span>`:""}
                            </div>
                            <p class="grouped-row-mech">${qt(Ie.contribution,r)}</p>
                          </div>
                          <div class="grouped-row-right mono">
                            ${Ie.venue?`<button type="button" class="venue-pill ${Ke} mono" data-action="filter-venue" data-venue="${$e(Ie.venueBase||Ie.venue)}">${qt(Ie.venue,r)}</button>`:""}
                            ${(Ie.tags||[]).map(Ge=>`<button type="button" class="hw-tag mono" data-action="filter-tag" data-tag="${$e(Ge)}">[${$e(Ge)}]</button>`).join("")}
                            ${Ie.hasCode&&Ie.codeUrl?`<a class="code-pill mono" href="${$e(Ie.codeUrl)}" target="_blank" rel="noopener noreferrer">code ↗</a>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `}).join("");return`
          <section class="grouped-section" style="--section-accent: ${$e((ye==null?void 0:ye.color)||"var(--amber)")}">
            <header class="grouped-section-head">
              <div class="grouped-section-title-row">
                <span class="domain-dot" style="--dot-color: ${$e((ye==null?void 0:ye.color)||"var(--amber)")}"></span>
                <h3 class="grouped-section-title">${$e((ye==null?void 0:ye.title)||"")}</h3>
                ${ye!=null&&ye.tagline?`<span class="grouped-tagline mono">${$e(ye.tagline)}</span>`:""}
              </div>
              <span class="grouped-section-count mono">${ke} shown</span>
            </header>
            ${ye!=null&&ye.intro?`<p class="grouped-section-intro">${$e(ye.intro)}</p>`:""}
            ${he}
            ${He}
          </section>
        `}).join("")}</div>${ee(x.length,s.length,"grouped")}`}function Fe(s,r){const x=s.slice(0,L);return`<div class="papers-cards-grid">${x.map(C=>{const ce=ya(C.venueFamily),ye=!!a.getNote(C.id).trim();return`
          <article class="paper-card" data-row-id="${$e(C.id)}" style="--section-accent: ${$e(C.sectionColor)}">
            <div class="paper-card-top">
              <div class="paper-card-badges">
                <span class="domain-dot" style="--dot-color: ${$e(C.sectionColor)}"></span>
                ${C.venue?`<button type="button" class="venue-pill ${ce} mono" data-action="filter-venue" data-venue="${$e(C.venueBase||C.venue)}">${qt(C.venue,r)}</button>`:""}
                ${C.year?`<span class="meta-pill mono">${C.year}</span>`:""}
                ${C.isFrontier?'<span class="frontier-pill mono">2025–27</span>':""}
                ${ye?`<span class="note-dot mono" data-note-indicator="${$e(C.id)}">note</span>`:""}
              </div>
              ${Qe(C)}
            </div>

            <div class="paper-card-title-row">
              <button type="button" class="paper-title-btn" data-action="inspect" data-entry-id="${$e(C.id)}">
                ${C.shortName?`<strong class="paper-short">${qt(C.shortName,r)}</strong><span class="paper-sep">: </span>`:""}
                <span class="paper-full-title">${qt(C.title||C.label,r)}</span>
              </button>
              ${C.url?`<a class="paper-ext-link" href="${$e(C.url)}" target="_blank" rel="noopener noreferrer" title="Open paper">↗</a>`:""}
            </div>

            <p class="paper-card-mech">${qt(C.contribution,r)}</p>

            <div class="paper-card-foot">
              <div class="paper-meta-chips">
                ${(C.tags||[]).map(Le=>`<button type="button" class="hw-tag mono" data-action="filter-tag" data-tag="${$e(Le)}">[${$e(Le)}]</button>`).join("")}
                ${(C.concepts||[]).slice(0,3).map(Le=>`<button type="button" class="mini-concept-chip" data-action="filter-concept" data-concept="${$e(Le)}">${$e(Le)}</button>`).join("")}
              </div>
              ${C.hasCode&&C.codeUrl?`<a class="code-pill mono" href="${$e(C.codeUrl)}" target="_blank" rel="noopener noreferrer">code ↗</a>`:""}
            </div>
          </article>
        `}).join("")}</div>${ee(x.length,s.length,"cards")}`}function We(s){if(!f)return;if(m=a.getFilteredEntries(s),Ze&&(Ze.innerHTML=`Showing <strong>${m.length}</strong> of ${u}`),m.length===0){f.innerHTML=`
        <div class="papers-empty">
          <h3>No papers match these filters</h3>
          <p>Try broadening the year range, clearing a concept chip, or resetting active filters.</p>
          <button type="button" class="btn-primary" data-action="reset-filters">Reset all filters</button>
        </div>
      `;return}const r=s.query.trim().toLowerCase().split(/\s+/).filter(Boolean),x=s.displayMode||"table";x==="grouped"?f.innerHTML=je(m,r):x==="cards"?f.innerHTML=Fe(m,r):f.innerHTML=Y(m,r)}function Ve(){if(!f)return;const s=f.querySelectorAll('[data-action="pin"][data-entry-id]');for(const r of s){const x=r.dataset.entryId,_=a.isPinned(x);r.classList.toggle("is-pinned",_),r.setAttribute("aria-pressed",String(_)),r.textContent=_?"★":"☆",r.title=_?"Remove from Curate Stack":"Pin to Curate Stack"}}function Oe(s){E&&document.activeElement!==E&&(E.value=s.query||""),be&&(be.hidden=!(s.query&&s.query.length>0));const r=s.yearMin==="2025"&&s.yearMax==="",x=Ce(s),_=x===0;K==null||K.querySelectorAll("[data-quick]").forEach(C=>{const ce=C.dataset.quick,ye=ce==="all"&&_||ce==="frontier"&&r||ce==="code"&&s.codeOnly;C.classList.toggle("is-active",ye)}),Te&&(Te.value=s.concept||""),ue&&(ue.value=s.venueFamily||""),w&&(w.value=s.venueBase||""),M&&(M.value=s.yearMin===""?"":String(s.yearMin)),xe&&(xe.value=s.yearMax===""?"":String(s.yearMax)),te&&(te.value=s.tag||""),J&&(J.value=s.sort||"section"),ge==null||ge.querySelectorAll("[data-mode]").forEach(C=>{C.classList.toggle("is-active",C.dataset.mode===(s.displayMode||"table"))}),I&&(I.disabled=x===0,I.classList.toggle("has-active",x>0)),se&&(se.hidden=x===0,se.textContent=String(x))}function pe(s="full"){const{filters:r}=a.getState();if(s==="pins"){Ve();return}const x=JSON.stringify(r);x!==V&&(L=es[r.displayMode||"table"]||100,V=x),Oe(r),Ae(r),ve(r),Ue(r),We(r)}return B==null||B.addEventListener("click",()=>Se(!$)),j==null||j.addEventListener("click",()=>Se(!1)),de==null||de.addEventListener("click",()=>Se(!1)),E==null||E.addEventListener("input",()=>{const s=E.value;be&&(be.hidden=s.length===0),window.clearTimeout(q),q=window.setTimeout(()=>{a.setFilters({query:s})},90)}),be==null||be.addEventListener("click",()=>{E&&(E.value="",E.focus()),a.setFilters({query:""})}),K==null||K.addEventListener("click",s=>{const r=s.target.closest("[data-quick]");if(!r)return;const{filters:x}=a.getState(),_=r.dataset.quick;if(_==="all")a.resetFilters();else if(_==="frontier"){const C=x.yearMin==="2025"&&x.yearMax==="";a.setFilters(C?{yearMin:"",yearMax:""}:{yearMin:"2025",yearMax:""})}else _==="code"&&a.setFilters({codeOnly:!x.codeOnly})}),Pe==null||Pe.addEventListener("click",s=>{const r=s.target.closest("[data-toggle-sec]");if(r){const C=r.dataset.toggleSec;k.has(C)?k.delete(C):k.add(C),Ae(a.getState().filters);return}const x=s.target.closest("[data-select-sec]");if(x){const C=x.dataset.selectSec,{filters:ce}=a.getState();ce.sectionId===C&&!ce.subsectionSlug?a.setFilters({sectionId:"",subsectionSlug:""}):(k.add(C),a.setFilters({sectionId:C,subsectionSlug:""}));return}const _=s.target.closest("[data-sub-slug]");if(_){const C=_.dataset.subSlug,ce=_.dataset.secId,{filters:ye}=a.getState();ye.subsectionSlug===C?a.setFilters({subsectionSlug:""}):(k.add(ce),a.setFilters({sectionId:ce,subsectionSlug:C}))}}),Te==null||Te.addEventListener("change",()=>{a.setFilters({concept:Te.value})}),oe==null||oe.addEventListener("click",s=>{const r=s.target.closest("[data-concept-chip]");if(!r)return;const x=r.dataset.conceptChip,_=a.getState().filters.concept;a.setFilters({concept:_===x?"":x})}),Q==null||Q.addEventListener("click",()=>{A=!A,ve(a.getState().filters)}),ue==null||ue.addEventListener("change",()=>{a.setFilters({venueFamily:ue.value})}),w==null||w.addEventListener("change",()=>{a.setFilters({venueBase:w.value})}),M==null||M.addEventListener("change",()=>{a.setFilters({yearMin:M.value})}),xe==null||xe.addEventListener("change",()=>{a.setFilters({yearMax:xe.value})}),te==null||te.addEventListener("change",()=>{a.setFilters({tag:te.value})}),I==null||I.addEventListener("click",()=>{a.resetFilters()}),J==null||J.addEventListener("change",()=>{a.setFilters({sort:J.value})}),ge==null||ge.addEventListener("click",s=>{const r=s.target.closest("[data-mode]");r&&a.setFilters({displayMode:r.dataset.mode})}),b==null||b.addEventListener("click",s=>{const r=s.target.closest("[data-dismiss-filter]");if(!r)return;const x=r.dataset.dismissFilter;x==="all"?a.resetFilters():x==="years"?a.setFilters({yearMin:"",yearMax:""}):x==="codeOnly"?a.setFilters({codeOnly:!1}):x==="sectionId"?a.setFilters({sectionId:"",subsectionSlug:""}):a.setFilters({[x]:""})}),Me==null||Me.addEventListener("click",s=>{const r=s.target.closest("[data-export]");if(!r)return;const x=r.dataset.export;if(!m.length){N("No matching papers to export");return}const _=m.length;if(x==="bib"){const C=m.map(Ga).join(`

`)+`
`;Ea(`sparse-atlas-filtered-${_}.bib`,C,"application/x-bibtex;charset=utf-8"),N(`Downloaded ${_} ${_===1?"paper":"papers"} as BibTeX`)}else if(x==="md"){const C=`| Paper | Venue | Contribution | Code |
|---|---|---|---|`,ce=m.map(ns).join(`
`);Ea(`sparse-atlas-filtered-${_}.md`,`${C}
${ce}
`,"text/markdown;charset=utf-8"),N(`Downloaded ${_} ${_===1?"paper":"papers"} as Markdown`)}else if(x==="csv"){const C=Ls(m);Ea(`sparse-atlas-filtered-${_}.csv`,C,"text/csv;charset=utf-8"),N(`Downloaded ${_} ${_===1?"paper":"papers"} as CSV`)}}),f==null||f.addEventListener("click",s=>{const r=s.target.closest("[data-action]");if(!r)return;const x=r.dataset.action;if(x==="pin"){const _=r.dataset.entryId,C=a.entryById.get(_);if(!C)return;const ce=a.togglePin(_);N(ce?`Pinned "${C.shortName||C.title}" to Curate Stack`:`Removed "${C.shortName||C.title}" from Curate Stack`);return}if(x==="inspect"){const _=a.entryById.get(r.dataset.entryId);_&&typeof p=="function"&&p(_);return}if(x==="filter-concept"){a.setFilters({concept:r.dataset.concept});return}if(x==="filter-tag"){a.setFilters({tag:r.dataset.tag});return}if(x==="filter-venue"){a.setFilters({venueBase:r.dataset.venue});return}if(x==="show-more"){const _=a.getState().filters.displayMode||"table";L+=es[_]||100,We(a.getState().filters);return}if(x==="show-all"){L=m.length,We(a.getState().filters);return}x==="reset-filters"&&a.resetFilters()}),a.subscribe((s,r)=>{if(s.activeView!=="papers"||r==="view")return;const x=e.closest(".workspace");x&&x.hidden||(r==="pins"?Ve():r==="notes"?We(s.filters):pe(r))}),pe(),{refresh:()=>pe("full")}}function it(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Hi=[{id:"silicon-2026",title:"2026 MICRO / ISCA Silicon Stack",subtitle:"Latest sparse GEMM, tensor, MoE-switch, bit-level, and near-memory accelerator silicon.",accent:"var(--amber)",papers:[{id:"p-0130",name:"SegFold"},{id:"p-0131",name:"TensorPrism"},{id:"p-0137",name:"Sparse by Command"},{id:"p-0398",name:"Gossamer"},{id:"p-0625",name:"NOVA"},{id:"p-0387",name:"DySHARP"},{id:"p-0135",name:"BitRed"},{id:"p-0379",name:"SPARTA"}]},{id:"native-sparse-attn",title:"Native Sparse Attention Wave",subtitle:"Hardware-aligned block attention, trainable routing, and million-token KV engines.",accent:"var(--teal)",papers:[{id:"p-0294",name:"FlashAttention-4"},{id:"p-0318",name:"NSA"},{id:"p-0319",name:"MoBA"},{id:"p-0324",name:"DSA"},{id:"p-0331",name:"DeepSeek-V4"},{id:"p-0332",name:"MSA2"},{id:"p-0333",name:"QSA"},{id:"p-0330",name:"ECHO"}]},{id:"nm-sub8bit",title:"N:M & Sub-8-Bit Tensor Core Stack",subtitle:"2:4 Ampere/Hopper recipes, vectorized N:M kernels, ternary 1.58-bit, and FP4 co-design.",accent:"var(--orange)",papers:[{id:"p-0138",name:"ASP"},{id:"p-0151",name:"MaskLLM"},{id:"p-0165",name:"VENOM"},{id:"p-0168",name:"Coruscant"},{id:"p-0210",name:"MP-SpMM"},{id:"p-0211",name:"SptcAttn"},{id:"p-0156",name:"Sparse-BitNet"},{id:"p-0158",name:"VR-SparseQuant"}]},{id:"kv-moe-systems",title:"LLM KV-Cache & MoE Systems",subtitle:"Heavy-hitter eviction, attention sinks, expert specialization, pruning, and IO-aware MoE.",accent:"var(--coral)",papers:[{id:"p-0241",name:"H2O"},{id:"p-0242",name:"StreamingLLM"},{id:"p-0256",name:"DeepSeekMoE"},{id:"p-0252",name:"ThinKV"},{id:"p-0253",name:"MoEZip"},{id:"p-0262",name:"REAP"},{id:"p-0265",name:"StreamEP"},{id:"p-0514",name:"SonicMoE"}]}],Di={ISCA:"arch",MICRO:"arch",HPCA:"arch",ASPLOS:"arch",DAC:"eda",ICCAD:"eda",FPGA:"eda",MLSys:"systems",SC:"systems",ICLR:"ml",NeurIPS:"ml",ICML:"ml",ACL:"ml"},Gi={"why-sparsity-works":"ml","llm-sparsity":"ml","sparse-attention":"ml","structured-nm-sparsity":"ml","accelerator-architectures":"arch","transformer-llm-hardware":"arch","pim-analog-fpga-neuromorphic":"arch","gnn-and-graph":"arch","gpu-kernels-and-systems":"systems","modeling-and-compilers":"systems"},Vi={ml:["ISCA","MICRO","ASPLOS","HPCA","FPGA"],arch:["MLSys","NeurIPS","ICLR","FPGA","SC"],systems:["ISCA","MICRO","ASPLOS","MLSys","ICLR"]};function qi(e){const n=Array.isArray(e==null?void 0:e.sections)?e.sections:[],a=(e==null?void 0:e.heatmap)||{venues:[],cells:{}},p=(a.venues||[]).filter(v=>v!=="arXiv"&&Di[v]),c=a.cells||{},h=new Map;for(const v of p){let t=0;for(const D of n)t+=c[`${D.id}|${v}`]||0;h.set(v,t)}const l=[];for(const v of n){if(v.id==="resources"||v.id==="why-sparsity-works")continue;const t=Gi[v.id]||"ml",D=Vi[t]||[],z=p.map(ae=>({v:ae,count:c[`${v.id}|${ae}`]||0})).filter(ae=>ae.count>0).sort((ae,X)=>X.count-ae.count).slice(0,2);for(const ae of D){if(!p.includes(ae))continue;const X=c[`${v.id}|${ae}`]||0;if(X>1)continue;const T=h.get(ae)||0,k=(v.frontierCount||0)*2.4+(v.count||0)*.8+T*.5+(X===0?18:6),A=z.length?z.map($=>`${$.v} (${$.count})`).join(" & "):"adjacent venues";l.push({section:v,venue:ae,cellCount:X,score:k,anchorText:A})}}l.sort((v,t)=>t.score-v.score);const g=[],u=new Set,i=new Map;for(const v of l)if(!u.has(v.section.id)&&!((i.get(v.venue)||0)>=2)&&(u.add(v.section.id),i.set(v.venue,(i.get(v.venue)||0)+1),g.push(v),g.length>=6))break;return g}function ji(e,n,a,{onInspect:p,onToast:c}={}){if(!e)return{refresh(){}};const h=Array.isArray(n==null?void 0:n.entries)?n.entries:[],l=Array.isArray(n==null?void 0:n.sections)?n.sections:[],g=qi(n),u=Hi.map(k=>{const A=[],$=[];for(const L of k.papers){let V=L.id?a.entryById.get(L.id):null;if(!V){const m=L.name.toLowerCase();V=h.find(q=>(q.shortName||"").toLowerCase()===m)||h.find(q=>(q.shortName||"").toLowerCase().startsWith(m))||h.find(q=>(q.label||"").toLowerCase().startsWith(m))}V&&!A.includes(V.id)&&(A.push(V.id),$.push(V.shortName||L.name))}return{...k,ids:A,labels:$}}),i=new Map(u.map(k=>[k.id,k]));function v(k){typeof c=="function"&&c(k)}function t(){const{pinnedIds:k}=a.getState(),A=[];for(const $ of k){const L=a.entryById.get($);L&&A.push(L)}return A}function D(k){const A=k.length;if(A===0)return"";const $=new Map;for(const j of k){const se=$.get(j.sectionId)||{id:j.sectionId,label:j.sectionShort||j.sectionTitle,color:j.sectionColor||"var(--amber)",count:0};se.count++,$.set(j.sectionId,se)}const L=[...$.values()].sort((j,se)=>se.count-j.count);let V=0,m=0,q=0;for(const j of k)!j.year||j.year<=2022?V++:j.year<=2024?m++:q++;let N=0,G=0,R=0,ie=0;for(const j of k)j.hasCode&&ie++,j.venueFamily==="Architecture"||j.venueFamily==="EDA, FPGA & Silicon"?N++:j.venueFamily==="Systems & HPC"?G++:R++;let de=`Balanced across ${L.length} of ${l.length} domains with ${ie}/${A} official code artifacts.`;A>=2&&(N===0?de="Zero Architecture / Silicon venues yet — consider pinning 1–2 ISCA, MICRO, or HPCA papers for hardware grounding.":R===0?de="Zero ML / Theory papers yet — consider pinning an algorithmic baseline (NeurIPS / ICLR / ICML) to anchor accuracy vs. hardware tradeoffs.":V===0&&q>=Math.ceil(A*.7)?de=`Heavily 2025–27 frontier (${q}/${A}) — consider pinning 1–2 pre-2023 foundational ancestors to strengthen lineage.`:G===0&&(de="No Systems / HPC kernel papers yet — consider adding an MLSys, SC, or PPoPP kernel paper to bridge algorithms and silicon."));const B=j=>A?Math.round(j/A*100):0;return`
      <section class="curate-telemetry" aria-label="Stack coverage telemetry">
        <div class="telemetry-grid">
          <div class="telemetry-card">
            <div class="telemetry-card-head mono">
              <span>DOMAIN COVERAGE</span>
              <strong>${L.length} / ${l.length}</strong>
            </div>
            <div class="telemetry-bar" role="img" aria-label="Domain breakdown bar">
              ${L.map(j=>`<span class="telemetry-seg" style="width: ${j.count/A*100}%; background: ${it(j.color)}" title="${it(j.label)}: ${j.count}"></span>`).join("")}
            </div>
            <div class="telemetry-legend mono">
              ${L.slice(0,4).map(j=>`
                    <span class="telemetry-legend-item">
                      <span class="domain-dot" style="--dot-color: ${it(j.color)}"></span>
                      ${it(j.label)} (${j.count})
                    </span>
                  `).join("")}
              ${L.length>4?`<span class="telemetry-legend-item muted">+${L.length-4} more</span>`:""}
            </div>
          </div>

          <div class="telemetry-card">
            <div class="telemetry-card-head mono">
              <span>ERA DISTRIBUTION</span>
              <strong>${B(q)}% FRONTIER</strong>
            </div>
            <div class="telemetry-bar" role="img" aria-label="Era breakdown bar">
              ${V?`<span class="telemetry-seg seg-foundation" style="width: ${V/A*100}%" title="≤2022 Foundation: ${V}"></span>`:""}
              ${m?`<span class="telemetry-seg seg-wave" style="width: ${m/A*100}%" title="2023–24 Wave: ${m}"></span>`:""}
              ${q?`<span class="telemetry-seg seg-frontier" style="width: ${q/A*100}%" title="2025–27 Frontier: ${q}"></span>`:""}
            </div>
            <div class="telemetry-legend mono">
              <span class="telemetry-legend-item"><span class="legend-swatch seg-foundation"></span>≤2022 (${V})</span>
              <span class="telemetry-legend-item"><span class="legend-swatch seg-wave"></span>2023–24 (${m})</span>
              <span class="telemetry-legend-item"><span class="legend-swatch seg-frontier"></span>2025–27 (${q})</span>
            </div>
          </div>

          <div class="telemetry-card">
            <div class="telemetry-card-head mono">
              <span>HARDWARE VS. ML BALANCE</span>
              <strong>${ie}/${A} CODE</strong>
            </div>
            <div class="telemetry-bar" role="img" aria-label="Hardware vs ML balance bar">
              ${N?`<span class="telemetry-seg seg-hw" style="width: ${N/A*100}%" title="Hardware & Silicon: ${N}"></span>`:""}
              ${G?`<span class="telemetry-seg seg-sys" style="width: ${G/A*100}%" title="Systems & HPC: ${G}"></span>`:""}
              ${R?`<span class="telemetry-seg seg-ml" style="width: ${R/A*100}%" title="ML, Theory & arXiv: ${R}"></span>`:""}
            </div>
            <div class="telemetry-legend mono">
              <span class="telemetry-legend-item"><span class="legend-swatch seg-hw"></span>Silicon (${N})</span>
              <span class="telemetry-legend-item"><span class="legend-swatch seg-sys"></span>Systems (${G})</span>
              <span class="telemetry-legend-item"><span class="legend-swatch seg-ml"></span>ML/arXiv (${R})</span>
            </div>
          </div>
        </div>

        <div class="telemetry-hint">
          <span class="telemetry-hint-badge mono">GAP CHECK</span>
          <span>${it(de)}</span>
        </div>
      </section>
    `}function z(k){return k.length?`
      <section class="curate-table-section" aria-label="Side-by-side paper comparison">
        <div class="curate-section-head">
          <h3 class="curate-section-title">Side-by-Side Comparison &amp; Research Notes</h3>
          <span class="mono curate-section-sub">Notes auto-save locally to your browser and export with CSV</span>
        </div>
        <div class="curate-table-wrap">
          <table class="curate-table">
            <thead>
              <tr>
                <th class="curate-col-paper">Paper</th>
                <th class="curate-col-venue">Venue / Year</th>
                <th class="curate-col-domain">Domain</th>
                <th class="curate-col-mech">Mechanism &amp; Tags</th>
                <th class="curate-col-code">Code</th>
                <th class="curate-col-notes">Your Notes</th>
                <th class="curate-col-remove" aria-label="Remove"></th>
              </tr>
            </thead>
            <tbody>${k.map($=>{const L=ya($.venueFamily),V=a.getNote($.id);return`
          <tr class="curate-row" data-curate-id="${it($.id)}">
            <td class="curate-col-paper">
              <div class="paper-cell-top">
                <button type="button" class="paper-title-btn" data-curate-inspect="${it($.id)}">
                  ${$.shortName?`<strong class="paper-short">${it($.shortName)}</strong><span class="paper-sep">: </span>`:""}
                  <span class="paper-full-title">${it($.title||$.label)}</span>
                </button>
                ${$.url?`<a class="paper-ext-link" href="${it($.url)}" target="_blank" rel="noopener noreferrer" title="Open paper">↗</a>`:""}
              </div>
              <div class="curate-sub-meta mono">${it($.subsection)}</div>
            </td>
            <td class="curate-col-venue">
              <div class="curate-venue-stack">
                ${$.venue?`<span class="venue-pill ${L} mono">${it($.venue)}</span>`:'<span class="muted mono">—</span>'}
                ${$.year?`<span class="mono curate-year">${$.year}</span>`:""}
              </div>
            </td>
            <td class="curate-col-domain">
              <span class="curate-domain-pill mono">
                <span class="domain-dot" style="--dot-color: ${it($.sectionColor)}"></span>
                ${it($.sectionShort)}
              </span>
            </td>
            <td class="curate-col-mech">
              <p class="paper-mech-text">${it($.contribution)}</p>
              ${($.tags||[]).length?`<div class="curate-tags">${$.tags.map(m=>`<span class="hw-tag mono">[${it(m)}]</span>`).join("")}</div>`:""}
            </td>
            <td class="curate-col-code mono">
              ${$.hasCode&&$.codeUrl?`<a class="code-pill mono" href="${it($.codeUrl)}" target="_blank" rel="noopener noreferrer">code ↗</a>`:'<span class="muted">—</span>'}
            </td>
            <td class="curate-col-notes">
              <textarea
                class="curate-note-input"
                rows="2"
                data-note-id="${it($.id)}"
                placeholder="Add comparison note..."
                aria-label="Personal note for ${it($.shortName||$.title)}"
              >${it(V)}</textarea>
            </td>
            <td class="curate-col-remove">
              <button type="button" class="curate-remove-btn" data-curate-remove="${it($.id)}" aria-label="Remove ${it($.shortName||$.title)} from stack" title="Remove from stack">×</button>
            </td>
          </tr>
        `}).join("")}</tbody>
          </table>
        </div>
      </section>
    `:`
        <div class="curate-empty">
          <div class="curate-empty-icon mono" aria-hidden="true">☆</div>
          <h3>Your Curate Stack is empty</h3>
          <p>
            Click <strong>☆</strong> on any paper in <strong>Papers</strong>, <strong>Graphs &amp; Plots</strong>, <strong>Design Lab</strong>, or the <strong>Inspector</strong> — or load one of the 4 curated Starter Stacks above in one click.
          </p>
          <button type="button" class="btn-primary" data-curate-action="open-papers">Browse all ${h.length} papers →</button>
        </div>
      `}function ae(k){return`
      <section class="starter-stacks-section ${k?"":"is-featured"}" aria-label="Curated starter stacks">
        <div class="curate-section-head">
          <div>
            <h3 class="curate-section-title">One-Click Starter Stacks</h3>
            <p class="curate-section-desc">Load a verified 8-paper reading stack for instant comparison, BibTeX export, or gap analysis.</p>
          </div>
          <span class="mono curate-section-sub">4 CURATED BUNDLES</span>
        </div>

        <div class="starter-stacks-grid">
          ${u.map(A=>`
                <article class="starter-stack-card" style="--stack-accent: ${A.accent}">
                  <div class="starter-stack-top">
                    <strong class="starter-stack-title">${it(A.title)}</strong>
                    <span class="mono starter-stack-count">${A.ids.length} papers</span>
                  </div>
                  <p class="starter-stack-sub">${it(A.subtitle)}</p>
                  <div class="starter-stack-preview mono">
                    ${A.labels.map($=>`<span class="stack-preview-pill">${it($)}</span>`).join("")}
                  </div>
                  <div class="starter-stack-actions">
                    <button type="button" class="btn-secondary mono" data-load-stack="${it(A.id)}">Load Stack</button>
                    ${k?`<button type="button" class="btn-ghost mono" data-merge-stack="${it(A.id)}">+ Merge</button>`:""}
                  </div>
                </article>
              `).join("")}
        </div>
      </section>
    `}function X(){return g.length?`
      <section class="whitespace-panel" aria-label="Research white-space opportunities">
        <div class="curate-section-head">
          <div>
            <h3 class="curate-section-title">Research White-Space Ideas</h3>
            <p class="curate-section-desc">
              Live scan of <code>atlas.heatmap</code>: high-velocity domains with only 0–1 papers in a major sister venue — prime territory for cross-community co-design papers.
            </p>
          </div>
          <span class="mono curate-section-sub">LIVE HEATMAP SCAN · TOP ${g.length}</span>
        </div>

        <div class="whitespace-grid">
          ${g.map(k=>`
                <article class="whitespace-card">
                  <div class="whitespace-top">
                    <span class="whitespace-domain mono">
                      <span class="domain-dot" style="--dot-color: ${it(k.section.color)}"></span>
                      ${it(k.section.shortTitle)}
                    </span>
                    <span class="whitespace-gap-pill mono">× ${it(k.venue)} · ${k.cellCount} ${k.cellCount===1?"paper":"papers"}</span>
                  </div>
                  <p class="whitespace-desc">
                    <strong>${k.section.count} papers</strong> overall (${k.section.frontierCount} in 2025–27), anchored in ${it(k.anchorText)}, yet only <strong>${k.cellCount}</strong> at <strong>${it(k.venue)}</strong>.
                  </p>
                  <div class="whitespace-actions">
                    <button type="button" class="btn-secondary mono" data-ws-papers="${it(k.section.id)}">Inspect Domain in Papers →</button>
                    <button type="button" class="btn-ghost mono" data-ws-explore>Open Heatmap</button>
                  </div>
                </article>
              `).join("")}
        </div>
      </section>
    `:""}function T(){const k=t(),A=k.length,$=A===0?"disabled":"";e.innerHTML=`
      <div class="curate-studio">
        <header class="curate-header">
          <div class="curate-header-left">
            <div class="curate-eyebrow mono">CURATE &amp; COMPARE RESEARCH STUDIO</div>
            <h2 class="curate-title">
              <span class="mono curate-count-num">${A}</span>
              ${A===1?"Pinned Paper":"Pinned Papers"}
            </h2>
          </div>

          <div class="curate-actions" role="group" aria-label="Stack export and management">
            <button type="button" class="btn-primary mono" data-curate-action="download-bib" ${$}>Download .bib</button>
            <button type="button" class="btn-secondary mono" data-curate-action="copy-md" ${$}>Copy Markdown</button>
            <button type="button" class="btn-secondary mono" data-curate-action="download-csv" ${$}>Download .csv</button>
            <button type="button" class="btn-secondary mono" data-curate-action="copy-share" ${$}>Copy Share Link</button>
            <button type="button" class="btn-danger-ghost mono" data-curate-action="clear-stack" ${$}>Clear Stack</button>
          </div>
        </header>

        ${A===0?ae(!1):""}
        ${D(k)}
        ${z(k)}
        ${A>0?ae(!0):""}
        ${X()}
      </div>
    `}return e.addEventListener("click",async k=>{const A=k.target.closest("[data-curate-action]");if(A){const N=A.dataset.curateAction,G=t(),R=G.length;if(N==="open-papers"){a.setView("papers");return}if(R===0)return;if(N==="download-bib"){const ie=G.map(Ga).join(`

`)+`
`;Ea(`sparse-atlas-stack-${R}.bib`,ie,"application/x-bibtex;charset=utf-8"),v(`Downloaded ${R} ${R===1?"paper":"papers"} as BibTeX`)}else if(N==="copy-md"){const ie=`| Paper | Venue | Contribution | Code |
|---|---|---|---|`,de=G.map(ns).join(`
`),B=await La(`${ie}
${de}`);v(B?`Copied ${R}-row Markdown table to clipboard`:"Could not copy Markdown")}else if(N==="download-csv"){const{notes:ie}=a.getState(),de=Ls(G,ie);Ea(`sparse-atlas-stack-${R}.csv`,de,"text/csv;charset=utf-8"),v(`Downloaded ${R} ${R===1?"paper":"papers"} + notes as CSV`)}else if(N==="copy-share"){const ie=G.map(j=>j.id).join(","),de=`${window.location.origin}${window.location.pathname}#view=curate&stack=${encodeURIComponent(ie)}`,B=await La(de);v(B?"Copied shareable stack URL to clipboard":"Could not copy share URL")}else N==="clear-stack"&&(a.setPinnedIds([]),v("Cleared Curate Stack"));return}const $=k.target.closest("[data-load-stack]");if($){const N=i.get($.dataset.loadStack);if(!N)return;a.setPinnedIds(N.ids),v(`Loaded "${N.title}" (${N.ids.length} papers)`);return}const L=k.target.closest("[data-merge-stack]");if(L){const N=i.get(L.dataset.mergeStack);if(!N)return;const G=[...new Set([...a.getState().pinnedIds,...N.ids])];a.setPinnedIds(G),v(`Merged "${N.title}" — ${G.length} total pinned`);return}const V=k.target.closest("[data-curate-inspect]");if(V){const N=a.entryById.get(V.dataset.curateInspect);N&&typeof p=="function"&&p(N);return}const m=k.target.closest("[data-curate-remove]");if(m){const N=m.dataset.curateRemove,G=a.entryById.get(N);a.togglePin(N),G&&v(`Removed "${G.shortName||G.title}" from Curate Stack`);return}const q=k.target.closest("[data-ws-papers]");if(q){const N=q.dataset.wsPapers;a.setFilters({sectionId:N},{openPapers:!0,reset:!0});return}k.target.closest("[data-ws-explore]")&&a.setView("explore")}),e.addEventListener("input",k=>{const A=k.target.closest(".curate-note-input[data-note-id]");A&&a.setNote(A.dataset.noteId,A.value,{silent:!0})}),a.subscribe((k,A)=>{if(k.activeView!=="curate"||A==="view")return;const $=e.closest(".workspace");if(!($&&$.hidden)){if(A==="pins"||A==="hash")T();else if(A==="notes"){const L=e.querySelectorAll(".curate-note-input[data-note-id]");for(const V of L){if(document.activeElement===V)continue;const m=a.getNote(V.dataset.noteId);V.value!==m&&(V.value=m)}}}}),T(),{refresh:()=>T()}}function Ca(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Aa(e){return`${e} ${e===1?"paper":"papers"}`}function Ui(e,n,{onInspect:a,onToggleTheme:p}={}){var se;const c=document.getElementById("cmdModal"),h=document.getElementById("cmdBackdrop"),l=document.getElementById("cmdInput"),g=document.getElementById("cmdResults"),u=document.getElementById("openCmdBtn"),i=document.getElementById("cmdEscBtn"),v=Array.isArray(e==null?void 0:e.entries)?e.entries:[],t=Array.isArray(e==null?void 0:e.sections)?e.sections:[],D=Array.isArray((se=e==null?void 0:e.concepts)==null?void 0:se.nodes)?e.concepts.nodes:[],z=new Map;for(const E of v)E.venueBase&&z.set(E.venueBase,(z.get(E.venueBase)||0)+1);const ae=[...z.entries()].map(([E,be])=>({venue:E,count:be})).sort((E,be)=>be.count-E.count||E.venue.localeCompare(be.venue)),X=v.map(E=>({entry:E,shortLower:(E.shortName||"").toLowerCase(),titleLower:(E.title||E.label||"").toLowerCase(),blob:[E.shortName,E.label,E.title,E.venue,E.venueBase,E.sectionShort,E.subsection,E.contribution,...E.concepts||[],...E.tags||[],E.arxivId,E.year?String(E.year):""].filter(Boolean).join(" ").toLowerCase()})),T=[{id:"ws-start",label:"Switch to Start & 3D Constellation",subtitle:"Interactive 769-paper 3D WebGL constellation & studio overview",keywords:"start home 3d constellation webgl overview",badge:"WORKSPACE",run:()=>n.setView("start")},{id:"ws-explore",label:"Switch to Graphs & Plots",subtitle:"Concept force graph, 40-year streamgraph, heatmap, treemap & scatter",keywords:"graphs plots explore d3 chart heatmap streamgraph treemap scatter network",badge:"WORKSPACE",run:()=>n.setView("explore")},{id:"ws-lab",label:"Switch to Design Lab",subtitle:"Roofline simulator, 8×8 compression grid, guided curricula & taxonomy",keywords:"design lab roofline simulator learn curriculum taxonomy 2:4 csr",badge:"WORKSPACE",run:()=>n.setView("lab")},{id:"ws-papers",label:"Switch to Papers",subtitle:`2-pane searchable workbench across all ${v.length} papers`,keywords:"papers workbench table search filter index list",badge:"WORKSPACE",run:()=>n.setView("papers")},{id:"ws-curate",label:"Switch to Curate",subtitle:"Pinned reading stack, side-by-side notes, white-space ideas & export",keywords:"curate stack pinned compare bibtex export notes whitespace",badge:"WORKSPACE",run:()=>n.setView("curate")},{id:"act-theme",label:"Toggle Theme",subtitle:"Switch between precision carbon dark mode and Swiss light mode",keywords:"theme dark light color mode appearance",badge:"ACTION",run:()=>{typeof p=="function"&&p()}}],A=["p-0294","p-0318","p-0130","p-0138","p-0241","p-0560"].map(E=>n.entryById.get(E)).filter(Boolean);let $=!1,L=[],V=0,m=null;function q(E,be){for(let K=0;K<be.length;K++)if(!E.includes(be[K]))return!1;return!0}function N(E){const be=E.trim(),K=be.toLowerCase().split(/\s+/).filter(Boolean),Pe=[],Te=K.length?T.filter(M=>q(`${M.label} ${M.subtitle} ${M.keywords}`.toLowerCase(),K)):T;Te.length&&Pe.push({title:"Workspaces & Actions",items:Te.map(M=>({type:"action",title:M.label,subtitle:M.subtitle,meta:M.badge,run:M.run}))});const oe=K.length?D.filter(M=>q(`${M.name} ${M.id}`.toLowerCase(),K)):D.slice(0,6);oe.length&&Pe.push({title:K.length?"Concepts":"Top Concepts",items:oe.slice(0,K.length?8:6).map(M=>({type:"concept",title:M.name,subtitle:`Filter Papers by concept · ${M.frontierCount||0} in 2025–27`,meta:Aa(M.count),run:()=>n.setFilters({concept:M.name},{openPapers:!0,reset:!0})}))});const Q=K.length?t.filter(M=>q(`${M.title} ${M.shortTitle} ${M.tagline||""} ${M.id}`.toLowerCase(),K)):t.slice(0,5);Q.length&&Pe.push({title:K.length?"Sections":"Research Domains",items:Q.slice(0,K.length?6:5).map(M=>({type:"section",title:M.shortTitle||M.title,subtitle:M.tagline?`${M.tagline} — ${M.title}`:M.title,meta:Aa(M.count),dotColor:M.color,run:()=>n.setFilters({sectionId:M.id},{openPapers:!0,reset:!0})}))});const ue=K.length?ae.filter(M=>q(M.venue.toLowerCase(),K)):ae.slice(0,6);ue.length&&Pe.push({title:K.length?"Venues":"Top Venues",items:ue.slice(0,(K.length,6)).map(M=>({type:"venue",title:M.venue,subtitle:`Filter Papers published at ${M.venue}`,meta:Aa(M.count),run:()=>n.setFilters({venueBase:M.venue},{openPapers:!0,reset:!0})}))});let w=[];if(!K.length)w=A;else{const M=be.toLowerCase(),xe=[];for(let te=0;te<X.length;te++){const I=X[te];if(!q(I.blob,K))continue;let Ze=10;I.shortLower===M?Ze+=200:I.shortLower&&I.shortLower.startsWith(M)?Ze+=120:I.titleLower.startsWith(M)?Ze+=90:I.shortLower&&I.shortLower.includes(M)?Ze+=60:I.titleLower.includes(M)&&(Ze+=40),I.entry.isFrontier&&(Ze+=8),I.entry.hasCode&&(Ze+=3),xe.push({entry:I.entry,score:Ze})}xe.sort((te,I)=>I.score-te.score||(I.entry.year??0)-(te.entry.year??0)),w=xe.map(te=>te.entry)}if(w.length){const M=K.length?14:6,xe=w.slice(0,M).map(te=>({type:"paper",title:te.shortName?`${te.shortName}: ${te.title}`:te.label,subtitle:te.contribution||te.sectionShort,meta:te.venue||(te.year?String(te.year):""),venueFamily:te.venueFamily,dotColor:te.sectionColor,hasCode:te.hasCode,run:()=>{typeof a=="function"&&a(te)}}));K.length&&xe.push({type:"search-all",title:`Search "${be}" in Papers Workbench →`,subtitle:`View all ${Aa(w.length)} matching "${be}"`,meta:Aa(w.length),run:()=>n.setFilters({query:be},{openPapers:!0,reset:!0})}),Pe.push({title:K.length?`Papers (${Aa(w.length)})`:"Landmark Papers",items:xe})}return Pe}function G(E){if(!g)return;const be=N(E);if(L=[],V=0,!be.length){g.innerHTML=`
        <div class="cmd-empty">
          <p>No matches for <strong>"${Ca(E)}"</strong>.</p>
          <span class="mono">Try a venue (ISCA, NeurIPS, MICRO), a concept (2:4, MoE, KV-Cache), or a paper name.</span>
        </div>
      `;return}let K="";for(const Pe of be){K+=`<div class="cmd-group-label mono">${Ca(Pe.title)}</div>`;for(const Te of Pe.items){const oe=L.length;L.push(Te);const Q=Te.dotColor?`<span class="domain-dot" style="--dot-color: ${Ca(Te.dotColor)}"></span>`:"",ue=Te.type==="paper"&&Te.venueFamily?`cmd-item-meta venue-pill ${ya(Te.venueFamily)} mono`:"cmd-item-meta mono";K+=`
          <button
            type="button"
            class="cmd-item ${oe===0?"is-selected":""}"
            role="option"
            aria-selected="${oe===0?"true":"false"}"
            data-cmd-index="${oe}"
          >
            <div class="cmd-item-main">
              <div class="cmd-item-title">
                ${Q}
                <span>${Ca(Te.title)}</span>
                ${Te.hasCode?'<span class="cmd-code-tag mono">code</span>':""}
              </div>
              ${Te.subtitle?`<div class="cmd-item-sub">${Ca(Te.subtitle)}</div>`:""}
            </div>
            ${Te.meta?`<span class="${ue}">${Ca(Te.meta)}</span>`:""}
          </button>
        `}}g.innerHTML=K,g.scrollTop=0}function R(E){if(!L.length||!g)return;const be=(E%L.length+L.length)%L.length;V=be;const K=g.querySelector(".cmd-item.is-selected");K&&(K.classList.remove("is-selected"),K.setAttribute("aria-selected","false"));const Pe=g.querySelector(`[data-cmd-index="${be}"]`);Pe&&(Pe.classList.add("is-selected"),Pe.setAttribute("aria-selected","true"),Pe.scrollIntoView({block:"nearest"}))}function ie(E){const be=L[E];be&&(B(),be.run())}function de(){!c||!h||($||(m=document.activeElement instanceof HTMLElement?document.activeElement:null),$=!0,h.hidden=!1,c.hidden=!1,requestAnimationFrame(()=>{h.classList.add("is-open"),c.classList.add("is-open")}),l&&(l.value="",G(""),l.focus()))}function B(){!$||!c||!h||($=!1,h.classList.remove("is-open"),c.classList.remove("is-open"),h.hidden=!0,c.hidden=!0,m&&document.contains(m)&&m.focus({preventScroll:!0}),m=null)}function j(){return $}return u==null||u.addEventListener("click",()=>de()),h==null||h.addEventListener("click",()=>B()),i&&(i.setAttribute("role","button"),i.setAttribute("tabindex","0"),i.setAttribute("aria-label","Close command palette"),i.addEventListener("click",()=>B()),i.addEventListener("keydown",E=>{(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),B())})),l==null||l.addEventListener("input",()=>{G(l.value)}),l==null||l.addEventListener("keydown",E=>{E.key==="ArrowDown"?(E.preventDefault(),R(V+1)):E.key==="ArrowUp"?(E.preventDefault(),R(V-1)):E.key==="Enter"?(E.preventDefault(),ie(V)):E.key==="Escape"&&(E.preventDefault(),B())}),g==null||g.addEventListener("mousemove",E=>{const be=E.target.closest("[data-cmd-index]");if(!be)return;const K=Number(be.dataset.cmdIndex);!Number.isNaN(K)&&K!==V&&R(K)}),g==null||g.addEventListener("click",E=>{const be=E.target.closest("[data-cmd-index]");if(!be)return;const K=Number(be.dataset.cmdIndex);Number.isNaN(K)||ie(K)}),document.addEventListener("keydown",E=>{if((E.metaKey||E.ctrlKey)&&E.key.toLowerCase()==="k"){E.preventDefault(),$?B():de();return}if($&&E.key==="Escape"){E.preventDefault(),B();return}if(!$&&E.key==="/"&&!E.metaKey&&!E.ctrlKey&&!E.altKey){const be=E.target,K=((be==null?void 0:be.tagName)||"").toLowerCase();if(K==="input"||K==="textarea"||K==="select"||be!=null&&be.isContentEditable)return;E.preventDefault(),de()}}),{open:de,close:B,isOpen:j}}const Wi=`@misc{awesome-sparse-acceleration,
  author = {Ghazizadeh Ahsaei, Amir},
  title  = {Awesome Sparse Acceleration: sparsity in deep learning, from pruning theory to silicon},
  year   = {2026},
  url    = {https://github.com/amir-ghz/awesome-sparse-acceleration}
}`;function la(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Yi(){const e=document.getElementById("toast");let n=null;return function(p){!e||!p||(e.textContent=String(p),e.hidden=!1,e.classList.add("is-visible"),window.clearTimeout(n),n=window.setTimeout(()=>{e.classList.remove("is-visible"),e.hidden=!0},2500))}}function on(){return document.documentElement.getAttribute("data-theme")==="light"?"light":"dark"}function _i(e){const n=e==="light"?"light":"dark";document.documentElement.setAttribute("data-theme",n);try{window.localStorage.setItem("asa-theme",n)}catch{}const a=document.querySelector('meta[name="theme-color"]');return a&&a.setAttribute("content",n==="light"?"#f8f9fb":"#090b0f"),n}function Ki(e,n,{onInspect:a}){const p=document.getElementById("startSearchForm"),c=document.getElementById("startQuickSearch"),h=document.getElementById("startSearchSuggest");if(!p||!c||!h)return;const g=(Array.isArray(e==null?void 0:e.entries)?e.entries:[]).map(z=>({entry:z,shortLower:(z.shortName||"").toLowerCase(),titleLower:(z.title||z.label||"").toLowerCase(),blob:[z.shortName,z.label,z.title,z.venue,z.venueBase,z.sectionShort,z.subsection,z.contribution,...z.concepts||[],...z.tags||[],z.arxivId,z.year?String(z.year):""].filter(Boolean).join(" ").toLowerCase()}));let u=[],i=-1;function v(){h.hidden=!0,h.innerHTML="",u=[],i=-1}function t(){h.querySelectorAll("[data-suggest-idx]").forEach(ae=>{const X=Number(ae.dataset.suggestIdx);ae.classList.toggle("is-selected",X===i)})}function D(z){const ae=z.trim();if(!ae){v();return}const X=ae.toLowerCase().split(/\s+/).filter(Boolean),T=ae.toLowerCase(),k=[];for(let L=0;L<g.length;L++){const V=g[L];let m=!0;for(let N=0;N<X.length;N++)if(!V.blob.includes(X[N])){m=!1;break}if(!m)continue;let q=10;V.shortLower===T?q+=200:V.shortLower&&V.shortLower.startsWith(T)?q+=120:V.titleLower.startsWith(T)?q+=90:V.shortLower&&V.shortLower.includes(T)?q+=60:V.titleLower.includes(T)&&(q+=40),V.entry.isFrontier&&(q+=8),k.push({entry:V.entry,score:q})}k.sort((L,V)=>V.score-L.score||(V.entry.year??0)-(L.entry.year??0));const A=k.length;if(u=k.slice(0,6).map(L=>L.entry),i=-1,!u.length){h.innerHTML=`
        <div class="suggest-empty mono">No instant matches for "${la(ae)}" — press Enter to open Papers.</div>
      `,h.hidden=!1;return}const $=u.map((L,V)=>`
          <button type="button" class="suggest-item" data-suggest-idx="${V}" data-suggest-id="${la(L.id)}">
            <div class="suggest-item-top">
              <span class="domain-dot" style="--dot-color: ${la(L.sectionColor)}"></span>
              <strong class="suggest-name">${la(L.shortName||L.title||L.label)}</strong>
              ${L.venue?`<span class="venue-pill ${ya(L.venueFamily)} mono">${la(L.venue)}</span>`:""}
            </div>
            <div class="suggest-sub">${la(L.shortName?L.title:L.contribution)}</div>
          </button>
        `).join("");h.innerHTML=`
      <div class="suggest-list">${$}</div>
      <button type="button" class="suggest-footer mono" data-suggest-submit>
        View all ${A} ${A===1?"paper":"papers"} matching "${la(ae)}" in Papers →
      </button>
    `,h.hidden=!1}c.addEventListener("input",()=>{D(c.value)}),c.addEventListener("focus",()=>{c.value.trim()&&D(c.value)}),c.addEventListener("keydown",z=>{if(h.hidden||!u.length){z.key==="Escape"&&v();return}if(z.key==="ArrowDown")z.preventDefault(),i=(i+1)%u.length,t();else if(z.key==="ArrowUp")z.preventDefault(),i=i<=0?u.length-1:i-1,t();else if(z.key==="Escape")z.preventDefault(),v();else if(z.key==="Enter"&&i>=0&&u[i]){z.preventDefault();const ae=u[i];v(),a(ae)}}),p.addEventListener("submit",z=>{z.preventDefault();const ae=c.value.trim();v(),n.setFilters({query:ae},{openPapers:!0,reset:!0})}),h.addEventListener("click",z=>{const ae=z.target.closest("[data-suggest-id]");if(ae){const X=n.entryById.get(ae.dataset.suggestId);v(),X&&a(X);return}if(z.target.closest("[data-suggest-submit]")){const X=c.value.trim();v(),n.setFilters({query:X},{openPapers:!0,reset:!0})}}),document.addEventListener("click",z=>{!p.contains(z.target)&&!h.contains(z.target)&&v()})}function Xi(e){const n=e==null?void 0:e.meta;if(!n)return;const a=document.getElementById("navPaperCount"),p=document.getElementById("kpiTotal"),c=document.getElementById("kpiFrontier"),h=document.getElementById("kpiCode"),l=document.getElementById("startStatusMeta");if(a&&n.totalEntries!=null&&(a.textContent=String(n.totalEntries)),p&&n.totalEntries!=null&&(p.textContent=String(n.totalEntries)),c&&n.frontierCount!=null&&(c.textContent=String(n.frontierCount)),h&&n.withCodeCount!=null&&(h.textContent=String(n.withCodeCount)),l&&n.totalEntries!=null){const g=`${n.minYear||1988}–${n.maxYear||2027}`,u=(n.buildLabel||"DEC 2026").toUpperCase();l.textContent=`${n.totalEntries} VERIFIED PAPERS · ${g} · ${u}`}}async function Qi(){var G,R,ie,de;const e=Yi(),a=`${"/awesome-sparse-acceleration/".replace(/\/?$/,"/")}data/atlas.json`;let p;try{const B=await fetch(a);if(!B.ok)throw new Error(`HTTP ${B.status}`);p=await B.json()}catch(B){console.error("[SparseAtlas] Failed to load atlas.json:",B);const j=document.getElementById("studioMain");j&&(j.innerHTML=`
        <div class="studio-error-banner">
          <h2>Failed to load Sparse Atlas data</h2>
          <p class="mono">${la((B==null?void 0:B.message)||"Network error while fetching atlas.json")}</p>
        </div>
      `);return}Xi(p);const c=oi(p),h=ri(),l=Ni(p,c,{onToast:e}),g=B=>l.open(B);let u=null;try{u=yi(p,c,{onInspect:g,onFilterSection:B=>{B&&c.setFilters({sectionId:B},{openPapers:!0,reset:!0})}})}catch(B){console.error("[SparseAtlas] 3D Constellation init error:",B)}let i=null;try{i=$i(document.getElementById("exploreMount"),p,c,{onInspect:g,onToast:e})}catch(B){console.error("[SparseAtlas] Explore view init error:",B)}let v=null;try{v=Bi(document.getElementById("labMount"),p,c,{onInspect:g,onToast:e})}catch(B){console.error("[SparseAtlas] Design Lab init error:",B)}const t=zi(document.getElementById("papersMount"),p,c,{onInspect:g,onToast:e}),D=ji(document.getElementById("curateMount"),p,c,{onInspect:g,onToast:e}),z={start:document.getElementById("view-start"),explore:document.getElementById("view-explore"),lab:document.getElementById("view-lab"),papers:document.getElementById("view-papers"),curate:document.getElementById("view-curate")},ae={explore:i,lab:v,papers:t,curate:D},X=document.getElementById("studioTabs"),T=document.getElementById("curateBadge");let k=null;function A(B){T&&(T.textContent=String(B),T.classList.toggle("has-items",B>0))}function $(B){const j=ae[B];if(j&&typeof j.refresh=="function")try{j.refresh()}catch(se){console.error(`[SparseAtlas] Error refreshing ${B} view:`,se)}}function L(B,{animate:j=!0}={}){const se=z[B]?B:"start",E=k!==null&&k!==se;k=se;for(const[be,K]of Object.entries(z)){if(!K)continue;const Pe=be===se;K.hidden=!Pe,K.classList.toggle("is-active",Pe)}X==null||X.querySelectorAll("[data-view]").forEach(be=>{const K=be.dataset.view===se;be.classList.toggle("is-active",K),be.setAttribute("aria-selected",String(K))}),u&&typeof u.setActive=="function"&&u.setActive(se==="start"),E&&window.scrollTo({top:0,behavior:"instant"}),$(se),j&&h.animateViewEnter(z[se])}function V(){const B=_i(on()==="dark"?"light":"dark");u&&typeof u.setTheme=="function"&&u.setTheme(B),$(c.getState().activeView),e(`Switched to ${B==="light"?"Light":"Dark"} mode`)}Ui(p,c,{onInspect:g,onToggleTheme:V}),Ki(p,c,{onInspect:g}),X==null||X.addEventListener("click",B=>{const j=B.target.closest("[data-view]");j&&c.setView(j.dataset.view)}),(G=document.getElementById("brandHomeBtn"))==null||G.addEventListener("click",()=>{c.setView("start")}),(R=document.getElementById("entryDoors"))==null||R.addEventListener("click",B=>{const j=B.target.closest("[data-open-view]");j&&c.setView(j.dataset.openView)}),(ie=document.getElementById("themeToggle"))==null||ie.addEventListener("click",V),(de=document.getElementById("openCiteBtn"))==null||de.addEventListener("click",async()=>{const B=await La(Wi);e(B?"Copied Awesome Sparse Acceleration BibTeX":"Could not copy BibTeX")}),c.subscribe((B,j)=>{A(B.pinnedIds.size),B.activeView!==k?L(B.activeView,{animate:!0}):j==="hash"&&$(B.activeView)}),window.addEventListener("hashchange",()=>{const B=c.applyExternalHash(window.location.hash);if(B.paperId){const j=c.entryById.get(B.paperId);j&&l.open(j)}else l.isOpen()&&l.close();B.stackLoaded>0&&e(`Loaded ${B.stackLoaded} pinned papers from shared link`)}),u&&typeof u.setTheme=="function"&&u.setTheme(on());const m=c.getState();A(m.pinnedIds.size),L(m.activeView,{animate:!1});const q=c.getInitialPaperId();if(q){const B=c.entryById.get(q);B&&l.open(B)}const N=c.getInitialSharedStackCount();N>0&&e(`Loaded ${N} pinned papers from shared link`)}Qi();
