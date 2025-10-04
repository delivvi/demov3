
document.addEventListener('DOMContentLoaded', ()=>{
  const y = new Date().getFullYear(); 
  const el = document.getElementById('year'); if(el) el.innerText = y;
  const form = document.getElementById('contact-form');
  if(form) form.addEventListener('submit', (e)=>{ e.preventDefault(); alert('Спасибо! Ваше сообщение отправлено (демо).'); form.reset(); });
  // mobile menu placeholders
  const t1 = document.getElementById('mobile-menu-toggle');
  const t2 = document.getElementById('mobile-menu-toggle-2');
  [t1,t2].forEach(t=>{ if(!t) return; t.addEventListener('click', ()=> alert('Мобильное меню — в демо-версии.')) });
});
