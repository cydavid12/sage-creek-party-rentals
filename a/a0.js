var e={linens:`Linens`,centerpieces:`Centerpieces`,florals:`Custom floral arrangements`,arches:`Arches`,booth:`Photo booth`},t={sage:{name:`Sage`,fill:`#9db596`,edge:`#7d9877`},ivory:{name:`Ivory`,fill:`#f6efe1`,edge:`#dccfb8`},blush:{name:`Blush`,fill:`#ecc9c2`,edge:`#d3a79f`},navy:{name:`Navy`,fill:`#2f3f5c`,edge:`#22304a`}},n=[[250,300],[450,300],[650,300],[250,490],[450,490],[650,490]];function r(e,t,n){return`<g transform="translate(${e} ${t}) rotate(${n})"><rect x="-13" y="-11" width="26" height="22" rx="6" fill="#c9a77a" stroke="#6b4f33" stroke-width="1.6"/><rect x="-13" y="-11" width="26" height="6" rx="3" fill="#b08d60" stroke="#6b4f33" stroke-width="1.2"/></g>`}function i(e,t,n=1){let r=[],i=[`#f3d6d0`,`#f7efe2`,`#e9b7b0`,`#f6e3b8`,`#d98f8a`];for(let e=0;e<7;e++){let t=Math.PI*2*e/7;r.push(`<circle cx="${(Math.cos(t)*11*n).toFixed(1)}" cy="${(Math.sin(t)*11*n).toFixed(1)}" r="${(7*n).toFixed(1)}" fill="${i[e%i.length]}" stroke="#8a5a55" stroke-width="0.8"/>`)}return`<g transform="translate(${e} ${t})">
    <ellipse cx="3" cy="5" rx="${22*n}" ry="${18*n}" fill="#1d2b22" opacity=".12"/>
    <circle r="${20*n}" fill="#6f8f6a"/>
    <circle cx="${-14*n}" cy="${6*n}" r="${8*n}" fill="#88a57f"/>
    <circle cx="${15*n}" cy="${-5*n}" r="${7*n}" fill="#7d9a76"/>
    ${r.join(``)}
    <circle r="${5*n}" fill="#e7c36a" stroke="#9a7a32" stroke-width="0.8"/>
  </g>`}function a(e={}){let a={linens:!!e.linens,linen:t[e.linen]?e.linen:`sage`,centerpieces:!!e.centerpieces,florals:!!e.florals,arches:!!e.arches,booth:!!e.booth};return`<svg class="scene" viewBox="84 16 776 596" role="img" aria-label="Illustrated top-down reception with round tables${a.arches?`, an arch`:``}${a.booth?` and a photo booth`:``}">
    <defs>
      <pattern id="boards" width="60" height="26" patternUnits="userSpaceOnUse">
        <rect width="60" height="26" fill="#e9dcc6"/>
        <path d="M0 26 H60 M30 0 V26" stroke="#dccbb0" stroke-width="1.4"/>
      </pattern>
      <pattern id="rug" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="#efe6d6"/>
        <circle cx="9" cy="9" r="2" fill="#e2d3bc"/>
      </pattern>
    </defs>
    <rect x="80" y="16" width="780" height="600" fill="url(#boards)"/>
    <rect x="104" y="232" width="592" height="356" rx="18" fill="url(#rug)" stroke="#d8c7ab" stroke-width="2"/>
    ${function(){let e=e=>`<g>
    <rect x="${e}" y="26" width="118" height="54" rx="4" fill="#f8f3e8" stroke="#b9a585" stroke-width="3"/>
    <rect x="${e+7}" y="33" width="104" height="40" fill="#d9e4dc"/>
    <path d="M${e+59} 33 V73 M${e+7} 53 H${e+111}" stroke="#b9a585" stroke-width="2.5"/>
    <path d="M${e+12} 68 L${e+40} 38" stroke="#ffffff" stroke-width="4" opacity=".55"/>
  </g>`,t=(e,t)=>`<g transform="translate(${e} ${t})">
    <ellipse cx="3" cy="4" rx="22" ry="18" fill="#1d2b22" opacity=".10"/>
    <circle r="20" fill="#6f8f6a"/>
    <circle cx="-8" cy="-6" r="10" fill="#88a57f"/>
    <circle cx="9" cy="5" r="9" fill="#5f7f5c"/>
    <circle cx="2" cy="-2" r="7" fill="#9db596"/>
    <circle r="22" fill="none" stroke="#a8704f" stroke-width="3"/>
  </g>`;return`<g>${e(150)}${e(632)}${t(112,120)}${t(826,236)}</g>`}()}
    ${a.florals&&!a.arches?function(){let e=[];for(let t=0;t<12;t++)e.push(i(120+t*60,40+Math.sin(t*.9)*6,.55));return`<g><path d="M110 40 Q450 62 790 40" fill="none" stroke="#6f8f6a" stroke-width="3"/>${e.join(``)}</g>`}():``}
    ${a.arches?function(e){let t=e.florals,n=[];return t&&[[318,150],[330,118],[356,92],[392,76],[430,70],[470,70],[508,76],[544,92],[570,118],[582,150],[322,186],[578,186]].forEach((e,t)=>n.push(i(e[0],e[1],.62+t%3*.08))),`<g>
    <ellipse cx="450" cy="214" rx="150" ry="12" fill="#1d2b22" opacity=".10"/>
    <path d="M326 206 V140 A124 124 0 0 1 574 140 V206" fill="none" stroke="#b8925f" stroke-width="14" stroke-linecap="round"/>
    <path d="M326 206 V140 A124 124 0 0 1 574 140 V206" fill="none" stroke="#8d6a3f" stroke-width="2" opacity=".6"/>
    <rect x="314" y="200" width="24" height="12" rx="3" fill="#8d6a3f"/>
    <rect x="562" y="200" width="24" height="12" rx="3" fill="#8d6a3f"/>
    ${n.join(``)}
  </g>`}(a):``}
    ${a.booth?function(){let e=[];for(let t=0;t<7;t++)e.push(`<circle cx="${742+t*15}" cy="84" r="3.4" fill="#f6d98a" stroke="#9a7a32" stroke-width="0.8"/>`);return`<g>
    <rect x="724" y="74" width="140" height="128" rx="8" fill="#1d2b22" opacity=".10" transform="translate(5 8)"/>
    <rect x="724" y="74" width="140" height="128" rx="8" fill="#f7f1e6" stroke="#243b31" stroke-width="3"/>
    <rect x="724" y="74" width="140" height="18" rx="8" fill="#243b31"/>
    ${e.join(``)}
    <path d="M736 92 V192 M852 92 V192" stroke="#d8c7ab" stroke-width="2"/>
    <path d="M740 100 C760 130 752 160 742 190 M848 100 C828 130 836 160 846 190" fill="none" stroke="#e7cfc4" stroke-width="8" stroke-linecap="round"/>
    <rect x="770" y="150" width="48" height="34" rx="6" fill="#3b3a38" stroke="#1f1e1d" stroke-width="2"/>
    <circle cx="794" cy="167" r="11" fill="#6d7f8c" stroke="#1f1e1d" stroke-width="2"/>
    <circle cx="790" cy="163" r="3.5" fill="#d7e3ea"/>
    <rect x="806" y="153" width="8" height="5" rx="1" fill="#e7c36a"/>
    <path d="M794 184 V196 M782 196 H806" stroke="#3b3a38" stroke-width="3" stroke-linecap="round"/>
    <rect x="736" y="186" width="22" height="10" rx="3" fill="#c9a77a" stroke="#6b4f33" stroke-width="1.2"/>
    <circle cx="747" cy="191" r="3" fill="#e7a9a2"/>
    <text x="794" y="128" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="16" fill="#243b31">Photo booth</text>
  </g>`}():``}
    ${n.map(([e,n])=>function(e,n,a){let o=[];for(let t=0;t<8;t++){let i=Math.PI*2*t/8+Math.PI/8;o.push(r(e+Math.cos(i)*78,n+Math.sin(i)*78,i*180/Math.PI+90))}let s=a.linens?t[a.linen]||t.sage:null,c=s?`<circle r="64" fill="${s.fill}" stroke="${s.edge}" stroke-width="2.5"/>
       <circle r="64" fill="none" stroke="#ffffff" stroke-width="1" opacity=".35"/>
       <path d="M-44 -30 A54 54 0 0 1 10 -53" fill="none" stroke="#ffffff" stroke-width="5" opacity=".28" stroke-linecap="round"/>
       <circle r="50" fill="none" stroke="${s.edge}" stroke-width="1.2" stroke-dasharray="3 5" opacity=".7"/>`:`<circle r="62" fill="#c8a276" stroke="#8a6842" stroke-width="2.5"/>
       <path d="M-50 -10 Q-20 -16 10 -10 T58 -8 M-54 12 Q-10 6 30 14 T60 12 M-40 -32 Q0 -38 44 -30 M-36 34 Q0 30 40 36" fill="none" stroke="#a9825a" stroke-width="1.6" opacity=".8"/>`,l=[];for(let e=0;e<8;e++){let t=Math.PI*2*e/8+Math.PI/8,n=Math.cos(t)*44,r=Math.sin(t)*44;if(l.push(`<circle cx="${n.toFixed(1)}" cy="${r.toFixed(1)}" r="9" fill="#fffdf8" stroke="#cdbfa8" stroke-width="1.2"/><circle cx="${n.toFixed(1)}" cy="${r.toFixed(1)}" r="5" fill="none" stroke="#e3d7c3" stroke-width="1"/>`),a.florals){let n=Math.cos(t+.36)*45,r=Math.sin(t+.36)*45;l.push(`<g transform="translate(${n.toFixed(1)} ${r.toFixed(1)})"><ellipse rx="5" ry="3" fill="#fbf6ea" stroke="#c9b89c" stroke-width="0.8" transform="rotate(30)"/><circle cx="1" cy="-1" r="2.6" fill="${e%2?`#e7a9a2`:`#f1d38a`}"/><circle cx="-3" cy="2" r="1.8" fill="#7f9d78"/></g>`)}}let u=a.centerpieces?i(0,0,1):`<circle r="6" fill="#b08d60" opacity=".5"/>`;return`<g>
    <ellipse cx="${e+6}" cy="${n+10}" rx="86" ry="80" fill="#1d2b22" opacity=".10"/>
    ${o.join(``)}
    <g transform="translate(${e} ${n})">${c}${l.join(``)}${u}</g>
  </g>`}(e,n,a)).join(``)}
  </svg>`}var o=document.querySelector(`#scene`),s=document.querySelector(`#event`),c=document.querySelector(`#date`),l=document.querySelector(`#message`),u=document.querySelector(`#status`),d=document.querySelector(`#count`),f=document.querySelector(`#linen-wrap`),p=[`linens`,`centerpieces`,`florals`,`arches`,`booth`],m=()=>p.filter(e=>document.querySelector(`input[name=item][value="${e}"]`).checked),h=()=>document.querySelector(`.linen[aria-pressed="true"]`)?.dataset.linen||`sage`,g=()=>{let e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)};function _(e){let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?``:new Date(t,n-1,r).toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`})}function v(){u.textContent=``;let n=m(),r=e=>n.includes(e);f.hidden=!r(`linens`),o.innerHTML=a({linens:r(`linens`),linen:h(),centerpieces:r(`centerpieces`),florals:r(`florals`),arches:r(`arches`),booth:r(`booth`)});let i=document.querySelector(`#chosen-list`);i.innerHTML=``;let p=n.map(n=>n===`linens`?`Linens (`+t[h()].name.toLowerCase()+` in the illustration)`:e[n]);p.length||p.push(`Nothing chosen yet`),p.forEach(e=>{let t=document.createElement(`li`);t.textContent=e,i.appendChild(t)});let v=s.value?s.value:`No event chosen yet`,y=c.value&&c.value>=g()?_(c.value):`No date chosen yet`;document.querySelector(`#chosen-event`).textContent=v+` · `+y,d.textContent=n.length===1?`1 rental chosen`:n.length+` rentals chosen`,document.querySelector(`#item-err`).textContent=n.length?``:`Choose at least one rental.`,document.querySelector(`#event-err`).textContent=``,document.querySelector(`#date-err`).textContent=``,document.querySelector(`#form-err`).textContent=``;let b=[];if(n.length||b.push(`item`),s.value||b.push(`event`),c.value?c.value<g()&&(document.querySelector(`#date-err`).textContent=`Choose today or a later date.`,b.push(`past`)):b.push(`date`),b.length){l.value=``;return}let x=n.map(e=>e===`linens`?`linens`:e===`centerpieces`?`centerpieces`:e===`florals`?`custom floral arrangements`:e===`arches`?`arches`:`a photo booth`),S=s.value===`Other celebration`?`a celebration`:s.value===`Wedding`?`a wedding`:s.value===`Party`?`a party`:`a shower`;l.value=`Hi Sage Creek Party Rentals! I'd like to ask about `+function(e){return e.length===1?e[0]:e.slice(0,-1).join(`, `)+` and `+e[e.length-1]}(x)+` for `+S+` on `+_(c.value)+`. Is that date available?`}c.min=g(),document.querySelectorAll(`input[name=item]`).forEach(e=>e.addEventListener(`change`,()=>v())),document.querySelectorAll(`.linen`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.linen`).forEach(e=>e.setAttribute(`aria-pressed`,`false`)),e.setAttribute(`aria-pressed`,`true`),v()})}),s.addEventListener(`change`,()=>v()),c.addEventListener(`change`,()=>v()),c.addEventListener(`input`,()=>v()),document.querySelector(`#copy`).addEventListener(`click`,async()=>{if(m().length||(document.querySelector(`#item-err`).textContent=`Choose at least one rental.`),s.value||(document.querySelector(`#event-err`).textContent=`Choose an event.`),c.value||(document.querySelector(`#date-err`).textContent=`Choose a date.`),!l.value)u.textContent=`Add the missing details before copying.`;else try{await navigator.clipboard.writeText(l.value),u.textContent=`Copied.`}catch{l.focus(),l.select(),u.textContent=`Select the message and copy it.`}}),v();