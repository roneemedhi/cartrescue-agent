import{cartAction,enquiryCheck,clampNumber}from'./logic.js';
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#go').onclick=()=>{const r=$('#r');const x=cartAction({value:$('#v').value,cod:$('#cod').checked,confirmed:$('#confirmed').checked});r.textContent=`${x.action} — ${x.why}`;};
function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';const b=$('#theme');b.textContent=dark?'Light':'Dark';b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme')}
$('#theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';d.style.colorScheme=d.dataset.theme;try{localStorage.setItem('cartrescue-agent:theme',d.dataset.theme)}catch(e){}syncTheme()};
syncTheme();
const KEY='cartrescueEnquiries';const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.slice(-50):[]}catch{return[]}};
function inbox(){$('#inbox').innerHTML=load().map(e=>`<p><b>${esc(e.name)}</b> · ${esc(e.email)}<br>${esc(e.message)}</p>`).join('')||'<p>No enquiries yet.</p>'}inbox();
$('#form').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));if(!enquiryCheck(data)){$('#formMsg').textContent='Please add name, a valid email and a message.';return}const all=load();all.push({...data,agent:'Cart + COD Rescue Agent',at:new Date().toISOString()});localStorage.setItem(KEY,JSON.stringify(all));$('#formMsg').textContent='Enquiry saved locally for this demo. No message was sent.';e.target.reset();inbox()};
$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(load(),null,2)],{type:'application/json'}));a.download='cartrescue-enquiries.json';a.click()};
