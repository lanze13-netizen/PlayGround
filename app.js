const heroes = [
  {id:'mago',name:'Aldren',role:'Mago',icon:'arcane',power:'Poder personalizable',desc:'Elige entre frío, rayo o gravedad.',cost:4,attack:3,hp:3,color:'#8060af'},
  {id:'guerrero',name:'Brakka',role:'Guerrero',icon:'warrior',power:'Estilo personalizable',desc:'Elige entre bastión, furia o arrebato.',cost:3,attack:2,hp:5,color:'#a95642'},
  {id:'curandero',name:'Liora',role:'Curandera',icon:'healer',power:'Dádiva personalizable',desc:'Elige entre divina, vitae o exorcismo.',cost:3,attack:2,hp:3,color:'#bfaa63'},
  {id:'brujo',name:'Vex',role:'Brujo',icon:'warlock',power:'Pacto personalizable',desc:'Elige entre sangre, sombra o peste.',cost:4,attack:4,hp:2,color:'#7f5477'},
  {id:'druida',name:'Sylvi',role:'Druida',icon:'druid',power:'Forma personalizable',desc:'Elige entre raíces, manada o ferocidad.',cost:3,attack:3,hp:3,color:'#548459'},
  {id:'lich',name:'Morvath',role:'Lich',icon:'lich',power:'Nigromancia personalizable',desc:'Elige entre cripta, sangre o reliquia.',cost:5,attack:4,hp:4,color:'#6e7c84'},
  {id:'paladin',name:'Ser Kael',role:'Paladín',icon:'paladin',power:'Juramento personalizable',desc:'Elige entre sol, escudo o cruzada.',cost:4,attack:3,hp:4,color:'#b38a45'},
  {id:'cazador',name:'Nyra',role:'Cazadora',icon:'hunter',power:'Táctica personalizable',desc:'Elige entre precisión, redes o bestias.',cost:3,attack:3,hp:2,color:'#698b73'}
];
const neutrals = [
  {id:'esqueleto',name:'Esqueleto',role:'No muerto',icon:'☠️',cost:1,attack:1,hp:1,color:'#77847f',desc:'Ligero y prescindible.'},
  {id:'lobo',name:'Lobo de bruma',role:'Bestia',icon:'🐺',cost:2,attack:2,hp:2,color:'#6c827f',desc:'Acecha entre la niebla.'},
  {id:'gólem',name:'Gólem de musgo',role:'Constructo',icon:'🪨',cost:4,attack:2,hp:6,color:'#747b4b',desc:'Una muralla que camina.'},
  {id:'grifo',name:'Grifo solar',role:'Bestia',icon:'🦅',cost:5,attack:5,hp:3,color:'#ae8652',desc:'Sus garras caen como el alba.'}
];
const spells = [
  {id:'rayo',name:'Rayo ígneo',role:'Hechizo',icon:'🔥',cost:2,type:'spell',spell:'damage',desc:'Inflige 3 de daño al nexo rival.'},
  {id:'sanación',name:'Manos de aurora',role:'Hechizo',icon:'💫',cost:2,type:'spell',spell:'heal',desc:'Restaura 4 de vida a tu nexo.'},
  {id:'escarcha',name:'Prisión de escarcha',role:'Hechizo',icon:'❄️',cost:3,type:'spell',spell:'freeze',desc:'Inflige 2 de daño al enemigo más débil.'},
  {id:'ímpetu',name:'Canto de guerra',role:'Hechizo',icon:'📯',cost:2,type:'spell',spell:'buff',desc:'Un aliado obtiene +2/+2.'}
];
const equipment = [
  {id:'filo-brasa',name:'Filo de brasa',role:'Arma',type:'equipment',slot:'weapon',cost:2,durability:3,acceleration:1,attackBonus:1,effect:'damage',damage:2,desc:'Al equipar: +1 ataque. Usar: inflige 2 al enemigo más débil.'},
  {id:'arco-cazador',name:'Arco de cazador',role:'Arma',type:'equipment',slot:'weapon',cost:3,durability:2,acceleration:1,attackBonus:2,effect:'damage',damage:1,desc:'Al equipar: +2 ataque. Usar: inflige 1 al enemigo más débil.'},
  {id:'coraza-roble',name:'Coraza de roble',role:'Armadura',type:'equipment',slot:'armor',cost:2,durability:3,acceleration:1,hpBonus:2,effect:'heal',healing:2,desc:'Al equipar: +2 vida máxima. Usar: restaura 2 de vida al portador.'},
  {id:'manto-guardia',name:'Manto del guardián',role:'Armadura',type:'equipment',slot:'armor',cost:3,durability:2,acceleration:2,hpBonus:3,effect:'heal',healing:3,desc:'Al equipar: +3 vida máxima. Usar: restaura 3 de vida al portador.'},
  {id:'reliquia-lunar',name:'Ídolo lunar',role:'Reliquia',type:'equipment',slot:'relic',cost:3,durability:3,acceleration:2,attackBonus:2,hpPenalty:1,effect:'damage',damage:3,recoil:1,desc:'Al equipar: +2 ataque, −1 vida máxima. Usar: inflige 3 al enemigo y 1 a tu nexo.'},
  {id:'reliquia-eco',name:'Eco agrietado',role:'Reliquia',type:'equipment',slot:'relic',cost:2,durability:2,acceleration:1,attackBonus:1,hpPenalty:1,effect:'heal',healing:3,recoil:1,desc:'Al equipar: +1 ataque, −1 vida máxima. Usar: restaura 3 al portador y 1 al nexo rival.'}
];
const app=document.querySelector('#app');
let mode=3, selected=[], specializations={}, state=null, toastTimer;

const schools = {
  mago:[
    {id:'frio',name:'Frío',color:'#79c7df',power:'Flor de escarcha',desc:'Inflige 2 al nexo rival y congela al enemigo más débil.'},
    {id:'rayo',name:'Electricidad',color:'#d9b94d',power:'Tormenta del vacío',desc:'Inflige 3 al nexo rival.'},
    {id:'gravedad',name:'Gravedad',color:'#a18ac8',power:'Pozo gravitatorio',desc:'Reduce el ataque enemigo en 1 y daña 1 al nexo.'}
  ],
  guerrero:[
    {id:'bastion',name:'Bastión',color:'#a95642',power:'Última muralla',desc:'Obtiene +3 de vida al entrar.'},
    {id:'furia',name:'Furia',color:'#d46b51',power:'Sed de batalla',desc:'Obtiene +2 de ataque al entrar.'},
    {id:'arrebato',name:'Arrebato',color:'#b79b62',power:'Carga brutal',desc:'Inflige 2 de daño al nexo rival.'}
  ],
  curandero:[
    {id:'divina',name:'Magia divina',color:'#bfaa63',power:'Aurora bendita',desc:'Restaura 4 de vida al nexo.'},
    {id:'vitae',name:'Vida',color:'#86b66d',power:'Fuente vital',desc:'Restaura 2 y fortalece a un aliado aleatorio.'},
    {id:'exorcismo',name:'Exorcismo',color:'#91b4cf',power:'Luz purgadora',desc:'Inflige 2 al enemigo más débil.'}
  ],
  brujo:[
    {id:'sangre',name:'Sangre',color:'#b44d48',power:'Pacto carmesí',desc:'Inflige 3 al nexo rival.'},
    {id:'sombra',name:'Sombra',color:'#7f5477',power:'Abrazo sombrío',desc:'Elimina 1 de vida de los enemigos en campo.'},
    {id:'peste',name:'Peste',color:'#7f9271',power:'Nube pestífera',desc:'El enemigo más débil recibe 3 de daño.'}
  ],
  druida:[
    {id:'raices',name:'Raíces',color:'#548459',power:'Enraizar',desc:'Otorga +3 de vida a un aliado.'},
    {id:'manada',name:'Manada',color:'#7da16c',power:'Canto salvaje',desc:'Invoca un Lobo de bruma 2/2.'},
    {id:'ferocidad',name:'Ferocidad',color:'#b47e50',power:'Furia natural',desc:'Inflige 2 al enemigo más débil.'}
  ],
  lich:[
    {id:'cripta',name:'Cripta',color:'#7e8d91',power:'Legión de huesos',desc:'Invoca dos esqueletos 1/1.'},
    {id:'sangremuerta',name:'Sangre muerta',color:'#9a5d60',power:'Banquete eterno',desc:'Restaura 3 de vida al nexo.'},
    {id:'reliquia',name:'Reliquia',color:'#9a8a63',power:'Artefacto profano',desc:'Otorga +1/+2 a un aliado.'}
  ],
  paladin:[
    {id:'sol',name:'Sol',color:'#b38a45',power:'Juramento solar',desc:'Otorga +2 de vida a un aliado.'},
    {id:'escudo',name:'Escudo',color:'#8da19a',power:'Bastión sagrado',desc:'Otorga +2/+1 a un aliado.'},
    {id:'cruzada',name:'Cruzada',color:'#bd6b45',power:'Marcha gloriosa',desc:'Inflige 2 al nexo rival.'}
  ],
  cazador:[
    {id:'precision',name:'Precisión',color:'#698b73',power:'Flecha certera',desc:'Inflige 3 al enemigo más débil.'},
    {id:'redes',name:'Redes',color:'#8b9a6c',power:'Red inmovilizante',desc:'Reduce el ataque enemigo en 2.'},
    {id:'bestias',name:'Bestias',color:'#7b9b75',power:'Compañero salvaje',desc:'Invoca un Lobo de bruma 2/2.'}
  ]
};
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function portrait(h, size='hero'){
  const seed=h.icon;
  const paths={mago:'M45 18l10 18-5 42H20l-5-42 10-18z',guerrero:'M28 16h14l12 8 7 54H9l7-54z',curandero:'M35 16c18 0 26 18 20 34l8 28H7l8-28c-6-16 2-34 20-34z',brujo:'M35 15l17 11 6 52H12l6-52z',druida:'M35 14l16 15 7 49H12l7-49z',lich:'M35 12l18 12 4 54H13l4-54z',paladin:'M35 14l16 12 8 52H11l8-52z',cazador:'M35 14l17 14 6 50H12l6-50z'};
  const accent=h.color;
  return `<svg class="portrait ${size}" viewBox="0 0 70 90" role="img" aria-label="Retrato de ${h.name}"><defs><linearGradient id="skin-${seed}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d7b38a"/><stop offset="1" stop-color="#8e684f"/></linearGradient></defs><path d="M14 90c2-22 9-31 21-31s19 9 21 31" fill="${accent}"/><path d="${paths[h.id]||paths.mago}" fill="${accent}" opacity=".9"/><circle cx="35" cy="35" r="15" fill="url(#skin-${seed})"/><path d="M20 34c1-15 8-22 18-22 11 0 17 8 15 24-5-7-10-11-17-11-7 0-12 3-16 9z" fill="#1b211e"/><path d="M28 35h3M39 35h3" stroke="#3a2d25" stroke-width="1.5"/><path d="M31 44c3 2 5 2 8 0" fill="none" stroke="#5a3c32"/><path d="M15 90l5-24 15 12 15-12 5 24" fill="none" stroke="#ead49a" stroke-width="2" opacity=".55"/><circle cx="35" cy="62" r="3" fill="#ead49a"/></svg>`;
}

function renderDraft(){
 app.innerHTML=`<header class="topbar"><div class="brand"><div class="brand-mark"><span>◆</span></div><span>Crónicas del Umbral</span></div><div class="top-actions"><button class="icon-btn" title="Cómo jugar" data-action="rules">?</button></div></header>
 <main class="screen"><div class="intro"><div class="eyebrow">Duelo de campeones · juego táctico de cartas</div><h1>Forja tu compañía</h1><p>Elige a tus campeones, especializa sus talentos y enfréntate a la compañía rival en un duelo por turnos.</p><div class="divider"></div></div>
 <div class="mode-row"><span class="mode-label">Tamaño del equipo</span><button class="mode-btn ${mode===3?'active':''}" data-mode="3"><strong>3</strong> integrantes</button><button class="mode-btn ${mode===4?'active':''}" data-mode="4"><strong>4</strong> integrantes</button></div>
 <div class="team-meter">Compañía elegida: <b>${selected.length} / ${mode}</b> <span>— Elige ${mode} héroes distintos</span></div>
 <section class="hero-grid">${heroes.map((h,i)=>{const chosen=specializations[h.id]||schools[h.id][0].id;const school=schools[h.id].find(s=>s.id===chosen)||schools[h.id][0];const isSelected=selected.includes(h.id);return `<article class="hero-card ${isSelected?'selected':''}" data-hero="${h.id}" style="--glow:${h.color}"><button class="hero-select" data-hero="${h.id}" aria-label="Seleccionar a ${h.name}"><span class="selected-check">✓</span><div class="hero-art"><span class="hero-rank">${String(i+1).padStart(2,'0')} · CAMPEÓN</span>${portrait(h)}</div><div class="hero-info"><h3>${h.name}</h3><div class="hero-sub">${h.role} · ${h.cost} maná · ${h.attack}/${h.hp}</div><p class="hero-desc">${school.desc}</p></div></button><div class="school-picker">${schools[h.id].map(s=>`<button class="school-chip ${chosen===s.id?'active':''}" data-school="${h.id}:${s.id}" title="${s.desc}" style="--school:${s.color}">${s.name}</button>`).join('')}</div></article>`}).join('')}</section>
 <div class="draft-bottom"><button class="primary-btn" data-action="start" ${selected.length!==mode?'disabled':''}>Entrar en la arena <span>→</span></button><span class="draft-note">${selected.length===mode?'Tu destino espera.':'Selecciona '+(mode-selected.length)+' héroe'+(mode-selected.length===1?'':'s')+' más'}</span></div>
 <div class="rules"><span><i>◆</i> Gasta maná para jugar cartas</span><span><i>⚔</i> Ataca con tu ficha de iniciativa</span><span><i>✦</i> Reduce el nexo rival a 0</span></div></main>`;
}
function makeCard(h){
  const school=specializations[h.id]?schools[h.id].find(s=>s.id===specializations[h.id]):null;
  if(school)return {...h,uid:Math.random().toString(36).slice(2,9),specialization:school.id,power:school.power,desc:school.desc,icon:h.icon};
  return {...h,uid:Math.random().toString(36).slice(2,9)};
}
function startGame(){
 const playerHeroes=selected.map(id=>{const h=heroes.find(x=>x.id===id);return {...h,specialization:specializations[id]||schools[id][0].id}});
 let rivalHeroes=shuffle(heroes.filter(h=>!selected.includes(h.id))).slice(0,mode).map(h=>({...h,specialization:schools[h.id][Math.floor(Math.random()*schools[h.id].length)].id}));
 const buildDeck=team=>shuffle([...team.map(makeCard),...team.map(makeCard),...shuffle(neutrals).slice(0,3).map(makeCard),...spells.map(makeCard),...shuffle(spells).slice(0,2).map(makeCard),...equipment.map(makeCard)]);
 state={round:0,phase:'player',player:{name:'Tu compañía',hp:24,maxHp:24,mana:0,maxMana:0,deck:buildDeck(playerHeroes),hand:[],board:[],team:playerHeroes},enemy:{name:'La guardia carmesí',hp:24,maxHp:24,mana:0,maxMana:0,deck:buildDeck(rivalHeroes),hand:[],board:[],team:rivalHeroes},attackToken:true,selectedUnit:null,pendingEquipment:null,log:[],gameOver:false,showLog:false};
 startRound();renderBattle();
}
function say(text){state.log.unshift(text);state.log=state.log.slice(0,12)}
function draw(player,count=1){for(let i=0;i<count;i++){if(player.deck.length){if(player.hand.length<8)player.hand.push(player.deck.pop());else say(`${player.name}: la mano está llena.`)}else if(player===state.player){player.hp=Math.max(0,player.hp-1);say('Sin cartas en el mazo: pierdes 1 de vida.')}}}
function startRound(){state.round++;state.phase='player';state.player.maxMana=Math.min(10,state.round);state.player.mana=state.player.maxMana;state.enemy.maxMana=Math.min(10,state.round);state.enemy.mana=state.enemy.maxMana;state.attackToken=state.round%2===1;state.selectedUnit=null;state.pendingEquipment=null;[state.player,state.enemy].forEach(p=>p.board.forEach(u=>{u.attacked=false;u.time=u.timeMax;Object.values(u.equipment||{}).forEach(item=>item.usesThisRound=0)}));draw(state.player);draw(state.enemy);say(`Ronda ${state.round}. El tiempo de tus campeones se restaura. ${state.attackToken?'Tienes':'La guardia tiene'} la iniciativa.`)}
function unitFrom(card){const timeMax=card.timeMax||2;return {...card,curHp:card.hp,timeMax,time:timeMax,equipment:{},attacked:false,summonedRound:state.round,uid:card.uid||Math.random().toString(36).slice(2,9)}}
 function equipItem(card,unit,owner=state.player){if(card.cost>owner.mana){toast('No tienes suficiente maná.');return false}if(!unit||unit.equipment?.[card.slot]){toast('Ese campeón ya tiene ocupado ese espacio.');return false}owner.mana-=card.cost;const cardIndex=owner.hand.findIndex(c=>c.uid===card.uid);if(cardIndex>=0)owner.hand.splice(cardIndex,1);const item={...card,durabilityLeft:card.durability,usesThisRound:0};unit.equipment[card.slot]=item;unit.attack+=card.attackBonus||0;const hpChange=(card.hpBonus||0)-(card.hpPenalty||0);unit.hp=Math.max(1,unit.hp+hpChange);unit.curHp=Math.max(1,unit.curHp+hpChange);say(`${unit.name} se equipa ${card.name} (${item.durabilityLeft} de durabilidad).${hpChange<0?' Pierde '+Math.abs(hpChange)+' de vida máxima.':''}`);state.pendingEquipment=null;return true}
 function useEquipment(unit,slot,accelerate=false,owner=state.player){if(owner.phase===undefined){}if(owner!==state.player&&owner!==state.enemy)return false;const item=unit.equipment?.[slot];if(!item||item.durabilityLeft<=0)return false;const freeUse=item.usesThisRound===0;if(!freeUse&&!accelerate){if(owner===state.player)toast('Ya usaste este objeto esta ronda; activa aceleración para repetir.');return false}if(!freeUse&&unit.time<item.acceleration){if(owner===state.player)toast(`Necesitas ${item.acceleration} de tiempo para acelerar.`);return false}if(!freeUse)unit.time-=item.acceleration;item.usesThisRound++;item.durabilityLeft--;const enemy=owner===state.player?state.enemy:state.player;if(item.effect==='damage'){const target=weakest(enemy.board);if(target){target.curHp-=item.damage;cleanBoard(enemy)}else enemy.hp-=item.damage}if(item.effect==='heal')unit.curHp=Math.min(unit.hp,unit.curHp+item.healing);if(item.recoil)enemy.hp-=item.recoil;say(`${unit.name} activa ${item.name}${freeUse?'':' con aceleración'}; durabilidad ${item.durabilityLeft}/${item.durability}.`);if(item.durabilityLeft<=0){say(`${item.name} se rompe y pierde sus bonificaciones permanentes.`);unit.attack=Math.max(0,unit.attack-(item.attackBonus||0));const hpChange=(item.hpBonus||0)-(item.hpPenalty||0);unit.hp=Math.max(1,unit.hp-hpChange);unit.curHp=Math.min(unit.curHp,unit.hp);if(item.hpPenalty)unit.curHp=Math.min(unit.curHp,unit.hp);delete unit.equipment[slot]}checkEnd();if(owner===state.player&&!state.gameOver)renderBattle();return true}
function playCard(uid,owner=state.player){if(state.phase!=='player'&&owner===state.player)return;const idx=owner.hand.findIndex(c=>c.uid===uid);if(idx<0)return;const card=owner.hand[idx];if(card.cost>owner.mana){toast('No tienes suficiente maná.');return}if(card.type==='equipment'){if(owner.board.length===0){toast('Necesitas un campeón en el campo para equiparlo.');return}if(owner===state.player){state.pendingEquipment=uid;renderBattle()}return}if(!card.type&&owner.board.length>=5){toast('Tu campo está lleno.');return}owner.mana-=card.cost;owner.hand.splice(idx,1);
 if(card.type==='spell'){if(card.spell==='damage'){state.enemy.hp-=3;say('Rayo ígneo inflige 3 al nexo rival.')}if(card.spell==='heal'){owner.hp=Math.min(owner.maxHp,owner.hp+4);say('Manos de aurora restaura 4 de vida.')}if(card.spell==='freeze'){const target=weakest(state.enemy.board);if(target){target.curHp-=2;say(`Prisión de escarcha hiere a ${target.name}.`);cleanBoard(state.enemy)}else{state.enemy.hp-=2;say('Escarcha golpea el nexo rival por 2.')}}if(card.spell==='buff'){const target=owner.board.sort((a,b)=>a.curHp-b.curHp)[0];if(target){target.attack+=2;target.hp+=2;target.curHp+=2;say(`${target.name} recibe +2/+2.`)}else{toast('Necesitas un aliado en el campo.');owner.mana+=card.cost;owner.hand.push(card);return}}}
 else {const u=unitFrom(card);owner.board.push(u);say(`${owner===state.player?'Invocas':'La guardia invoca'} a ${u.name}.`);trigger(u,owner)}checkEnd();renderBattle()}
function weakest(board){return board.slice().sort((a,b)=>a.curHp-b.curHp||a.attack-b.attack)[0]}
function summon(owner, name='Lobo de bruma', attack=2, hp=2){
  if(owner.board.length>=5)return;
  owner.board.push({id:'wolf-'+Math.random(),name,role:'Bestia',icon:'druid',attack,hp,curHp:hp,timeMax:2,time:2,equipment:{},color:'#718874',uid:Math.random().toString(36).slice(2),summonedRound:state.round,attacked:false});
}
function trigger(u,owner){
  const enemy=owner===state.player?state.enemy:state.player;
  const spec=u.specialization;
  if(u.id==='mago'){
    if(spec==='frio'){enemy.hp-=2;const t=weakest(enemy.board);if(t)t.attack=Math.max(0,t.attack-1);say('Aldren usa Flor de escarcha: 2 de daño al nexo y frío a los rivales.')}
    else if(spec==='rayo'){enemy.hp-=3;say('Aldren invoca la Tormenta del vacío: 3 de daño.')}
    else {enemy.hp-=1;enemy.board.forEach(t=>t.attack=Math.max(0,t.attack-1));say('Aldren abre un Pozo gravitatorio: reduce el ataque enemigo.')}
  }
  if(u.id==='guerrero'){
    if(spec==='bastion'){u.hp+=3;u.curHp+=3;say('Brakka iza la Última muralla: +3 de vida.')}
    if(spec==='furia'){u.attack+=2;say('Brakka entra en Sed de batalla: +2 de ataque.')}
    if(spec==='arrebato'){enemy.hp-=2;say('Brakka ejecuta una Carga brutal: 2 de daño al nexo.')}
  }
  if(u.id==='curandero'){
    if(spec==='divina'||!spec){owner.hp=Math.min(owner.maxHp,owner.hp+4);say('Liora derrama una Aurora bendita: +4 de vida.')}
    if(spec==='vitae'){owner.hp=Math.min(owner.maxHp,owner.hp+2);const ally=owner.board.find(x=>x.uid!==u.uid);if(ally){ally.curHp++;ally.hp++;say('La Fuente vital fortalece a un aliado.')}}
    if(spec==='exorcismo'){const t=weakest(enemy.board);if(t)t.curHp-=2;else enemy.hp-=2;cleanBoard(enemy);say('Liora purga al enemigo más débil.')}
  }
  if(u.id==='brujo'){
    if(spec==='sangre'||!spec){enemy.hp-=3;say('Vex sella un Pacto carmesí: 3 de daño.')}
    if(spec==='sombra'){enemy.board.forEach(t=>t.curHp-=1);cleanBoard(enemy);say('Vex libera el Abrazo sombrío.')}
    if(spec==='peste'){const t=weakest(enemy.board);if(t)t.curHp-=3;else enemy.hp-=3;cleanBoard(enemy);say('Vex desata la Nube pestífera.')}
  }
  if(u.id==='druida'){
    if(spec==='raices'||!spec){const ally=owner.board.find(x=>x.uid!==u.uid);if(ally){ally.hp+=3;ally.curHp+=3;say('Sylvi enraíza a un aliado: +3 de vida.')}}
    if(spec==='manada'||spec==='ferocidad'){if(spec==='manada'){summon(owner);say('Sylvi convoca un Lobo de bruma.')}else{const t=weakest(enemy.board);if(t)t.curHp-=2;else enemy.hp-=2;cleanBoard(enemy);say('Sylvi desata su Furia natural.')}}
  }
  if(u.id==='lich'){
    if(spec==='cripta'||!spec){summon(owner,'Esqueleto',1,1);summon(owner,'Esqueleto',1,1);say('Morvath alza dos esqueletos de la cripta.')}
    if(spec==='sangremuerta'){owner.hp=Math.min(owner.maxHp,owner.hp+3);say('Morvath bebe sangre muerta: +3 de vida.')}
    if(spec==='reliquia'){const ally=owner.board.find(x=>x.uid!==u.uid);if(ally){ally.attack++;ally.hp+=2;ally.curHp+=2;say('Una reliquia fortalece a un aliado: +1/+2.')}}
  }
  if(u.id==='paladin'){
    const ally=owner.board.find(x=>x.uid!==u.uid);
    if(spec==='sol'||!spec){if(ally){ally.hp+=2;ally.curHp+=2;say('Ser Kael concede +2 de vida.')}else owner.hp=Math.min(owner.maxHp,owner.hp+2)}
    if(spec==='escudo'){if(ally){ally.attack++;ally.hp+=2;ally.curHp+=2;say('El Escudo sagrado concede +2/+1.')}}
    if(spec==='cruzada'){enemy.hp-=2;say('Ser Kael inicia la Cruzada: 2 de daño al nexo.')}
  }
  if(u.id==='cazador'){
    if(spec==='precision'||!spec){const t=weakest(enemy.board);if(t)t.curHp-=3;else enemy.hp-=3;cleanBoard(enemy);say('Nyra dispara una Flecha certera.')}
    if(spec==='redes'){enemy.board.forEach(t=>t.attack=Math.max(0,t.attack-2));say('Nyra inmoviliza a sus rivales con redes.')}
    if(spec==='bestias'){summon(owner);say('Nyra llama a su compañero salvaje.')}
  }
}
function cleanBoard(player){const gone=player.board.filter(u=>u.curHp<=0);gone.forEach(u=>say(`${u.name} cae en combate.`));player.board=player.board.filter(u=>u.curHp>0);if(state.selectedUnit&&!state.player.board.some(u=>u.uid===state.selectedUnit))state.selectedUnit=null}
function attackTarget(targetUid){if(!state.selectedUnit||!state.attackToken||state.phase!=='player')return;const attacker=state.player.board.find(u=>u.uid===state.selectedUnit);if(!attacker||attacker.attacked||attacker.summonedRound===state.round){toast('Ese aliado aún no puede atacar.');return}const target=state.enemy.board.find(u=>u.uid===targetUid);if(!target)return;attacker.attacked=true;attacker.curHp-=target.attack;target.curHp-=attacker.attack;say(`${attacker.name} y ${target.name} se enfrentan.`);cleanBoard(state.player);cleanBoard(state.enemy);state.selectedUnit=null;checkEnd();renderBattle()}
function attackFace(){if(!state.selectedUnit||!state.attackToken)return;const attacker=state.player.board.find(u=>u.uid===state.selectedUnit);if(!attacker||attacker.attacked||attacker.summonedRound===state.round)return;if(state.enemy.board.length){toast('Primero despeja el campo rival.');return}attacker.attacked=true;state.enemy.hp-=attacker.attack;say(`${attacker.name} golpea el nexo rival por ${attacker.attack}.`);state.selectedUnit=null;checkEnd();renderBattle()}
function canAttack(u){return state.phase==='player'&&state.attackToken&&!u.attacked&&u.summonedRound!==state.round}
function endTurn(){if(state.phase!=='player'||state.gameOver)return;state.selectedUnit=null;state.phase='enemy';say('Cedes el turno a la guardia carmesí.');renderBattle();setTimeout(enemyTurn,500)}
function enemyTurn(){if(!state||state.gameOver)return;const e=state.enemy;let safety=0;while(safety++<12){const playable=e.hand.filter(c=>c.cost<=e.mana&&(c.type==='equipment'?e.board.some(u=>!u.equipment?.[c.slot]):c.type==='spell'||e.board.length<5)).sort((a,b)=>b.cost-a.cost);if(!playable.length)break;const card=playable[0];if(card.type==='equipment'){const target=e.board.find(u=>!u.equipment?.[card.slot]);if(!target)break;equipItem(card,target,e);continue}e.mana-=card.cost;e.hand.splice(e.hand.indexOf(card),1);if(card.type==='spell'){if(card.spell==='damage'){state.player.hp-=3;say('La guardia lanza Rayo ígneo: 3 de daño.')}else if(card.spell==='heal')e.hp=Math.min(e.maxHp,e.hp+4);else if(card.spell==='freeze'){const t=weakest(state.player.board);if(t){t.curHp-=2;cleanBoard(state.player)}else state.player.hp-=2}else if(card.spell==='buff'){const t=weakest(e.board);if(t){t.attack+=2;t.hp+=2;t.curHp+=2}}}else{const u=unitFrom(card);e.board.push(u);say(`La guardia invoca a ${u.name}.`);trigger(u,e)}if(state.gameOver)return}
 if(state.attackToken){const attackers=e.board.filter(u=>!u.attacked&&u.summonedRound!==state.round).sort((a,b)=>b.attack-a.attack);for(const atk of attackers){let blocker=state.player.board.filter(u=>u.curHp>0).sort((a,b)=>a.curHp-b.curHp)[0];atk.attacked=true;if(blocker){blocker.curHp-=atk.attack;atk.curHp-=blocker.attack;say(`Tu ${blocker.name} bloquea a ${atk.name}.`);cleanBoard(state.player);cleanBoard(e)}else{state.player.hp-=atk.attack;say(`${atk.name} ataca tu nexo por ${atk.attack}.`)}if(state.player.hp<=0)break}}
 if(checkEnd())return;state.phase='player';startRound();renderBattle()}
function checkEnd(){if(state.player.hp<=0){state.player.hp=0;state.gameOver='loss'}if(state.enemy.hp<=0){state.enemy.hp=0;state.gameOver='win'}if(state.gameOver){renderBattle();return true}return false}
function manaHTML(p){return `<div class="mana-text">${p.mana} / ${p.maxMana} maná<div class="mana-dots">${Array.from({length:p.maxMana},(_,i)=>`<i class="mana-dot ${i<p.mana?'filled':''}"></i>`).join('')}</div></div>`}
function boardHTML(p,isEnemy){const board=p.board;return `<div class="board ${isEnemy?'enemy-board':''}">${board.length?board.map(u=>`<div class="unit art ${u.curHp<=0?'exhausted':''} ${!isEnemy&&state.selectedUnit===u.uid?'selected':''} ${!isEnemy&&canAttack(u)?'can-attack':''} ${isEnemy&&state.selectedUnit?'target':''}" data-unit="${u.uid}" style="--unit-glow:${u.color||'#65715b'}"><span class="unit-portrait">${portrait(u,'unit')}</span><span class="unit-name">${u.name}</span><span class="unit-role">${u.role||'Campeón'}</span>${!isEnemy?`<span class="unit-time" title="Tiempo para acelerar"><i class="time-icon"></i>${u.time}/${u.timeMax}</span>${Object.values(u.equipment||{}).map(item=>`<span class="equipped-item" title="${item.name}: ${item.durabilityLeft}/${item.durability}">${item.slot==='weapon'?'Arma':item.slot==='armor'?'Armadura':'Reliquia'} ${item.durabilityLeft}</span><span class="item-actions"><button data-use="${u.uid}:${item.slot}:free" title="Activar gratis esta ronda">Usar</button><button data-use="${u.uid}:${item.slot}:fast" title="Acelerar por ${item.acceleration} tiempo">+<i class="time-icon inline"></i>${item.acceleration}</button></span>`).join('')}`:''}<div class="stats"><span class="stat attack">${u.attack}</span><span class="stat">${u.curHp}</span></div></div>`).join(''):`<div class="empty-board">— Campo despejado —</div>`}</div>`}
function teamRail(team,left=false){return `<div class="team-rail ${left?'left':''}">${team.map(h=>`<span class="team-icon" title="${h.name}">${portrait(h,'rail')}</span>`).join('')}</div>`}
function battleCard(c){const spell=c.type==='spell';const equipment=c.type==='equipment';const can=c.cost<=state.player.mana&&(spell||equipment||state.player.board.length<5);return `<button class="hand-card ${spell?'spell':equipment?'equipment-card':'unit-card'} ${state.pendingEquipment===c.uid?'pending':''} ${can?'':'unplayable'}" data-card="${c.uid}" title="${c.desc}"><span class="cost-gem">${c.cost}</span><span class="card-art">${spell?`<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M30 5l18 20-7 35H19L12 25z" fill="#89b3c2"/><circle cx="30" cy="31" r="9" fill="#d9c18b"/><path d="M30 16v30M15 31h30" stroke="#edf1e1" stroke-width="3"/></svg>`:equipment?`<span class="equipment-rune">${c.slot==='weapon'?'⚔':c.slot==='armor'?'◆':'✦'}</span>`:portrait(c,'card')}</span><span class="card-name">${c.name}</span><span class="card-type">${c.role}</span><span class="card-text">${c.desc}</span>${equipment?`<span class="equipment-durability">Durabilidad ${c.durability}</span>`:!spell?`<span class="card-stats"><i class="stat attack">${c.attack}</i><i class="stat">${c.hp}</i></span>`:''}</button>`}
function renderBattle(){if(!state)return;const p=state.player,e=state.enemy;const attackMode=state.attackToken&&state.phase==='player';app.innerHTML=`<div class="battle-shell"><header class="battle-top"><button class="back-btn" data-action="quit">← <span>Abandonar duelo</span></button><div class="match-title"><h2>Crónicas del Umbral</h2><div>La quebrada de los ecos</div></div><div class="round-chip">Ronda ${state.round}</div></header>
 <main class="arena">${teamRail(e.team)}${teamRail(p.team,true)}
 <section class="player-zone enemy-zone"><div class="player-bar enemy"><div class="avatar enemy-avatar">${e.team[0]?portrait(e.team[0],'avatar'):portrait(heroes[6],'avatar')}</div><div><div class="player-name">${e.name}</div><div class="player-title">Compañía rival · ${e.board.length} en campo</div></div><div class="health-wrap"><div class="mana-text">${e.mana} / ${e.maxMana} maná<div class="mana-dots">${Array.from({length:e.maxMana},(_,i)=>`<i class="mana-dot ${i<e.mana?'filled':''}"></i>`).join('')}</div></div><div class="health-orb">${e.hp}</div></div></div>${boardHTML(e,true)}</section>
 <div class="combat-strip"><span class="phase-label">${attackMode?'Tu iniciativa':'Ronda de preparación'}</span><span class="turn-message">${state.phase==='player'?(attackMode?'Elige a un campeón y ataca':'Juega cartas o termina tu turno'):'La guardia carmesí actúa…'}</span><button class="face-btn ${state.selectedUnit&&e.board.length===0?'hint':''} ${state.phase!=='player'||!state.selectedUnit||e.board.length?'hidden':''}" data-action="face">Atacar nexo</button></div>
 <div class="turn-controls">${state.phase==='player'?`<button class="end-btn" data-action="end">${attackMode?'Terminar ronda':'Pasar turno'} →</button><small>${attackMode?'Tienes la iniciativa':'Sin iniciativa'}</small>`:'<button class="end-btn" disabled>Turno rival…</button>'}</div>
 <section class="player-zone ally-zone"><div class="player-bar ally"><div class="avatar ally-avatar">${p.team[0]?portrait(p.team[0],'avatar'):portrait(heroes[0],'avatar')}</div><div><div class="player-name">Tu compañía</div><div class="player-title">${p.board.length} campeón${p.board.length===1?'':'es'} en campo</div></div><div class="health-wrap">${manaHTML(p)}<div class="health-orb">${p.hp}</div></div></div>${boardHTML(p,false)}</section></main>
 <section class="hand-area"><div class="hand-title">Tu mano <b>${p.hand.length} / 8</b> · Mazо ${p.deck.length}</div>${p.hand.length?p.hand.map(battleCard).join(''):'<div class="empty-board">Tu mano está vacía</div>'}</section>
 ${state.showLog?`<aside class="log-panel"><h4>Crónica del duelo</h4>${state.log.map(line=>`<div class="log-line">${line}</div>`).join('')}</aside>`:''}<button class="log-btn" data-action="log" title="Registro de batalla">☰</button></div>${state.gameOver?endModal():''}`;
}
function endModal(){const win=state.gameOver==='win';return `<div class="overlay"><div class="modal"><div class="modal-icon"><svg viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="18" fill="${win?'#c0a05d':'#6e7c84'}"/><path d="M25 12l4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1z" fill="#1f2823"/></svg></div><div class="eyebrow">${win?'Victoria':'Derrota'}</div><h2>${win?'La quebrada es tuya':'La compañía ha caído'}</h2><p>${win?'Tu estrategia prevaleció. Los ecos repetirán el nombre de tus campeones.':'El Umbral ha reclamado la compañía. Reúne otro equipo y vuelve a intentarlo.'}</p><div class="modal-stats"><span>Rondas<b>${state.round}</b></span><span>Nexo rival<b>${state.enemy.hp}</b></span><span>Tu nexo<b>${state.player.hp}</b></span></div><button class="primary-btn" data-action="draft">Volver a elegir compañía</button></div></div>`}
function toast(msg){const old=document.querySelector('.toast');if(old)old.remove();const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.remove(),2100)}
function rulesModal(){const el=document.createElement('div');el.className='overlay';el.innerHTML=`<div class="modal"><div class="eyebrow">Guía de la compañía</div><h2>Cómo jugar</h2><p>Al inicio de cada ronda, obtienes maná igual al número de ronda (hasta 10) y robas una carta. Juega campeones y hechizos desde tu mano pagando su coste.</p><p>La ficha de iniciativa alterna entre compañías. Cuando la tienes, selecciona un campeón que ya estaba en el campo y elige un objetivo enemigo. Si el campo rival está vacío, podrás atacar su nexo. Los campeones recién invocados esperan a la siguiente ronda para atacar.</p><p>Los campeones se hacen daño mutuamente al combatir. El primer nexo que llegue a 0 pierde el duelo.</p><button class="primary-btn" data-action="close-modal">Entendido</button></div>`;document.body.appendChild(el)}
app.addEventListener('click',e=>{const modeBtn=e.target.closest('[data-mode]');if(modeBtn){mode=Number(modeBtn.dataset.mode);selected=[];renderDraft();return}const schoolBtn=e.target.closest('[data-school]');if(schoolBtn){const [id,sid]=schoolBtn.dataset.school.split(':');specializations[id]=sid;renderDraft();return}const hero=e.target.closest('[data-hero]');if(hero){const id=hero.dataset.hero;if(selected.includes(id))selected=selected.filter(x=>x!==id);else if(selected.length<mode){selected.push(id);if(!specializations[id])specializations[id]=schools[id][0].id}renderDraft();return}const card=e.target.closest('[data-card]');if(card){const c=state.player.hand.find(x=>x.uid===card.dataset.card);if(c&&c.cost<=state.player.mana){playCard(card.dataset.card)}else toast('No tienes suficiente maná.');return}const use=e.target.closest('[data-use]');if(use){const [uid,slot,mode]=use.dataset.use.split(':');const u=state.player.board.find(x=>x.uid===uid);if(u)useEquipment(u,slot,mode==='fast');return}const unit=e.target.closest('[data-unit]');if(unit){if(state.phase!=='player')return;const isEnemy=state.enemy.board.some(u=>u.uid===unit.dataset.unit);if(isEnemy){attackTarget(unit.dataset.unit);return}const u=state.player.board.find(x=>x.uid===unit.dataset.unit);if(u&&state.pendingEquipment){const card=state.player.hand.find(c=>c.uid===state.pendingEquipment);if(card){equipItem(card,u,state.player);renderBattle()}return}if(u&&canAttack(u)){state.selectedUnit=state.selectedUnit===u.uid?null:u.uid;renderBattle()}else if(u)toast(u.summonedRound===state.round?'Un campeón recién invocado no puede atacar todavía.':'Este campeón ya atacó en esta ronda.');return}const action=e.target.closest('[data-action]')?.dataset.action;if(action==='start'){if(selected.length===mode)startGame()}else if(action==='end'){endTurn()}else if(action==='face'){attackFace()}else if(action==='quit'||action==='draft'){if(action==='quit'&&!confirm('¿Abandonar el duelo y volver a elegir equipo?'))return;state=null;selected=[];renderDraft()}else if(action==='log'){state.showLog=!state.showLog;renderBattle()}else if(action==='rules'){rulesModal()}else if(action==='close-modal'){e.target.closest('.overlay')?.remove()}});
renderDraft();
