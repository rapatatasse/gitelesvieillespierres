(function(){
  var EN=document.documentElement.lang==='en';
  var L=function(fr,en){return EN?en:fr;};
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.textContent=o?L('Fermer','Close'):'Menu';});}

  // Galerie : filtres + visionneuse
  var gal=document.querySelector('.gallery');
  if(gal){
    var figs=[].slice.call(gal.querySelectorAll('figure'));
    var empty=document.querySelector('.gallery-empty');
    document.querySelectorAll('.filters button').forEach(function(b){
      b.addEventListener('click',function(){
        document.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed','false')});
        b.setAttribute('aria-pressed','true');
        var c=b.dataset.cat,n=0;
        figs.forEach(function(f){var show=c==='all'||f.dataset.cat===c;f.hidden=!show;if(show)n++;});
        if(empty){empty.hidden=n>0;}
      });
    });
    var lb,idx=0;
    function visible(){return figs.filter(function(f){return !f.hidden});}
    function show(i){var v=visible();idx=(i+v.length)%v.length;var f=v[idx];lb.querySelector('img').src=f.dataset.full;lb.querySelector('img').alt=f.querySelector('img').alt;}
    function open(f){
      if(!lb){
        lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label',L('Photo agrandie','Enlarged photo'));
        lb.innerHTML='<img alt=""><button class="x" aria-label="'+L('Fermer','Close')+'">×</button><button class="prev" aria-label="'+L('Photo précédente','Previous photo')+'">‹</button><button class="next" aria-label="'+L('Photo suivante','Next photo')+'">›</button>';
        document.body.appendChild(lb);
        lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))lb.hidden=true;});
        lb.querySelector('.prev').addEventListener('click',function(){show(idx-1)});
        lb.querySelector('.next').addEventListener('click',function(){show(idx+1)});
        document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
      }
      lb.hidden=false;show(visible().indexOf(f));lb.querySelector('.x').focus();
    }
    figs.forEach(function(f){f.tabIndex=0;f.addEventListener('click',function(){open(f)});f.addEventListener('keydown',function(e){if(e.key==='Enter')open(f)});});
  }

  try{var h=new URLSearchParams(location.search).get('h');if(h){var r=document.querySelector('input[name="hebergement"][value="'+h+'"]');if(r)r.checked=true;}}catch(e){}

  // Formulaires : validation + message de confirmation.
  // Pour l'envoi réel, renseigner data-endpoint (ex. Formspree) sur la balise <form>.
  document.querySelectorAll('form[data-form]').forEach(function(form){
    var a=form.querySelector('#arrivee'),d=form.querySelector('#depart');
    if(a&&d){
      var today=new Date().toISOString().slice(0,10);a.min=today;d.min=today;
      a.addEventListener('change',function(){d.min=a.value||today;});
    }
    form.addEventListener('submit',function(e){
      e.preventDefault();
      form.querySelectorAll('.err').forEach(function(x){x.remove()});
      if(a&&d&&a.value&&d.value&&d.value<=a.value){
        var m=document.createElement('p');m.className='err';m.textContent=L('La date de départ doit être après la date d’arrivée.','The departure date must be after the arrival date.');d.parentNode.appendChild(m);d.focus();return;
      }
      if(!form.checkValidity()){form.reportValidity();return;}
      var done=function(){
        var ok=document.createElement('div');ok.className='form-ok full';ok.setAttribute('role','status');
        ok.innerHTML=L('<b>Merci pour votre message.</b><p>Nous avons bien reçu votre demande, nous la traitons dans les plus brefs délais. Nous revenons vers vous pour confirmer votre réservation.</p>','<b>Thank you for your message.</b><p>We have received your request and will deal with it as soon as possible. We will get back to you to confirm your booking.</p>');
        form.replaceWith(ok);ok.scrollIntoView({block:'center'});
      };
      var ep=form.dataset.endpoint;
      if(ep){
        fetch(ep,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}}).then(function(r){if(r.ok)done();else throw 0;}).catch(function(){
          var m=document.createElement('p');m.className='err full';m.textContent=L('L’envoi n’a pas abouti. Réessayez ou écrivez-nous à old.stones@outlook.fr.','Your message could not be sent. Please try again or email us at old.stones@outlook.fr.');form.appendChild(m);
        });
      } else done();
    });
  });
})();
