import{v as R,bP as I,bQ as m,bg as T,bv as G,H as A,bR as E,b as F,bS as D,bT as O,u as K,w as _,I as Q,G as C,b9 as H,bU as q}from"./print-key-CskXw46-.js";const z=8,N=16,J=18,v="#1a1a1a",j="#9a9a9a",Z="#c4c4c4",P=s=>Math.round(s*1e3)/1e3,t=s=>String(P(s));function Y(s,c){const n=R(s),o=I(n,c,{scale:1,margin:0,values:!0,pinNames:!1}),a={x:z,y:N,w:o.board.w,h:o.board.h},x=c==="copper",l=P(Math.max(a.w,120)+2*z),f=tt(x?"Line the corner marks up with the corner holes, copper side up. Drill or score through each bold mark, then peel the paper off before soldering.":"Cut along the outline, line the corner marks up with the corner holes, stick it on the component side, then push each part through its holes.",Math.floor((l-2*z)/1.15)),e=N+(f.length-1)*3,p=P(e+a.h+J),i=[];i.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${t(l)}mm" height="${t(p)}mm" viewBox="0 0 ${t(l)} ${t(p)}" data-overlay="${c}" font-family="Segoe UI, system-ui, sans-serif">`),i.push(`<rect x="0" y="0" width="${t(l)}" height="${t(p)}" fill="#fff"/>`),i.push(`<text x="${t(z)}" y="5.5" font-size="3" font-weight="700" fill="${v}">${m(o.title)}: ${x?"cut template, copper side (mirrored)":"stick-on silk screen, component side"}</text>`),f.forEach((h,u)=>i.push(`<text x="${t(z)}" y="${t(9.5+u*3)}" font-size="2.2" fill="${j}">${m(h)}</text>`)),a.y=e;const y=z-o.board.x,M=e-o.board.y,$=h=>h+y,d=h=>h+M;i.push(`<rect data-outline="" x="${t(a.x)}" y="${t(a.y)}" width="${t(a.w)}" height="${t(a.h)}" fill="none" stroke="${v}" stroke-width="0.2" stroke-dasharray="1.5 1"/>`);for(const h of o.holes)h.cut||i.push(`<circle data-hole="${h.hole.x},${h.hole.y}" cx="${t($(h.x))}" cy="${t(d(h.y))}" r="0.45" fill="none" stroke="${x?j:Z}" stroke-width="0.12"/>`);for(const h of o.holes){if(!h.cut)continue;const u=$(h.x),b=d(h.y);x?i.push(`<g data-cut="${h.hole.x},${h.hole.y}"><circle cx="${t(u)}" cy="${t(b)}" r="0.95" fill="none" stroke="${v}" stroke-width="0.35"/><path d="M${t(u-.65)} ${t(b-.65)}L${t(u+.65)} ${t(b+.65)}M${t(u+.65)} ${t(b-.65)}L${t(u-.65)} ${t(b+.65)}" stroke="${v}" stroke-width="0.35"/></g>`):i.push(`<path data-cut="${h.hole.x},${h.hole.y}" d="M${t(u-.45)} ${t(b-.45)}L${t(u+.45)} ${t(b+.45)}M${t(u+.45)} ${t(b-.45)}L${t(u-.45)} ${t(b+.45)}" stroke="${j}" stroke-width="0.15"/>`)}x||X(i,o,n,$,d);const w=[o.holes[0],o.holes.find(h=>h.hole.x===o.board.holes-1&&h.hole.y===0),o.holes.find(h=>h.hole.x===0&&h.hole.y===o.board.strips-1),o.holes[o.holes.length-1]];for(const h of w){if(!h)continue;const u=$(h.x),b=d(h.y);i.push(`<g data-corner="${h.hole.x},${h.hole.y}" stroke="${v}" stroke-width="0.15" fill="none"><circle cx="${t(u)}" cy="${t(b)}" r="0.9"/><path d="M${t(u-1.6)} ${t(b)}H${t(u+1.6)}M${t(u)} ${t(b-1.6)}V${t(b+1.6)}"/></g>`)}const g=e+a.h+6;return i.push(`<g data-calibration="50" stroke="${v}" stroke-width="0.25"><path d="M${t(z)} ${t(g)}H${t(z+50)}M${t(z)} ${t(g-1.5)}V${t(g+1.5)}M${t(z+50)} ${t(g-1.5)}V${t(g+1.5)}"/></g>`),i.push(`<text x="${t(z+52)}" y="${t(g+.8)}" font-size="2.2" fill="${j}">50 mm: print at 100%, no scaling; check with a ruler.</text>`),i.push(`<text x="${t(z)}" y="${t(g+5.5)}" font-size="2.2" fill="${j}">The board: ${o.board.holes} holes × ${o.board.strips} strips, ${t(o.board.holes*T)} × ${t(o.board.strips*T)} mm.</text>`),i.push("</svg>"),{side:c,width:l,height:p,svg:i.join(`
`)}}function X(s,c,n,o,a){var f;const x=G(n).wires,l=e=>c.holes.find(p=>p.hole.x===e.x&&p.hole.y===e.y);for(const e of x){const p=[e.from,...e.via,e.to].map(d=>l(d));s.push(`<polyline data-wire="${e.n}" points="${p.map(d=>`${t(o(d.x))},${t(a(d.y))}`).join(" ")}" fill="none" stroke="${j}" stroke-width="0.25" stroke-linejoin="round"/>`);let[i,y]=[p[0],p[1]];for(let d=0;d+1<p.length;d++){const[w,g]=[p[d],p[d+1]];Math.hypot(g.x-w.x,g.y-w.y)>Math.hypot(y.x-i.x,y.y-i.y)&&([i,y]=[w,g])}const M=(o(i.x)+o(y.x))/2,$=(a(i.y)+a(y.y))/2;s.push(`<g data-wire-number="${e.n}"><circle cx="${t(M)}" cy="${t($)}" r="0.95" fill="#fff" stroke="${j}" stroke-width="0.12"/><text x="${t(M)}" y="${t($+.5)}" font-size="1.4" text-anchor="middle" fill="${v}">${e.n}</text></g>`)}for(const e of c.parts){const p=o(e.body.x),i=a(e.body.y);s.push(`<rect data-part="${m(e.ref)}" ${e.round?'data-round="" ':""}x="${t(p)}" y="${t(i)}" width="${t(e.body.w)}" height="${t(e.body.h)}" rx="${e.round?t(Math.min(e.body.w,e.body.h)/2):"0.4"}" fill="none" stroke="${v}" stroke-width="0.15" ${e.offBoard?'stroke-dasharray="0.6 0.5"':""}/>`);const y=Object.entries(e.pins);y.length>2&&s.push(`<rect data-pin1="${m(e.ref)}" x="${t(o(e.pin1.x)-.7)}" y="${t(a(e.pin1.y)-.7)}" width="1.4" height="1.4" fill="none" stroke="${v}" stroke-width="0.15"/>`);for(const[u,b]of y)u==="K"&&s.push(`<path data-cathode="${m(e.ref)}" d="M${t(o(b.x)-.9)} ${t(a(b.y)-.9)}H${t(o(b.x)+.9)}" stroke="${v}" stroke-width="0.3"/>`);const M=(/capacitor/i.test(e.partId)||/^kicad\/c(p)?-radial-/.test(e.partId))&&/[uµμ]/i.test(e.value??""),$=e.pins["+"]??(M&&y.length===2?(f=y.find(([u])=>!["-","b","2"].includes(u)))==null?void 0:f[1]:void 0);$&&s.push(`<text data-plus="${m(e.ref)}" x="${t(o($.x)+1)}" y="${t(a($.y)-.5)}" font-size="1.8" font-weight="700" fill="${v}">+</text>`);const d=p+e.body.w/2,w=i+e.body.h/2,g=e.labelRotated?` transform="rotate(-90 ${t(d)} ${t(w)})"`:"",h=e.value&&e.value.length*.65<=(e.labelRotated?e.body.h:e.body.w)?e.value:null;s.push(`<text x="${t(d)}" y="${t(w+(h?-.1:.5))}" font-size="1.5" font-weight="700" text-anchor="middle" fill="${v}"${g}>${m(e.ref)}</text>`),h&&s.push(`<text x="${t(d)}" y="${t(w+1.5)}" font-size="1.2" text-anchor="middle" fill="${v}"${g}>${m(h)}</text>`)}}function tt(s,c){const n=[];let o="";for(const a of s.split(" "))o&&o.length+1+a.length>c?(n.push(o),o=a):o=o?`${o} ${a}`:a;return o&&n.push(o),n}function et(s){const c=R(s);return["component","copper"].map(n=>`<section class="sheet" data-sheet="overlay-${n}">
${Y(c,n).svg}
</section>`).join(`
`)}function ot(s){return`@page { margin: 10mm;${s?" size: landscape;":""} }
body { margin: 0; background: #d8d8d8; font-family: 'Segoe UI', system-ui, sans-serif; color: #1a1a1a; }
.sheet { box-sizing: border-box; background: #fff; margin: 12px auto; padding: 8mm; width: ${s?"277mm":"190mm"}; box-shadow: 0 2px 10px rgba(0,0,0,0.2); break-after: page; }
.sheet:last-of-type { break-after: auto; }
.sheet svg { display: block; }
.sheet h2 { font-size: 12pt; margin: 8mm 0 2mm; }
.sheet table { border-collapse: collapse; font-size: 9pt; }
.sheet th, .sheet td { text-align: left; padding: 1mm 4mm 1mm 0; border-bottom: 0.2mm solid #ccc; vertical-align: top; }
.sheet .swatch { display: inline-block; width: 3mm; height: 3mm; border: 0.2mm solid #555; vertical-align: middle; margin-right: 1.5mm; }
.sheet ol { font-size: 9pt; columns: 2; column-gap: 10mm; margin: 0; padding-left: 6mm; }
.sheet li { break-inside: avoid; padding: 0.5mm 0; }
.no-print { font-family: 'Segoe UI', system-ui, sans-serif; }
@media print {
  body { background: #fff; }
  .sheet { margin: 0; padding: 0; box-shadow: none; width: auto; }
  .no-print { display: none !important; }
}`}function ht(s,c={}){const n=R(s),o=A(s)?s:void 0,{scale:a,overlay:x,...l}=c,f=a===void 0||a==="fit"?E(n,l):a,e=I(n,"component",{...l,scale:f}),p=I(n,"copper",{...l,scale:f}),i=e.landscape,y=new Map(n.circuit.parts.map(r=>[r.ref,r])),M=[...n.placements].sort((r,k)=>r.ref.localeCompare(k.ref,void 0,{numeric:!0})),$=M.map(r=>{const k=y.get(r.ref),S=e.parts.find(W=>W.ref===r.ref),L=r.carrier&&S?F(n)(S.partId):void 0,U=r.carrier&&L?`<br><small>on a carrier: ${m(D(L,r.carrier))}</small>`:"",V=S!=null&&S.offBoard?`pads, wired off the board (${Object.keys(S.pins).length})`:m((S==null?void 0:S.partId)??r.part??(k==null?void 0:k.part)??"");return`<tr><td><b>${m(r.ref)}</b></td><td>${m((k==null?void 0:k.value)??"")}</td><td>${V}${U}</td><td>hole ${r.at.x}, strip ${r.at.y}, turned ${r.rotation}°</td></tr>`}).join(`
`),d=nt(n,e.parts.filter(r=>r.offBoard).map(r=>r.ref),o),w=o?rt(o,f,l):"",g=[...n.cuts].sort((r,k)=>r.y-k.y||r.x-k.x).map(r=>`<li>strip ${r.y}, hole ${r.x}</li>`).join(`
`),h=[...n.links].sort((r,k)=>r.from.y-k.from.y||r.from.x-k.from.x).map(r=>`<li>(${r.from.x}, ${r.from.y}) to (${r.to.x}, ${r.to.y})${r.from.x===r.to.x?`, ${B(Math.abs(r.to.y-r.from.y),"strip")}`:r.from.y===r.to.y?`, ${B(Math.abs(r.to.x-r.from.x),"hole")}`:""}</li>`).join(`
`),u=st(n),b=`<section class="sheet" data-sheet="component">
${O(e)}
<h2>Parts (${M.length})</h2>
<table><thead><tr><th>Ref</th><th>Value</th><th>Part</th><th>Pin 1 at</th></tr></thead><tbody>
${$}
</tbody></table>
${d}</section>${w}
<section class="sheet" data-sheet="copper">
${O(p)}${u}
<h2>Cuts (${n.cuts.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">${p.cutStyle==="knife"?"Score across the strip on both sides of each hole below and lift the sliver of copper between the scores, so no copper is left around the hole.":"Drill or scrape the copper away at each hole below."} Hole numbers count from the component side; on this mirrored sheet they run right to left.</p>
<ol>
${g}
</ol>
<h2>Links (${n.links.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">Wires on the component side, from hole to hole (hole, strip).</p>
<ol>
${h}
</ol>
</section>${at(n,i)}${x?`
${et(n)}`:""}`;return{title:n.title,scale:f,landscape:i,sheets:(n.links.length?3:2)+(w?1:0)+(x?2:0),css:ot(i),body:b}}const B=(s,c)=>`${s} ${c}${s===1?"":"s"}`;function st(s){var e,p;if(s.kind!=="stripboard"||!s.cut&&!((e=s.mounts)!=null&&e.length))return"";const c=s.cut??{top:C,right:C,bottom:C,left:C},{strips:n,holes:o}=s.board,a=i=>String(Math.round(i*100)/100),x=(o-1)*T+c.left+c.right,l=(n-1)*T+c.top+c.bottom,f=(s.mounts??[]).map(i=>`<li>${m(i.id)}: hole ${i.at.x}, strip ${i.at.y}, drill ${a(i.drill)} mm</li>`).join(`
`);return`
<h2>Cut and drill the board</h2>
<p style="font-size:9pt;margin:0 0 2mm">Cut the board to ${a(x)} × ${a(l)} mm: ${a(c.top)} mm above the top strip's holes, ${a(c.bottom)} mm below the bottom strip's, ${a(c.left)} mm left of hole 0 and ${a(c.right)} mm right of hole ${o-1} (seen from the component side).${(p=s.mounts)!=null&&p.length?" Then drill the mounting holes, which take the copper there:":""}</p>${f?`
<ol>
${f}
</ol>`:""}`}function nt(s,c,n){if(!c.length)return"";const o=new Map(s.circuit.parts.map(f=>[f.ref,f])),a=n==null?void 0:n.boards.find(f=>f.kind==="panel"),x=[];for(const f of[...c].sort((e,p)=>e.localeCompare(p,void 0,{numeric:!0}))){const e=o.get(f),p=s.placements.find($=>$.ref===f);if(!e||!p)continue;const i=K(e,p,F(s),s.circuit.nets);if(!i.ok||!_(i.placed.entry))continue;const y=new Map;for(const[$,d]of i.placed.terminalHoles){const w=`${d.x},${d.y}`,g=y.get(w)??{hole:d,lugs:[],net:e.terminals[$]??""};g.lugs.push($),y.set(w,g)}const M=[...y.values()].sort(($,d)=>$.hole.y-d.hole.y||$.hole.x-d.hole.x);M.forEach(($,d)=>{x.push(`<tr>${d===0?`<td rowspan="${M.length}"><b>${m(f)}</b>${e.value?`<br><small>${m(e.value)}</small>`:""}</td>`:""}<td>strip ${$.hole.y}, hole ${$.hole.x}</td><td>${m($.lugs.map(w=>`${f}.${w}`).join(", "))}</td><td>${m($.net)}</td></tr>`)})}const l=a?`They sit on ${m(a.name)} (the panel sheet)`:"They are not on the board";return`<h2>Wired off the board (${c.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">${l}: a pot, a jack, a footswitch, or a part the library has no shape for. Each has pads on the board, drawn dashed, one per net among its wired lugs. Solder a pin header or a wire at each pad and run it to the lug named; two lugs named share the pad.</p>
<table><thead><tr><th>Part</th><th>Pad on the board</th><th>Wire to lug</th><th>Net</th></tr></thead><tbody>
${x.join(`
`)}
</tbody></table>
`}function rt(s,c,n){return s.boards.filter(o=>o.kind==="panel"&&o.placements.length).map(o=>{const a=I(Q(s,o),"component",{...n,scale:c,pinNames:!0});return`
<section class="sheet" data-sheet="panel" data-board="${m(o.id)}">
${O(a)}
<p style="font-size:9pt;margin:2mm 0 0">${m(o.name)}: the parts wired off the board, as they could sit. Each lug is named; the table above says which pad on the board it runs to.</p>
</section>`}).join("")}function at(s,c){if(!s.links.length)return"";const n=G(s),o={black:"#222",red:"#d22",yellow:"#e8c400",green:"#2a9d3a",blue:"#1f5fd1",orange:"#f08a00",purple:"#8a3ab9",white:"#f4f4f4",grey:"#999",brown:"#8b5a2b"},a=n.wires.map(l=>`<tr><td>${l.n}</td><td><span class="swatch" style="background:${o[l.colour]??"#888"}"></span>${m(l.colour)}</td><td>(${l.from.x}, ${l.from.y})</td><td>(${l.to.x}, ${l.to.y})</td><td>${H(l.span)}${l.via.length?` (${l.via.length} bend${l.via.length>1?"s":""}, measured round them)`:l.straight?"":" (slanted)"}</td><td><b>${H(l.cut)}</b></td><td>${m(l.net)}</td></tr>`).join(`
`),x=n.byColour.map(l=>`${m(l.colour)} ${(Math.ceil(l.total/10)/100).toFixed(2)} m`).join(", ");return`
<section class="sheet" data-sheet="wires">
<h2 style="margin-top:0">Wires to cut (${n.wires.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">One piece of solid-core insulated wire for each link. Cut length = the span between the holes + ${n.leg} mm at each end (down through the board and out to solder); strip ${n.leg} mm from each end and bend the ends down at right angles. Lengths to the nearest half millimetre; holes as (hole, strip) on the component side. Wire to have on hand: ${x}.</p>
<table><thead><tr><th>#</th><th>Colour</th><th>From</th><th>To</th><th>Span (mm)</th><th>Cut (mm)</th><th>Net</th></tr></thead><tbody>
${a}
</tbody></table>
<h2>Cutting guide, true size</h2>
<p style="font-size:9pt;margin:0 0 2mm">Always printed at 1:1, whatever the scale of the sheets above: print at 100%, check the 50 mm bar with a ruler, lay each wire along its bar and cut at the end; the copper-coloured ends are the part to strip.</p>
${q(n,c?277:190)}
</section>`}export{ht as p};
