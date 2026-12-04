import{v as N,bU as T,bV as f,bj as O,bF as F,H as E,bW as D,b as G,bX as _,bY as R,u as K,w as Z,I as q,bZ as J,G as I,bc as P,b_ as Q}from"./print-key-DvImxpa_.js";const j=8,B=16,Y=18,M="#1a1a1a",S="#9a9a9a",X="#c4c4c4",L=s=>Math.round(s*1e3)/1e3,t=s=>String(L(s));function tt(s,$){const n=N(s),e=T(n,$,{scale:1,margin:0,values:!0,pinNames:!1}),l={x:j,y:B,w:e.board.w,h:e.board.h},w=$==="copper",r=L(Math.max(l.w,120)+2*j),u=ot(w?"Line the corner marks up with the corner holes, copper side up. Drill or score through each bold mark, then peel the paper off before soldering.":"Cut along the outline, line the corner marks up with the corner holes, stick it on the component side, then push each part through its holes.",Math.floor((r-2*j)/1.15)),o=B+(u.length-1)*3,p=L(o+l.h+Y),h=[];h.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${t(r)}mm" height="${t(p)}mm" viewBox="0 0 ${t(r)} ${t(p)}" data-overlay="${$}" font-family="Segoe UI, system-ui, sans-serif">`),h.push(`<rect x="0" y="0" width="${t(r)}" height="${t(p)}" fill="#fff"/>`),h.push(`<text x="${t(j)}" y="5.5" font-size="3" font-weight="700" fill="${M}">${f(e.title)}: ${w?"cut template, copper side (mirrored)":"stick-on silk screen, component side"}</text>`),u.forEach((i,b)=>h.push(`<text x="${t(j)}" y="${t(9.5+b*3)}" font-size="2.2" fill="${S}">${f(i)}</text>`)),l.y=o;const g=j-e.board.x,m=o-e.board.y,c=i=>i+g,d=i=>i+m;h.push(`<rect data-outline="" x="${t(l.x)}" y="${t(l.y)}" width="${t(l.w)}" height="${t(l.h)}" fill="none" stroke="${M}" stroke-width="0.2" stroke-dasharray="1.5 1"/>`);for(const i of e.holes)i.cut||h.push(`<circle data-hole="${i.hole.x},${i.hole.y}" cx="${t(c(i.x))}" cy="${t(d(i.y))}" r="0.45" fill="none" stroke="${w?S:X}" stroke-width="0.12"/>`);for(const i of e.holes){if(!i.cut)continue;const b=c(i.x),y=d(i.y);w?h.push(`<g data-cut="${i.hole.x},${i.hole.y}"><circle cx="${t(b)}" cy="${t(y)}" r="0.95" fill="none" stroke="${M}" stroke-width="0.35"/><path d="M${t(b-.65)} ${t(y-.65)}L${t(b+.65)} ${t(y+.65)}M${t(b+.65)} ${t(y-.65)}L${t(b-.65)} ${t(y+.65)}" stroke="${M}" stroke-width="0.35"/></g>`):h.push(`<path data-cut="${i.hole.x},${i.hole.y}" d="M${t(b-.45)} ${t(y-.45)}L${t(b+.45)} ${t(y+.45)}M${t(b+.45)} ${t(y-.45)}L${t(b-.45)} ${t(y+.45)}" stroke="${S}" stroke-width="0.15"/>`)}w||et(h,e,n,c,d);const k=[e.holes[0],e.holes.find(i=>i.hole.x===e.board.holes-1&&i.hole.y===0),e.holes.find(i=>i.hole.x===0&&i.hole.y===e.board.strips-1),e.holes[e.holes.length-1]];for(const i of k){if(!i)continue;const b=c(i.x),y=d(i.y);h.push(`<g data-corner="${i.hole.x},${i.hole.y}" stroke="${M}" stroke-width="0.15" fill="none"><circle cx="${t(b)}" cy="${t(y)}" r="0.9"/><path d="M${t(b-1.6)} ${t(y)}H${t(b+1.6)}M${t(b)} ${t(y-1.6)}V${t(y+1.6)}"/></g>`)}const x=o+l.h+6;return h.push(`<g data-calibration="50" stroke="${M}" stroke-width="0.25"><path d="M${t(j)} ${t(x)}H${t(j+50)}M${t(j)} ${t(x-1.5)}V${t(x+1.5)}M${t(j+50)} ${t(x-1.5)}V${t(x+1.5)}"/></g>`),h.push(`<text x="${t(j+52)}" y="${t(x+.8)}" font-size="2.2" fill="${S}">50 mm: print at 100%, no scaling; check with a ruler.</text>`),h.push(`<text x="${t(j)}" y="${t(x+5.5)}" font-size="2.2" fill="${S}">The board: ${e.board.holes} holes × ${e.board.strips} strips, ${t(e.board.holes*O)} × ${t(e.board.strips*O)} mm.</text>`),h.push("</svg>"),{side:$,width:r,height:p,svg:h.join(`
`)}}function et(s,$,n,e,l){var u;const w=F(n).wires,r=o=>$.holes.find(p=>p.hole.x===o.x&&p.hole.y===o.y);for(const o of w){const p=[o.from,...o.via,o.to].map(d=>r(d));s.push(`<polyline data-wire="${o.n}" points="${p.map(d=>`${t(e(d.x))},${t(l(d.y))}`).join(" ")}" fill="none" stroke="${S}" stroke-width="0.25" stroke-linejoin="round"/>`);let[h,g]=[p[0],p[1]];for(let d=0;d+1<p.length;d++){const[k,x]=[p[d],p[d+1]];Math.hypot(x.x-k.x,x.y-k.y)>Math.hypot(g.x-h.x,g.y-h.y)&&([h,g]=[k,x])}const m=(e(h.x)+e(g.x))/2,c=(l(h.y)+l(g.y))/2;s.push(`<g data-wire-number="${o.n}"><circle cx="${t(m)}" cy="${t(c)}" r="0.95" fill="#fff" stroke="${S}" stroke-width="0.12"/><text x="${t(m)}" y="${t(c+.5)}" font-size="1.4" text-anchor="middle" fill="${M}">${o.n}</text></g>`)}for(const o of $.parts){const p=e(o.body.x),h=l(o.body.y);s.push(`<rect data-part="${f(o.ref)}" ${o.round?'data-round="" ':""}x="${t(p)}" y="${t(h)}" width="${t(o.body.w)}" height="${t(o.body.h)}" rx="${o.round?t(Math.min(o.body.w,o.body.h)/2):"0.4"}" fill="none" stroke="${M}" stroke-width="0.15" ${o.offBoard?'stroke-dasharray="0.6 0.5"':""}/>`);const g=Object.entries(o.pins);g.length>2&&s.push(`<rect data-pin1="${f(o.ref)}" x="${t(e(o.pin1.x)-.7)}" y="${t(l(o.pin1.y)-.7)}" width="1.4" height="1.4" fill="none" stroke="${M}" stroke-width="0.15"/>`);for(const[b,y]of g)b==="K"&&s.push(`<path data-cathode="${f(o.ref)}" d="M${t(e(y.x)-.9)} ${t(l(y.y)-.9)}H${t(e(y.x)+.9)}" stroke="${M}" stroke-width="0.3"/>`);const m=(/capacitor/i.test(o.partId)||/^kicad\/c(p)?-radial-/.test(o.partId))&&/[uµμ]/i.test(o.value??""),c=o.pins["+"]??(m&&g.length===2?(u=g.find(([b])=>!["-","b","2"].includes(b)))==null?void 0:u[1]:void 0);c&&s.push(`<text data-plus="${f(o.ref)}" x="${t(e(c.x)+1)}" y="${t(l(c.y)-.5)}" font-size="1.8" font-weight="700" fill="${M}">+</text>`);const d=p+o.body.w/2,k=h+o.body.h/2,x=o.labelRotated?` transform="rotate(-90 ${t(d)} ${t(k)})"`:"",i=o.value&&o.value.length*.65<=(o.labelRotated?o.body.h:o.body.w)?o.value:null;s.push(`<text x="${t(d)}" y="${t(k+(i?-.1:.5))}" font-size="1.5" font-weight="700" text-anchor="middle" fill="${M}"${x}>${f(o.ref)}</text>`),i&&s.push(`<text x="${t(d)}" y="${t(k+1.5)}" font-size="1.2" text-anchor="middle" fill="${M}"${x}>${f(i)}</text>`)}}function ot(s,$){const n=[];let e="";for(const l of s.split(" "))e&&e.length+1+l.length>$?(n.push(e),e=l):e=e?`${e} ${l}`:l;return e&&n.push(e),n}function st(s){const $=N(s);return["component","copper"].map(n=>`<section class="sheet" data-sheet="overlay-${n}">
${tt($,n).svg}
</section>`).join(`
`)}function nt(s){return`@page { margin: 10mm;${s?" size: landscape;":""} }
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
}`}function ct(s,$={}){const n=N(s),e=E(s)?s:void 0,{scale:l,overlay:w,...r}=$,u=l===void 0||l==="fit"?D(n,r):l,o=T(n,"component",{...r,scale:u}),p=T(n,"copper",{...r,scale:u}),h=o.landscape,g=new Map(n.circuit.parts.map(a=>[a.ref,a])),m=[...n.placements].sort((a,v)=>a.ref.localeCompare(v.ref,void 0,{numeric:!0})),c=m.map(a=>{const v=g.get(a.ref),z=o.parts.find(U=>U.ref===a.ref),C=z?G(n)(z.partId):void 0,V=a.carrier&&C?`<br><small>on a carrier: ${f(_(C,a.carrier))}</small>`:"",W=C!=null&&C.notes&&!(z!=null&&z.offBoard)?`<br><small class="notes">${f(C.notes)}</small>`:"",A=z!=null&&z.offBoard?`pads, wired off the board (${Object.keys(z.pins).length})`:f((z==null?void 0:z.partId)??a.part??(v==null?void 0:v.part)??"");return`<tr><td><b>${f(a.ref)}</b></td><td>${f((v==null?void 0:v.value)??"")}</td><td>${A}${V}${W}</td><td>hole ${a.at.x}, strip ${a.at.y}, turned ${a.rotation}°</td></tr>`}).join(`
`),d=at(n,o.parts.filter(a=>a.offBoard).map(a=>a.ref),e),k=e?it(e,u,r):"",x=[...n.cuts].sort((a,v)=>a.y-v.y||a.x-v.x).map(a=>`<li>strip ${a.y}, hole ${a.x}</li>`).join(`
`),i=[...n.links].sort((a,v)=>a.from.y-v.from.y||a.from.x-v.from.x).map(a=>`<li>(${a.from.x}, ${a.from.y}) to (${a.to.x}, ${a.to.y})${a.from.x===a.to.x?`, ${H(Math.abs(a.to.y-a.from.y),"strip")}`:a.from.y===a.to.y?`, ${H(Math.abs(a.to.x-a.from.x),"hole")}`:""}</li>`).join(`
`),b=rt(n),y=`<section class="sheet" data-sheet="component">
${R(o)}
<h2>Parts (${m.length})</h2>
<table><thead><tr><th>Ref</th><th>Value</th><th>Part</th><th>Pin 1 at</th></tr></thead><tbody>
${c}
</tbody></table>
${d}</section>${k}
<section class="sheet" data-sheet="copper">
${R(p)}${b}
<h2>Cuts (${n.cuts.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">${p.cutStyle==="knife"?"Score across the strip on both sides of each hole below and lift the sliver of copper between the scores, so no copper is left around the hole.":"Drill or scrape the copper away at each hole below."} Hole numbers count from the component side; on this mirrored sheet they run right to left.</p>
<ol>
${x}
</ol>
<h2>Links (${n.links.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">Wires on the component side, from hole to hole (hole, strip).</p>
<ol>
${i}
</ol>
</section>${ht(n,h)}${w?`
${st(n)}`:""}`;return{title:n.title,scale:u,landscape:h,sheets:(n.links.length?3:2)+(k?1:0)+(w?2:0),css:nt(h),body:y}}const H=(s,$)=>`${s} ${$}${s===1?"":"s"}`;function rt(s){var h,g;if(s.kind!=="stripboard")return"";const $=(s.rails??[]).map(m=>{const c=J(s,m);return`<li>${f(m.net)} runs along strip ${m.strip} the whole way${c?`, fed by ${f(c)}`:": no pin of it sits there, so solder its lead to the strip"}</li>`}).join(`
`),n=$?`
<h2>The rails</h2>
<p style="font-size:9pt;margin:0 0 2mm">A rail is a strip reserved for one net, left uncut end to end; the net's other pins reach it by the short wires across the strips.</p>
<ol>
${$}
</ol>`:"";if(!s.cut&&!((h=s.mounts)!=null&&h.length))return n;const e=s.cut??{top:I,right:I,bottom:I,left:I},{strips:l,holes:w}=s.board,r=m=>String(Math.round(m*100)/100),u=(w-1)*O+e.left+e.right,o=(l-1)*O+e.top+e.bottom,p=(s.mounts??[]).map(m=>`<li>${f(m.id)}: hole ${m.at.x}, strip ${m.at.y}, drill ${r(m.drill)} mm</li>`).join(`
`);return`
<h2>Cut and drill the board</h2>
<p style="font-size:9pt;margin:0 0 2mm">Cut the board to ${r(u)} × ${r(o)} mm: ${r(e.top)} mm above the top strip's holes, ${r(e.bottom)} mm below the bottom strip's, ${r(e.left)} mm left of hole 0 and ${r(e.right)} mm right of hole ${w-1} (seen from the component side).${(g=s.mounts)!=null&&g.length?" Then drill the mounting holes, which take the copper there:":""}</p>${p?`
<ol>
${p}
</ol>`:""}${n}`}function at(s,$,n){if(!$.length)return"";const e=new Map(s.circuit.parts.map(u=>[u.ref,u])),l=n==null?void 0:n.boards.find(u=>u.kind==="panel"),w=[];for(const u of[...$].sort((o,p)=>o.localeCompare(p,void 0,{numeric:!0}))){const o=e.get(u),p=s.placements.find(c=>c.ref===u);if(!o||!p)continue;const h=K(o,p,G(s),s.circuit.nets);if(!h.ok||!Z(h.placed.entry))continue;const g=new Map;for(const[c,d]of h.placed.terminalHoles){const k=`${d.x},${d.y}`,x=g.get(k)??{hole:d,lugs:[],net:o.terminals[c]??""};x.lugs.push(c),g.set(k,x)}const m=[...g.values()].sort((c,d)=>c.hole.y-d.hole.y||c.hole.x-d.hole.x);m.forEach((c,d)=>{w.push(`<tr>${d===0?`<td rowspan="${m.length}"><b>${f(u)}</b>${o.value?`<br><small>${f(o.value)}</small>`:""}</td>`:""}<td>strip ${c.hole.y}, hole ${c.hole.x}</td><td>${f(c.lugs.map(k=>`${u}.${k}`).join(", "))}</td><td>${f(c.net)}</td></tr>`)})}const r=l?`They sit on ${f(l.name)} (the panel sheet)`:"They are not on the board";return`<h2>Wired off the board (${$.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">${r}: a pot, a jack, a footswitch, or a part the library has no shape for. Each has pads on the board, drawn dashed, one per net among its wired lugs. Solder a pin header or a wire at each pad and run it to the lug named; two lugs named share the pad.</p>
<table><thead><tr><th>Part</th><th>Pad on the board</th><th>Wire to lug</th><th>Net</th></tr></thead><tbody>
${w.join(`
`)}
</tbody></table>
`}function it(s,$,n){return s.boards.filter(e=>e.kind==="panel"&&e.placements.length).map(e=>{const l=T(q(s,e),"component",{...n,scale:$,pinNames:!0});return`
<section class="sheet" data-sheet="panel" data-board="${f(e.id)}">
${R(l)}
<p style="font-size:9pt;margin:2mm 0 0">${f(e.name)}: the parts wired off the board, as they could sit. Each lug is named; the table above says which pad on the board it runs to.</p>
</section>`}).join("")}function ht(s,$){if(!s.links.length)return"";const n=F(s),e={black:"#222",red:"#d22",yellow:"#e8c400",green:"#2a9d3a",blue:"#1f5fd1",orange:"#f08a00",purple:"#8a3ab9",white:"#f4f4f4",grey:"#999",brown:"#8b5a2b"},l=n.wires.map(r=>`<tr><td>${r.n}</td><td><span class="swatch" style="background:${e[r.colour]??"#888"}"></span>${f(r.colour)}</td><td>(${r.from.x}, ${r.from.y})</td><td>(${r.to.x}, ${r.to.y})</td><td>${P(r.span)}${r.via.length?` (${r.via.length} bend${r.via.length>1?"s":""}, measured round them)`:r.straight?"":" (slanted)"}</td><td><b>${P(r.cut)}</b></td><td>${f(r.net)}</td></tr>`).join(`
`),w=n.byColour.map(r=>`${f(r.colour)} ${(Math.ceil(r.total/10)/100).toFixed(2)} m`).join(", ");return`
<section class="sheet" data-sheet="wires">
<h2 style="margin-top:0">Wires to cut (${n.wires.length})</h2>
<p style="font-size:9pt;margin:0 0 2mm">One piece of solid-core insulated wire for each link. Cut length = the span between the holes + ${n.leg} mm at each end (down through the board and out to solder); strip ${n.leg} mm from each end and bend the ends down at right angles. Lengths to the nearest half millimetre; holes as (hole, strip) on the component side. Wire to have on hand: ${w}.</p>
<table><thead><tr><th>#</th><th>Colour</th><th>From</th><th>To</th><th>Span (mm)</th><th>Cut (mm)</th><th>Net</th></tr></thead><tbody>
${l}
</tbody></table>
<h2>Cutting guide, true size</h2>
<p style="font-size:9pt;margin:0 0 2mm">Always printed at 1:1, whatever the scale of the sheets above: print at 100%, check the 50 mm bar with a ruler, lay each wire along its bar and cut at the end; the copper-coloured ends are the part to strip.</p>
${Q(n,$?277:190)}
</section>`}export{ct as p};
