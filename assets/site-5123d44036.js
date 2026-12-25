'use strict';
const q=s=>document.querySelector(s),nav=q('nav'),toggle=q('.menu'),sv=document.documentElement.lang==='sv';
function menu(open){
 nav.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?(sv?'Stäng':'Close'):(sv?'Meny':'Menu'));
}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu(false)});
const modal=q('dialog');
document.querySelectorAll('[data-service]').forEach(button=>{
 button.onclick=()=>{
  const content=q('#s'+button.dataset.service);
  q('.dialogBody').replaceChildren(content.content.cloneNode(true));
  modal.showModal();modal.scrollTop=0;
 };
});
q('.x').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
 const r=modal.getBoundingClientRect();
 if(e.target.closest('a')||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
const form=q('#partnerForm');
if(form){
 const send=form.querySelector('button'),status=form.querySelector('[role=status]'),idle=send.innerHTML;
 let working=false;
 form.oninput=e=>e.target.setCustomValidity('');
 form.onsubmit=async e=>{
  e.preventDefault();
  if(working)return;
  for(const field of form.querySelectorAll('input,textarea')){
   if(!field.value.trim()){field.setCustomValidity(sv?'Fyll i fältet.':'Please complete this field.');field.reportValidity();return}
  }
  const trading=!!q('main.trading');
  const data={source:trading?'Venqia trading vertical page':'Venqia website',formType:trading?'Trading partnership inquiry':'Partner inquiry',name:form.elements.namedItem('name').value.trim(),email:form.email.value.trim(),message:form.message.value.trim(),pageUrl:location.origin+location.pathname,submittedAt:new Date().toISOString()};
  working=true;send.disabled=true;send.textContent=sv?'Skickar …':'Sending…';status.textContent='';
  const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),12000);
  try{
   const r=await fetch('https://services.leadconnectorhq.com/hooks/4FNoL5qzSOQJXLKpQqij/webhook-trigger/8e642f85-647b-4402-bf94-f314bbce1a2c',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:stop.signal,credentials:'omit'});
   if(!r.ok)throw Error('delivery');
   form.reset();form.querySelector('.fields').hidden=true;form.querySelector('.note').hidden=true;send.hidden=true;
   status.textContent=sv?'Tack. Vi har tagit emot er förfrågan.':'Thank you. We’ve received your enquiry.';
  }catch{
   status.textContent=sv?'Vi kunde inte bekräfta att förfrågan kom fram. Kontakta oss på partnerships@venqia.com.':'We could not confirm receipt. Please email partnerships@venqia.com.';
   send.disabled=false;send.innerHTML=idle;working=false;
  }finally{clearTimeout(timer)}
 };
 send.disabled=false;
}
const old={'#model':'approach','#career-areas':'career-areas','#vacancies':'vacancies'};
if(old[location.hash])document.getElementById(old[location.hash])?.scrollIntoView();
