import { calcularMagia, discounts } from './magic-cost.js';
import { state } from './state.js';
import { salvarLocal } from './storage.js';

const labels=['','Leve','Moderado','Forte','Severo','Absoluto'];
function summary(m){
  const c=calcularMagia({...m,mode:'known'},state.arc);
  return [c.mana+' mana',c.full?'Todos os PA':c.pa+' PA',
    m.damage?'Dano '+c.damage:'',m.heal?'Cura':'',m.utility?'Utilidade':'',
    m.control?'Controle '+labels[m.control]:'',
    m.duration?m.duration+' turno(s) / '+5*m.duration+' min':'',
    m.area?m.area+' zona(s)':'',m.range?'Alcance +'+m.range:'',
    m.targets?'Alvos +'+m.targets:'',m.channel?'Canalizar':'',
    c.turns>1?c.turns+' turnos de conjuração':''].filter(Boolean);
}

export function initGrimoire({official,elements,list,limit,used,commit,edit}){
  const host=document.createElement('div');
  document.body.append(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
    *{box-sizing:border-box}
    dialog{--ink:#302b59;--gold:#ffdc93;width:min(1120px,96vw);max-width:96vw;max-height:90dvh;border:0;border-radius:18px;padding:0;background:var(--cor-fundo);color:var(--cor-texto);font:15px/1.5 system-ui;overflow:auto}
    dialog::backdrop{background:#101427bb}
    header{padding:18px 22px;background:var(--ink);color:white;position:sticky;top:0;z-index:1}
    header div,footer,.meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    header div,.meta{justify-content:space-between}
    h2,h3,p{margin:0}h2,h3{font-family:Georgia,serif;font-weight:600}
    h2{font-size:26px}h3{font-size:23px;line-height:1.2}
    small{font-size:13px}output{color:var(--gold);display:block}
    main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(310px,100%),1fr));gap:15px;padding:18px}
    article{background:var(--cor-ficha);border:1px solid var(--cor-borda);border-top:4px solid var(--accent);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px;overflow-wrap:anywhere}
    .meta{font-size:12px;letter-spacing:.04em;text-transform:uppercase;font-weight:600}
    .stats{display:flex;gap:5px;flex-wrap:wrap}
    .stats span{padding:3px 8px;border-radius:6px;background:var(--mana-soft);color:var(--mana-text);font-weight:bold;font-size:13px}
    p{white-space:pre-line}footer{margin-top:auto;padding-top:10px;border-top:1px solid var(--cor-borda);gap:5px}
    button{cursor:pointer;border:1px solid var(--cor-borda);border-radius:7px;padding:8px;font:600 13px system-ui;background:var(--cor-ficha);color:var(--cor-texto)}
    button:hover{outline:2px solid #70989b}footer button:first-child{background:#216055;color:white;border-color:transparent}
    button[aria-pressed=true]{color:#4b3415;background:var(--gold);border-color:#cca245}
    @media(max-width:500px){main{padding:9px}article{padding:12px}header{padding:12px}}
  </style>
  <dialog aria-label="Grimório"><header><div><h2>Grimório</h2><button>Fechar</button></div>
  <small></small><output role="status"></output></header><main></main></dialog>`;
  const dialog=root.querySelector('dialog'),grid=root.querySelector('main');
  const notify=t=>root.querySelector('output').textContent=t;
  root.querySelector('button').onclick=()=>dialog.close();
  const pinned=x=>state.arc.pins?.includes(x.id)??false;
  const records=()=>[...official.map(t=>list().find(x=>x.id===t.id)||t),
    ...list().filter(x=>!official.some(t=>t.id===x.id))];
  function syncText(){
    const a=state.arc,field=document.getElementById('magias');
    const lines=list().filter(x=>x.memory).map(({data:m})=>
      '✦ '+[m.name,...summary(m),m.description].filter(Boolean).join(' · ').replace(/[\r\n]+/g,' '));
    // Update only generated lines. Preserve manual notes and edited lines.
    if(JSON.stringify(lines)===JSON.stringify(a.knownLines||[]))return;
    const notes=field.value?field.value.split('\n'):[];
    for(const old of a.knownLines||[]){
      const i=notes.lastIndexOf(old);
      if(i!==-1)notes.splice(i,1);
    }
    field.value=[...notes,...lines].join('\n');
    a.knownLines=lines;
    salvarLocal();
  }
  document.addEventListener('arc-update',syncText);
  function toggleMemory(x,isOfficial){
    if(!x.memory&&used()>=limit())return notify('Memória cheia. Libere uma vaga ou confira Mente e Inteligência.');
    const memory=!x.memory;
    const item={...x,memory,data:{...x.data,mode:memory?'known':'free'}};
    const items=list().filter(y=>y.id!==x.id);
    if(memory||!isOfficial)items.push(item);
    state.arc.list=items;
    commit();
    render();
    notify(x.data.name+(memory?' adicionada a Magias Conhecidas.':' removida de Magias Conhecidas.'));
  }
  function render(){
    const cards=records().sort((a,b)=>Number(pinned(b))-Number(pinned(a)));
    root.querySelector('small').textContent=cards.length+' magias · Memorizadas '+used()+'/'+limit()+' · Custos ao memorizar';
    grid.replaceChildren();
    for(const x of cards){
      const m=x.data,source=official.some(t=>t.id===x.id);
      const card=document.createElement('article');
      const names=elements.filter((_,i)=>m['el'+i]);
      card.style.setProperty('--accent',pinned(x)?'#d49730':({Fogo:'#cb5635',Sombra:'#7453a1',Ar:'#277d9d'}[names[0]]||'#298571'));
      function add(tag,t,parent=card){
        const el=document.createElement(tag);el.textContent=t;parent.append(el);return el;
      }
      const meta=add('div','');meta.className='meta';
      add('span',source?'Oficial':'Do personagem',meta);
      add('span',names.join(' + '),meta);
      add('h3',m.name);
      if(m.school)add('small',m.school);
      const stats=add('div','');stats.className='stats';
      for(const t of summary(m))add('span',t,stats);
      if(m.description)add('p',m.description);
      const traits=[m.power&&'Poderosa',m.fast&&'Rápida',m.select&&'Seletiva',m.affinity&&'Afinidade avançada',m.huge&&'Colossal ×'+m.huge,
        ...discounts.map(([label],i)=>m['n'+i]&&label)].filter(Boolean);
      if(traits.length)add('small',traits.join(' · '));
      const bar=add('footer','');
      add('button',x.memory?'Esquecer':'Memorizar',bar).onclick=()=>toggleMemory(x,source);
      add('button','Alterar',bar).onclick=()=>{dialog.close();edit(x,source)};
      const star=add('button',pinned(x)?'★ Favorita':'☆ Favoritar',bar);
      star.setAttribute('aria-pressed',String(pinned(x)));
      star.onclick=()=>{
        const pins=new Set(state.arc.pins);
        if(!pins.delete(x.id))pins.add(x.id);
        state.arc.pins=[...pins];
        salvarLocal();render();notify('');
        if(pins.has(x.id))dialog.scrollTop=0;
      };
      grid.append(card);
    }
  }
  document.getElementById('openGrimoire').onclick=()=>{
    notify('');render();dialog.showModal();dialog.scrollTop=0;
  };
}
