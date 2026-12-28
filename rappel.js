/* 28/12/2026 (Thierry) : rappel affiché à l'écran après réservation (merci.html et message du formulaire) — passage sur scène confirmé + 3 avantages si réservé au moins 15 jours avant. Même texte que le mail de billets (robots n8n). */
window.jccRappel=function(o){
  function e(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  var b=String(o.badge||''), rec=b.indexOf('Je recrute')===0, job=b.indexOf('Je cherche')===0, m=/^(\d+)h(.*)$/.exec(o.heure||''), hs=m?(m[1]-1)+'h'+m[2]:'', h='';
  var a=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  var tot=String(o.date)>='2027'&&Math.round((Date.parse(o.date+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5)>=15;
  if(o.scene) h+='<div style="border:3px solid #1e8e3e;background:#eef8f0;border-radius:12px;padding:14px 16px;margin:16px 0;text-align:left;color:#161616"><b style="font-size:1.15em;color:#1e8e3e">🎤 C\'est confirmé : vous montez sur scène !</b><br>Vous l\'avez indiqué en réservant : votre place sur scène vous est réservée'+(hs?', à partir de <b>'+e(hs)+'</b>':'')+'.<br>'
    +(rec?'Vous avez <b>3 minutes</b> pour présenter votre offre d\'emploi.':'Vous avez <b>1 minute</b> pour vous présenter aux employeurs.')+'<br>'
    +(o.tc?'Vous êtes interviewé par Thierry, pour vous mettre à l\'aise :-)':'Vous êtes interviewé sur scène, pour vous mettre à l\'aise :-)')+'</div>';
  if(tot) h+='<div style="border:3px solid #c8102e;border-radius:12px;padding:14px 16px;margin:16px 0;text-align:left;color:#161616"><b style="font-size:1.1em;color:#c8102e">Vous avez réservé tôt : vos 3 avantages</b><br><b>1. Le Carré Or :</b> vous êtes assis dans les 4 premiers rangs.<br><b>2. Un cadeau vous attend à l\'entrée'+(b?' :':'.')+'</b> '+(!b?'':rec?'le jeu ON VOUS RAPPELLERA, qui vous aide à créer votre fiche de poste en équipe.':'à choisir sur place dans le pack souvenir.<br><img src="images/surprise/pack-souvenir.jpg" alt="Le pack souvenir" style="display:block;width:100%;max-width:260px;height:auto;margin:8px 0;border-radius:8px">')+(b&&!rec?'':'<br>')
    +(o.scene?'<b>3. Votre place sur scène est assurée.</b>'
     :rec?'<b>3. Votre place sur scène est assurée :</b> pour la prendre, appelez le 06 10 70 30 90 (300 € HT seulement en cas d\'embauche).'
     :job?'<b>3. Votre place sur scène est assurée :</b> si vous voulez vous présenter aux employeurs, appelez le 06 10 70 30 90.'
     :'<b>3. Les entreprises qui recrutent :</b> vous en êtes informé au fil de l\'eau.')+'</div>';
  return h;
};
