// Highlights the current section in the sticky contents list (adapted from ericavanee.github.io).
const links=[...document.querySelectorAll('.contents a')];
const targets=links.map(a=>document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
function mark(){let current=targets.filter(t=>t.getBoundingClientRect().top<=innerHeight*.32).pop()||targets[0];if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)current=targets.at(-1);links.forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
if(targets.length){mark();addEventListener('scroll',mark,{passive:true})}
