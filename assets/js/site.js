
(function(){
  // Filters (football / basketball)
  function applyFilters(){
    var f = document.getElementById('filters');
    if(!f) return;
    var comp = document.getElementById('f-comp').value;
    var risk = document.getElementById('f-risk').value;
    var cards = document.querySelectorAll('[data-comp]');
    var shown = 0;
    cards.forEach(function(c){
      var ok = (!comp || c.dataset.comp === comp) && (!risk || c.dataset.risk === risk);
      c.style.display = ok ? '' : 'none';
      if(ok) shown++;
    });
    var empty = document.getElementById('empty');
    if(empty) empty.style.display = shown ? 'none' : 'block';
  }
  document.addEventListener('DOMContentLoaded', function(){
    ['f-comp','f-risk'].forEach(function(id){
      var el = document.getElementById(id);
      if(el) el.addEventListener('change', applyFilters);
    });
    applyFilters();
    // Newsletter (localStorage only, no backend)
    document.querySelectorAll('form.newsletter-form').forEach(function(form){
      form.addEventListener('submit', function(ev){
        ev.preventDefault();
        var input = form.querySelector('input[type=email]');
        var msg = form.parentElement.querySelector('.nl-msg');
        var email = (input.value || '').trim();
        if(!email || email.indexOf('@') < 0){ if(msg){msg.textContent = '✗';} return; }
        try{
          var key = 'lebrief_newsletter_' + document.documentElement.lang;
          var list = JSON.parse(localStorage.getItem(key) || '[]');
          if(list.indexOf(email) < 0) list.push(email);
          localStorage.setItem(key, JSON.stringify(list));
          if(msg){ msg.textContent = msg.dataset.ok; msg.style.color = '#C6F232'; }
          form.reset();
        }catch(e){ if(msg){ msg.textContent = 'Local storage unavailable.'; } }
      });
    });
  });
})();
