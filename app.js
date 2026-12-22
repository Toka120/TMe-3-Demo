const players = [
  {name:'Aster', role:'Top', rank:'Diamant II', win:58},
  {name:'Nova', role:'Jungle', rank:'Maître', win:61},
  {name:'Pixel', role:'Mid', rank:'Diamant I', win:56},
  {name:'Echo', role:'Bot', rank:'Émeraude I', win:54},
  {name:'Lynx', role:'Support', rank:'Diamant III', win:57}
];
const goals = [
  {name:'Aster', text:'Améliorer la gestion des vagues', done:false},
  {name:'Nova', text:'Préparer les objectifs en équipe', done:true},
  {name:'Pixel', text:'Travailler les déplacements en début de partie', done:false}
];
const rewards = [
  {text:'Séance de coaching individuelle', owner:'Nova'},
  {text:'Analyse de partie supplémentaire', owner:'Disponible'}
];
const titles={overview:'Vue d’ensemble',roster:'Joueurs',coaching:'Coaching',rewards:'Récompenses'};
const content=document.querySelector('#content');
function playerRows(){return players.map(p=>`<div class="row"><div class="person"><div class="avatar">${p.name[0]}</div><div><strong>${p.name}</strong><small>${p.role} · ${p.rank}</small></div></div><span class="tag">${p.win} % victoire</span></div>`).join('');}
function render(page){
  document.querySelector('#crumb').textContent=titles[page];
  document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);b.setAttribute('aria-current',b.dataset.page===page?'page':'false');});
  if(page==='overview') content.innerHTML=`<div class="hero"><div class="hero-copy"><div class="eyebrow">Espace équipe · Démonstration</div><h1>Les Renards</h1><p>Retrouvez les joueurs, les résultats et les objectifs de votre équipe.</p></div><svg aria-hidden="true"><use href="#fox"/></svg></div><div class="metrics"><div class="card metric"><small>Joueurs</small><strong>5</strong><small>Effectif fictif</small></div><div class="card metric"><small>Taux de victoire moyen</small><strong>57 %</strong><small>Exemple de statistiques</small></div><div class="card metric"><small>Objectifs en cours</small><strong>${goals.filter(g=>!g.done).length}</strong><small>Suivi de coaching</small></div></div><div class="section-head"><h2>Effectif</h2><p>Les joueurs de l’équipe fictive</p></div><div class="rows">${playerRows()}</div>`;
  if(page==='roster') content.innerHTML=`<div class="page-head"><div class="eyebrow">Équipe fictive</div><h1>Joueurs</h1><p>Les cinq postes de l’effectif.</p></div><div class="rows">${playerRows()}</div>`;
  if(page==='coaching') content.innerHTML=`<div class="page-head"><div class="eyebrow">Suivi fictif</div><h1>Coaching</h1><p>Objectifs individuels et progression.</p></div><div class="rows">${goals.map((g,i)=>`<div class="row"><div><strong>${g.text}</strong><small>${g.name} · ${g.done?'Terminé':'En cours'}</small></div><button class="action" data-goal="${i}">${g.done?'Rouvrir':'Terminer'}</button></div>`).join('')}</div>`;
  if(page==='rewards') content.innerHTML=`<div class="page-head"><div class="eyebrow">Équipe fictive</div><h1>Récompenses</h1><p>Exemples de récompenses de l’équipe.</p></div><div class="rows">${rewards.map(r=>`<div class="row"><strong>${r.text}</strong><span class="tag">${r.owner}</span></div>`).join('')}</div>`;
  content.insertAdjacentHTML('beforeend','<p class="demo-note">Démo indépendante · Tous les noms et chiffres sont fictifs. Les changements de cette page sont temporaires.</p>');
}
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button[data-page]');if(b)render(b.dataset.page);});
content.addEventListener('click',e=>{const b=e.target.closest('button[data-goal]');if(b){const goal=goals[Number(b.dataset.goal)];if(goal){goal.done=!goal.done;render('coaching');}}});
render('overview');
