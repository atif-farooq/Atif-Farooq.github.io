// Year
document.getElementById('year').textContent = new Date().getFullYear();
 
// Typing effect
const phrases = ['Building with AI','Laravel & React','Full-Stack Systems','LLMs, RAG & MCP','Remote-Ready'];
let pi = 0, ci = 0, deleting = false;
const el = document.getElementById('typed');
function type(){
  const word = phrases[pi];
  if(!deleting){
    el.textContent = word.slice(0,++ci);
    if(ci === word.length){ deleting = true; setTimeout(type,2200); return; }
  } else {
    el.textContent = word.slice(0,--ci);
    if(ci === 0){ deleting = false; pi = (pi+1)%phrases.length; }
  }
  setTimeout(type, deleting ? 45 : 80);
}
setTimeout(type, 900);
 
// Scroll reveal
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
