import{v as L,bP as T,bQ as f,bj as O,bw as G,H as E,bR as D,b as F,bS as K,bT as P,u as _,w as Q,I as q,G as I,bc as B,bU as J}from"./print-key-BdkIMW29.js";const j=8,H=16,Z=18,v="#1a1a1a",S="#9a9a9a",Y="#c4c4c4",R=s=>Math.round(s*1e3)/1e3,t=s=>String(R(s));function X(s,c){const n=L(s),o=T(n,c,{scale:1,margin:0,values:!0,pinNames:!1}),r={x:j,y:H,w:o.board.w,h:o.board.h},x=c==="copper",l=R(Math.max(r.w,120)+2*j),m=et(x?"Line the corner marks up with the corner holes, copper side up. Drill or score through each bold mark, then peel the paper off before soldering.":"Cut along the outline, line the corner marks up with the corner holes, stick it on the component side, then push each part through its holes.",Math.floor((l-2*j)/1.15)),e=H+(m.length-1)*3,p=R(e+r.h+Z),i=[];i.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${t(l)}mm" height="${t(p)}mm" viewBox="0 0 ${t(l)} ${t(p)}" data-overlay="${c}" font-family="Segoe UI, system-ui, sans-serif">`),i.push(`<rect x="0" y="0" width="${t(l)}" height="${t(p)}" fill="#fff"/>`),i.push(`<text x="${t(j)}" y="5.5" font-size="3" font-weight="700" fill="${v}">${f(o.title)}: ${x?"cut template, copper side (mirrored)":"stick-on silk screen, component side"}</text>`),m.forEach((h,u)=>i.push(`<text x="${t(j)}" y="${t(9.5+u*3)}" font-size="2.2" fill="${S}">${f(h)}</text>`)),r.y=e;const y=j-o.board.x,M=e-o.board.y,$=h=>h+y,d=h=>h+M;i.push(`<rect data-outline="" x="${t(r.x)}" y="${t(r.y)}" width="${t(r.w)}" height="${t(r.h)}" fill="none" stroke="${v}" stroke-width="0.2" stroke-dasharray="1.5 1"/>`);for(const h of o.holes)h.cut||i.push(`<circle data-hole="${h.hole.x},${h.hole.y}" cx="${t($(h.x))}" cy="${t(d(h.y))}" r="0.45" fill="none" stroke="${x?S:Y}" stroke-width="0.12"/>`);for(const h of o.holes){if(!h.cut)continue;const u=$(h.x),b=d(h.y);x?i.push(`<g data-cut="${h.hole.x},${h.hole.y}"><circle cx="${t(u)}" cy="${t(b)}" r="0.95" fill="none" stroke="${v}" stroke-width="0.35"/><path d="M${t(u-.65)} ${t(b-.65)}L${t(u+.65)} ${t(b+.65)}M${t(u+.65)} ${t(b-.65)}L${t(u-.65)} ${t(b+.65)}" stroke="${v}" stroke-width="0.35"/></g>`):i.push(`<path data-cut="${h.hole.x},${h.hole.y}" d="M${t(u-.45)} ${t(b-.45)}L${t(u+.45)} ${t(b+.45)}M${t(u+.45)} ${t(b-.45)}L${t(u-.45)} ${t(b+.45)}" stroke="${S}" stroke-width="0.15"/>`)}x||tt(i,o,n,$,d);const w=[o.holes[0],o.holes.find(h=>h.hole.x===o.board.holes-1&&h.hole.y===0),o.holes.find(h=>h.hole.x===0&&h.hole.y===o.board.strips-1),o.holes[o.holes.length-1]];for(const h of w){if(!h)continue;const u=$(h.x),b=d(h.y);i.push(`<g data-corner="${h.hole.x},${h.hole.y}" stroke="${v}" stroke-width="0.15" fill="none"><circle cx="${t(u)}" cy="${t(b)}" r="0.9"/><path d="M${t(u-1.6)} ${t(b)}H${t(u+1.6)}M${t(u)} ${t(b-1.6)}V${t(b+1.6)}"/></g>`)}const g=e+r.h+6;return i.push(`<g data-calibration="50" stroke="${v}" stroke-width="0.25"><path d="M${t(j)} ${t(g)}H${t(j+50)}M${t(j)} ${t(g-1.5)}V${t(g+1.5)}M${t(j+50)} ${t(g-1.5)}V${t(g+1.5)}"/></g>`),i.push(`<text x="${t(j+52)}" y="${t(g+.8)}" font-size="2.2" fill="${S}">50 mm: print at 100%, no scaling; check with a ruler.</text>`),i.push(`<text x="${t(j)}" y="${t(g+5.5)}" font-size="2.2" fill="${S}">The board: ${o.board.holes} holes × ${o.board.strips} strips, ${t(o.board.holes*O)} × ${t(o.board.strips*O)} mm.</text>`),i.push("</svg>"),{side:c,width:l,height:p,svg:i.join(`
`)}}function tt(s,c,n,o,r){var m;const x=G(n).wires,l=e=>c.holes.find(p=>p.hole.x===e.x&&p.hole.y===e.y);for(const e of x){const p=[e.from,...e.via,e.to].map(d=>l(d));s.push(`<polyline data-wire="${e.n}" points="${p.map(d=>`${t(o(d.x))},${t(r(d.y))}`).join(" ")}" fill="none" stroke="${S}" stroke-width="0.25" stroke-linejoin="round"/>`);let[i,y]=[p[0],p[1]];for(let d=0;d+1<p.length;d++){const[w,g]=[p[d],p[d+1]];Math.hypot(g.x-w.x,g.y-w.y)>Math.hypot(y.x-i.x,y.y-i.y)&&([i,y]=[w,g])}const M=(o(i.x)+o(y.x))/2,$=(r(i.y)+r(y.y))/2;s.push(`<g data-wire-number="${e.n}"><circle cx="${t(M)}" cy="${t($)}" r="0.95" fill="#fff" stroke="${S}" stroke-width="0.12"/><text x="${t(M)}" y="${t($+.5)}" font-size="1.4" text-anchor="middle" fill="${v}">${e.n}</text></g>`)}for(const e of c.parts){const p=o(e.body.x),i=r(e.body.y);s.push(`<rect data-part="${f(e.ref)}" ${e.round?'data-round="" ':""}x="${t(p)}" y="${t(i)}" width="${t(e.body.w)}" height="${t(e.body.h)}" rx="${e.round?t(Math.min(e.body.w,e.body.h)/2):"0.4"}" fill="none" stroke="${v}" stroke-width="0.15" ${e.offBoard?'stroke-dasharray="0.6 0.5"':""}/>`);const y=Object.entries(e.pins);y.length>2&&s.push(`<rect data-pin1="${f(e.ref)}" x="${t(o(e.pin1.x)-.7)}" y="${t(r(e.pin1.y)-.7)}" width="1.4" height="1.4" fill="none" stroke="${v}" stroke-width="0.15"/>`);for(const[u,b]of y)u==="K"&&s.push(`<path data-cathode="${f(e.ref)}" d="M${t(o(b.x)-.9)} ${t(r(b.y)-.9)}H${t(o(b.x)+.9)}" stroke="${v}" stroke-width="0.3"/>`);const M=(/capacitor/i.test(e.partId)||/^kicad\/c(p)?-radial-/.test(e.partId))&&/[uµμ]/i.test(e.value??""),$=e.pins["+"]??(M&&y.length===2?(m=y.find(([u])=>!["-","b","2"].includes(u)))==null?void 0:m[1]:void 0);$&&s.push(`<text data-plus="${f(e.ref)}" x="${t(o($.x)+1)}" y="${t(r($.y)-.5)}" font-size="1.8" font-weight="700" fill="${v}">+</text>`);const d=p+e.body.w/2,w=i+e.body.h/2,g=e.labelRotated?` transform="rotate(-90 ${t(d)} ${t(w)})"`:"",h=e.value&&e.value.length*.65<=(e.labelRotated?e.body.h:e.body.w)?e.value:null;s.push(`<text x="${t(d)}" y="${t(w+(h?-.1:.5))}" font-size="1.5" font-weight="700" text-anchor="middle" fill="${v}"${g}>${f(e.ref)}</text>`),h&&s.push(`<text x="${t(d)}" y="${t(w+1.5)}" font-size="1.2" text-anchor="middle" fill="${v}"${g}>${f(h)}</text>`)}}function et(s,c){const n=[];let o="";for(const r of s.split(" "))o&&o.length+1+r.length>c?(n.push(o),o=r):o=o?`${o} ${r}`:r;return o&&n.push(o),n}function ot(s){const c=L(s);return["component","copper"].map(n=>`<section class="sheet" data-sheet="overlay-${n}">
${X(c,n).svg}
</section>`).join(`
`)}function st(s){return`@page { margin: 10mm;${s?" size: landscape;":""} }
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
}`}function lt(s,c={}){const n=L(s),o=E(s)?s:void 0,{scale:r,overlay:x,...l}=c,m=r===void 0||r==="fit"?D(n,l):r,e=T(n,"component",{...l,scale:m}),p=T(n,"copper",{...l,scale:m}),i=e.landscape,y=new Map(n.circuit.parts.map(a=>[a.ref,a])),M=[...n.placements].sort((a,k)=>a.ref.localeCompare(k.ref,void 0,{numeric:!0})),$=M.map(a=>{const k=y.get(a.ref),z=e.parts.find(A=>A.ref===a.ref),C=z?F(n)(z.partId):void 0,U=a.carrier&&C?`<br><small>on a carrier: ${f(K(C,a.carrier))}</small>`:"",V=C!=null&&C.notes&&!(z!=null&&z.offBoard)?`<br><small class="notes">${f(C.notes)}</small>`:"",W=z!=null&&z.offBoard?`pads, wired off the board (${Object.keys(z.pins).length})`:f((z==null?void 0:z.partId)??a.part??(k==null?void 0:k.part)??"");return`<tr><td><b>${f(a.ref)}</b></td><td>${f((k==null?void 0:k.value)??"")}</td><td>${W}${U}${V}</td><td>hole ${a.at.x}, strip ${a.at.y}, turned ${a.rotation}°</td></tr>`}).join(`
`),d=rt(n,e.parts.filter(a=>a.offBoard).map(a=>a.ref),o),w=o?at(o,m,l):"",g=[...n.cuts].sort((a,k)=>a.y-k.y||a.x-k.x).map(a=>`<li>strip ${a.y}, hole ${a.x}</li>`).join(`
`),h=[...n.links].sort((a,k)=>a.from.y-k.from.y||a.from.x-k.from.x).map(a=>`<li>(${a.from.x}, ${a.from.y}) to (${a.to.x}, ${a.to.y})${a.from.x===a.to.x?`, ${N(Math.abs(a.to.y-a.from.y),"strip")}`:a.from.y===a.to.y?`, ${N(Math.abs(a.to.x-a.from.x),"hole")}`:""}</li>`).join(`
`),u=nt(n),b=`<section class="sheet" data-sheet="component">
${P(e)}
<h2>Parts (${M.length})</h2>
<table><thead><tr><th>Ref</th><th>Value</th><th>Part</th><th>Pin 1 at</th></tr></thead><tbody>
${$}
</tbody></table>
${d}</section>${w}
<section class="sheet" data-sheet="copper">
${P(p)}${u}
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
</section>${it(n,i)}${x?`
${ot(n)}`:""}`;return{title:n.title,scale:m,landscape:i,sheets:(n.links.length?3:2)+(w?1:0)+(x?2:0),css:st(i),body:b}}const N=(s,c)=>`${s} ${c}${s===1?"":"s"}`;function nt(s){var e,p;if(s.kind!=="stripboard"||!s.cut&&!((e=s.mounts)!=null&&e.length))return"";const c=s.cut??{top:I,right:I,bottom:I,left:I},{strips:n,holes:o}=s.board,r=i=>String(Math.round(i*100)/100),x=(o-1)*O+c.left+c.right,l=(n-1)*O+c.top+c.bottom,m=(s.mounts??[]).map(i=>`<li>${f(i.id)}: hole ${i.at.x}, strip ${i.at.y}, drill ${r(i.drill)} mm</li>`).join(`
`);return`
<h2>Cut and drill the board</h2>
<p style="font-size:9pt;margin:0 0 2mm">Cut the board to ${r(x)} × ${r(l)} mm: ${r(c.top)} mm above the top strip's holes, ${r(c.bottom)} mm below the bottom strip's, ${r(c.left)} mm left of hole 0 and ${r(c.right)} mm right of hole ${o-1} (seen from the component side).${(p=s.mounts)!=null&&p.length?" Then drill the mounting holes, which take the copper there:":""}</p>${m?`
<ol>
${m}
</ol>`:""}`}function rt(s,c,n){if(!c.length)return"";const o=new Map(s.circuit.parts.map(m=>[m.ref,m])),r=n==null?void 0:n.boards.find(m=>m.kind==="panel"),x=[];for(const m of[...c].sort((e,p)=>e.localeCompare(p,void 0,{numeric:!0}))){const e=o.get(m),p=s.placements.find($=>$.ref===m);if(!e||!p)continue;const i=_(e,p,F(s),s.circuit.nets);if(!i.ok||!Q(i.placed.entry))continue;const y=new Map;for(const[$,d]of i.placed.terminalHoles){const w=`${d.x},${d.y}`,g=y.get(w)??{hole:d,lugs:[],net:e.terminals[$]??""};g.lugs.push($),y.set(w,g)}const M=[...y.values()].sort(($,d)=>$.hole.y-d.hole.y||$.hole.x-d.hole.x);M.forEach(($,d)=>{x.push(`<tr>${d===0?`<td rowspan="${M.length}"><b>${f(m)}</b>${e.value?`<br><small>${f(e.value)}</small>`:""}</td>`:""}<td>strip ${$.hole.y}, hole ${$.hole.x}</td><td>${f($.lugs.map(w=>`${m}.${w}`).join(", "))}</td><td>${f($.net)}</td></tr>`)})}const l=r?`They sit on ${f(r.name)} (the panel sheet)`:"They are not on the board";return`<h2>Wired off the board (${c.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">${l}: a pot, a jack, a footswitch, or a part the library has no shape for. Each has pads on the board, drawn dashed, one per net among its wired lugs. Solder a pin header or a wire at each pad and run it to the lug named; two lugs named share the pad.</p>
<table><thead><tr><th>Part</th><th>Pad on the board</th><th>Wire to lug</th><th>Net</th></tr></thead><tbody>
${x.join(`
`)}
</tbody></table>
`}function at(s,c,n){return s.boards.filter(o=>o.kind==="panel"&&o.placements.length).map(o=>{const r=T(q(s,o),"component",{...n,scale:c,pinNames:!0});return`
<section class="sheet" data-sheet="panel" data-board="${f(o.id)}">
${P(r)}
<p style="font-size:9pt;margin:2mm 0 0">${f(o.name)}: the parts wired off the board, as they could sit. Each lug is named; the table above says which pad on the board it runs to.</p>
</section>`}).join("")}function it(s,c){if(!s.links.length)return"";const n=G(s),o={black:"#222",red:"#d22",yellow:"#e8c400",green:"#2a9d3a",blue:"#1f5fd1",orange:"#f08a00",purple:"#8a3ab9",white:"#f4f4f4",grey:"#999",brown:"#8b5a2b"},r=n.wires.map(l=>`<tr><td>${l.n}</td><td><span class="swatch" style="background:${o[l.colour]??"#888"}"></span>${f(l.colour)}</td><td>(${l.from.x}, ${l.from.y})</td><td>(${l.to.x}, ${l.to.y})</td><td>${B(l.span)}${l.via.length?` (${l.via.length} bend${l.via.length>1?"s":""}, measured round them)`:l.straight?"":" (slanted)"}</td><td><b>${B(l.cut)}</b></td><td>${f(l.net)}</td></tr>`).join(`
`),x=n.byColour.map(l=>`${f(l.colour)} ${(Math.ceil(l.total/10)/100).toFixed(2)} m`).join(", ");return`
<section class="sheet" data-sheet="wires">
<h2 style="margin-top:0">Wires to cut (${n.wires.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">One piece of solid-core insulated wire for each link. Cut length = the span between the holes + ${n.leg} mm at each end (down through the board and out to solder); strip ${n.leg} mm from each end and bend the ends down at right angles. Lengths to the nearest half millimetre; holes as (hole, strip) on the component side. Wire to have on hand: ${x}.</p>
<table><thead><tr><th>#</th><th>Colour</th><th>From</th><th>To</th><th>Span (mm)</th><th>Cut (mm)</th><th>Net</th></tr></thead><tbody>
${r}
</tbody></table>
<h2>Cutting guide, true size</h2>
<p style="font-size:9pt;margin:0 0 2mm">Always printed at 1:1, whatever the scale of the sheets above: print at 100%, check the 50 mm bar with a ruler, lay each wire along its bar and cut at the end; the copper-coloured ends are the part to strip.</p>
${J(n,c?277:190)}
</section>`}export{lt as p};
