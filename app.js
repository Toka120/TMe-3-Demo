const team = {
  name:'Les Renards',
  players:[
    {name:'Aster',role:'Top',rank:'Diamant II',win:58,games:42},
    {name:'Nova',role:'Jungle',rank:'Maître',win:61,games:38},
    {name:'Pixel',role:'Mid',rank:'Diamant I',win:56,games:45},
    {name:'Echo',role:'Bot',rank:'Émeraude I',win:54,games:36},
    {name:'Lynx',role:'Support',rank:'Diamant III',win:57,games:40}
  ],
  goals:[{name:'Aster',text:'Améliorer la gestion des vagues',done:false},
    {name:'Nova',text:'Préparer les objectifs en équipe',done:true},
    {name:'Pixel',text:'Travailler les déplacements en début de partie',done:false}],
  rewards:[{text:'Séance de coaching individuelle',owner:'Nova'},
    {text:'Analyse de partie supplémentaire',owner:'Disponible'}],
  pool:['Ahri','Orianna','Viktor'],
  planning:[{text:'Scrim équipe',day:'Mardi',time:'19:00',joined:true},
    {text:'Analyse des parties',day:'Jeudi',time:'18:30',joined:false}]
};
const solo = {
  name:'Mon espace',
  players:[{name:'Pixel',role:'Mid',rank:'Diamant I',win:56,games:45}],
  goals:[{name:'Pixel',text:'Travailler les déplacements en début de partie',done:false}],
  rewards:[{text:'Séance d’analyse',owner:'Disponible'}],
  pool:['Ahri','Viktor'],
  planning:[{text:'Analyse personnelle',day:'Jeudi',time:'18:30',joined:false}]
};
const champions = {
  Ahri:{role:'Mid',runes:'Invocation et précision · Exemple fictif',items:'Objet de départ · Bottes · Objet principal'},
  Orianna:{role:'Mid',runes:'Sorcellerie et inspiration · Exemple fictif',items:'Objet de départ · Objet principal · Bottes'},
  Viktor:{role:'Mid',runes:'Sorcellerie et précision · Exemple fictif',items:'Objet de départ · Bottes · Objet principal'},
  Garen:{role:'Top',runes:'Précision et détermination · Exemple fictif',items:'Objet de départ · Objet défensif · Bottes'},
  Jinx:{role:'Bot',runes:'Précision et inspiration · Exemple fictif',items:'Objet de départ · Objet de dégâts · Bottes'}
};
const titles={overview:'Vue d’ensemble',stats:'Statistiques',roster:'Joueurs',pool:'Pools',planning:'Planning',coaching:'Coaching',draft:'Draft et overlay',rewards:'Récompenses',team:'Mon espace'};
const content=document.querySelector('#content');
let space='team', page='overview', champion='Ahri';
function current(){return space==='team'?team:solo;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function rows(items){return '<div class="rows">'+items.join('')+'</div>';}
function row(title,sub,action=''){return '<div class="row"><div><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></div>'+action+'</div>';}
function tag(t){return '<span class="tag">'+esc(t)+'</span>';}
function action(label,kind,i){return '<button class="action" data-action="'+kind+'" data-index="'+i+'">'+esc(label)+'</button>';}
function head(title,sub){return '<div class="page-head"><div class="eyebrow">Démonstration</div><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div>';}
function players(){return rows(current().players.map(p=>'<div class="row"><div class="person"><div class="avatar">'+esc(p.name[0])+'</div><div><strong>'+esc(p.name)+'</strong><small>'+esc(p.role+' · '+p.rank)+'</small></div></div>'+tag(p.win+' % victoire')+'</div>'));}
function metric(label,value,sub){return '<div class="card metric"><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong><small>'+esc(sub)+'</small></div>';}
function select(id,options,selected){return '<select class="field" id="'+id+'">'+options.map(o=>'<option value="'+esc(o)+'"'+(o===selected?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select>';}
function render(next){
  page=next;
  const s=current(), average=Math.round(s.players.reduce((n,p)=>n+p.win,0)/s.players.length);
  document.querySelector('#crumb').textContent=titles[page];
  document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);b.setAttribute('aria-current',b.dataset.page===page?'page':'false');});
  let html='';
  if(page==='overview') html='<div class="hero"><div class="hero-copy"><div class="eyebrow">Espace · Démonstration</div><h1>'+esc(s.name)+'</h1><p>Retrouvez les résultats, le planning et les objectifs de votre espace.</p></div><svg aria-hidden="true"><use href="#fox"/></svg></div><div class="metrics">'+metric('Joueurs',s.players.length,'Effectif fictif')+metric('Victoire moyenne',average+' %','Statistiques fictives')+metric('Objectifs en cours',s.goals.filter(g=>!g.done).length,'Suivi de coaching')+'</div><div class="section-head"><h2>Effectif</h2><p>Joueurs de cet espace</p></div>'+players();
  if(page==='roster') html=head('Joueurs','Classement et résultats de chaque joueur.')+players();
  if(page==='stats') html=head('Statistiques','Résultats de démonstration par joueur.')+'<div class="metrics">'+metric('Parties',s.players.reduce((n,p)=>n+p.games,0),'Total fictif')+metric('Victoire moyenne',average+' %','Par joueur')+metric('Joueurs',s.players.length,'Dans cet espace')+'</div><div class="section-head"><h2>Taux de victoire</h2></div>'+rows(s.players.map(p=>'<div class="row stat-row"><strong>'+esc(p.name)+'</strong><div class="bar"><i style="width:'+p.win+'%"></i></div>'+tag(p.win+' %')+'</div>'));
  if(page==='pool') html=head('Pools','Champions suivis dans cet espace.')+rows(s.pool.map((c,i)=>row(c,champions[c].role,action('Retirer','pool-remove',i))))+'<div class="card form"><label for="pool-choice">Ajouter un champion</label>'+select('pool-choice',Object.keys(champions).filter(c=>!s.pool.includes(c)))+'<button class="action" data-action="pool-add"'+(s.pool.length===Object.keys(champions).length?' disabled':'')+'>Ajouter</button></div>';
  if(page==='planning') html=head('Planning','Sessions fictives de la semaine.')+rows(s.planning.map((p,i)=>row(p.text,p.day+' · '+p.time,action(p.joined?'Annuler ma participation':'Participer','join',i))))+'<div class="card form"><label for="session">Nouvelle session</label><input id="session" maxlength="60" placeholder="Nom de la session">'+select('day',['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'])+'<input id="time" type="time" value="19:00"><button class="action" data-action="session">Ajouter</button></div>';
  if(page==='coaching') html=head('Coaching','Objectifs individuels et progression.')+rows(s.goals.map((g,i)=>row(g.text,g.name+' · '+(g.done?'Terminé':'En cours'),action(g.done?'Rouvrir':'Terminer','goal',i))))+'<div class="card form"><label for="goal-text">Nouvel objectif</label><input id="goal-text" maxlength="90" placeholder="Objectif du joueur">'+select('goal-player',s.players.map(p=>p.name))+'<button class="action" data-action="goal-add">Ajouter</button></div>';
  if(page==='draft') {const c=champions[champion];html=head('Draft et overlay','Aperçu fictif pendant la sélection des champions.')+'<div class="card form"><label for="champion">Champion sélectionné</label>'+select('champion',Object.keys(champions),champion)+'</div><div class="section-head"><h2>Overlay de sélection</h2></div>'+rows(s.players.map(p=>row(p.name,p.role+' · '+p.rank,tag(p.win+' % victoire'))))+'<div class="section-head"><h2>Proposition pour '+esc(champion)+'</h2></div><div class="card"><h3>Runes</h3><p>'+esc(c.runes)+'</p><h3>Objets</h3><p>'+esc(c.items)+'</p><p class="demo-note">Aperçu uniquement. Aucune modification du jeu.</p></div>';}
  if(page==='rewards') html=head('Récompenses','Attribution des récompenses fictives.')+rows(s.rewards.map((r,i)=>'<div class="row"><div><strong>'+esc(r.text)+'</strong><small>'+esc(r.owner)+'</small></div><div class="form">'+select('reward-'+i,['Disponible',...s.players.map(p=>p.name)],r.owner)+'<button class="action" data-action="reward" data-index="'+i+'">Attribuer</button></div></div>'));
  if(page==='team') html=head('Mon espace','Explorez les deux modes de démonstration.')+'<div class="card"><h3>'+esc(s.name)+'</h3><p>'+(space==='team'?'Équipe fictive de cinq joueurs.':'Espace individuel fictif.')+'</p><div class="form"><button class="action" data-action="space-team">Équipe fictive</button><button class="action" data-action="space-solo">Joueur solo</button></div></div>';
  content.innerHTML=html+'<p class="demo-note">Démo indépendante · Données fictives. Les changements disparaissent au rechargement.</p>';
}
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button[data-page]');if(b)render(b.dataset.page);});
document.querySelector('#space').addEventListener('change',e=>{space=e.target.value;render(page);});
content.addEventListener('change',e=>{if(e.target.id==='champion'){champion=e.target.value;render('draft');}});
content.addEventListener('click',e=>{
  const b=e.target.closest('button[data-action]');if(!b)return;
  const s=current(), i=Number(b.dataset.index), kind=b.dataset.action, val=id=>document.getElementById(id)?.value;
  if(kind==='goal')s.goals[i].done=!s.goals[i].done;
  if(kind==='goal-add'){const text=val('goal-text')?.trim();if(!text)return;s.goals.push({text,name:val('goal-player'),done:false});}
  if(kind==='pool-remove')s.pool.splice(i,1);
  if(kind==='pool-add'){const c=val('pool-choice');if(c&&!s.pool.includes(c))s.pool.push(c);}
  if(kind==='join')s.planning[i].joined=!s.planning[i].joined;
  if(kind==='session'){const text=val('session')?.trim(),time=val('time');if(!text||!time)return;s.planning.push({text,day:val('day'),time,joined:false});}
  if(kind==='reward')s.rewards[i].owner=val('reward-'+i);
  if(kind==='space-team'||kind==='space-solo'){space=kind==='space-team'?'team':'solo';document.querySelector('#space').value=space;}
  render(page);
});
render('overview');
