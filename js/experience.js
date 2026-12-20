/* Original radio exhibit; all copy and signal-stage definitions live in content.js. */
(() => {
  const p=window.RADIO_CONTENT.project,c=p.exhibit,s=window.RADIO_CONTENT.signalStory;
  if(!c||!s)return;
  const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
  const guide=document.createElement('a');guide.href=p.capacitorGuide.src;guide.textContent=p.capacitorGuide.label;document.querySelector('#m1-gallery').parentElement.after(guide);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const story=document.createElement('section');story.id='signal-story';story.className='signal-story';story.setAttribute('aria-labelledby','signal-story-title');
  story.innerHTML=`<div class="signal-story-head"><p class="eyebrow">${esc(s.eyebrow)}</p><h2 id="signal-story-title">${esc(s.title)}</h2><p>${esc(s.intro)}</p></div><div class="signal-explorer"><div class="signal-stages" role="group" aria-label="${esc(s.controls)}">${s.stages.map((v,i)=>`<button type="button" data-signal="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${esc(v.name)}<small>${esc(v.status)}</small></button>`).join('')}</div><div class="signal-screen"><div class="signal-screen-label"><span>${esc(s.screenLabel)}</span><span id="signal-stage-number"></span></div><svg viewBox="0 0 800 180" role="img" aria-labelledby="signal-svg-title"><title id="signal-svg-title"></title><path class="signal-baseline" d="M0 90H800"/><path id="signal-path"/></svg><div class="signal-description" aria-live="polite" aria-atomic="true"><h3 id="signal-name"></h3><p id="signal-copy"></p></div><div class="signal-screen-footer"><span>${esc(s.note)}</span><button type="button" id="signal-next">${esc(s.next)} →</button></div></div></div>`;
  document.querySelector('.overview').before(story);
  let stage=0;
  function show(i){stage=i;const item=s.stages[i];story.querySelectorAll('[data-signal]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
    document.querySelector('#signal-name').textContent=item.title;document.querySelector('#signal-copy').textContent=item.text;
    document.querySelector('#signal-svg-title').textContent=item.waveAlt;document.querySelector('#signal-stage-number').textContent=`0${i+1} / ${s.stages.length}`;
    const path=Array.from({length:801},(_,x)=>{const envelope=24+15*Math.sin(x*.018);let y;
      if(item.wave==='air')y=16*Math.sin(x*.21)+15*Math.sin(x*.37)+13*Math.sin(x*.09);
      else if(item.wave==='tuned')y=envelope*Math.sin(x*.24);
      else if(item.wave==='gain')y=envelope*1.6*Math.sin(x*.24);
      else if(item.wave==='detected')y=envelope;
      else y=48*Math.sin(x*.018);
      return `${x?'L':'M'}${x},${90-y}`;}).join(' ');
    document.querySelector('#signal-path').setAttribute('d',path);
    if(!reduced.matches&&story.animate)story.querySelector('.signal-description').animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220});
  }
  story.querySelectorAll('[data-signal]').forEach((b,i)=>b.addEventListener('click',()=>show(i)));
  document.querySelector('#signal-next').addEventListener('click',()=>show((stage+1)%s.stages.length));show(0);
  let scheduled=false;
  const update=()=>{scheduled=false;document.body.classList.toggle('reading-build',document.querySelector('#milestones').getBoundingClientRect().top<140);};
  document.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}},{passive:true});update();
})();