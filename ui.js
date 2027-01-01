const el=id=>document.getElementById(id)
const red=c=>'♥♦'.includes(c.s)?'red':''
let g=deal(), players=[true,false,false,false], draft, timer, paused=false, revealed=-1, started=false
let nickname=preference('nickname','').slice(0,12)
function escapeName(name){
  return name.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}
let homeSeat=0
function restoreMatch(raw){
  try{
    const state=JSON.parse(raw)
    const {game,people,seat}=state
    const index=x=>Number.isInteger(x)&&x>=0&&x<4
    const vector=(a,n,f)=>Array.isArray(a)&&a.length===n&&a.every(f)
    const valid=c=>suits.includes(c.s)&&Number.isInteger(c.i)&&c.i>=0&&c.i<8&&ranks[c.i]===c.r
    if(!index(seat)||!index(game.turn)||!index(game.caller)||!vector(people,4,x=>typeof x==='boolean'))return false
    if(!Number.isInteger(game.count)||game.count<0||game.count>8||!(game.trump===null||suits.includes(game.trump)))return false
    if(!vector(game.hands,4,h=>Array.isArray(h)&&h.length<=8&&h.every(valid)))return false
    if(!Array.isArray(game.table)||game.table.length>4||!game.table.every(x=>index(x.p)&&valid(x.c)))return false
    if(![game.score,game.penalties,game.tricks].every(a=>vector(a,2,x=>Number.isInteger(x)&&x>=0)))return false
    if(game.capture&&(!index(game.capture.winner)||![0,1].includes(game.capture.loser)))return false
    if(!finished(game)&&game.table.length<4&&!game.hands[game.turn].length)return false
    g=game;players=people;homeSeat=seat
    return true
  }catch(e){return false}
}
started=restoreMatch(preference('match.v1',''))
el('reset').onclick=()=>{
  if(!confirm(en.discard))return
  remember('match.v1','')
  g=deal();started=false;revealed=-1;paused=false
  refreshText()
}
const solo=()=>players.filter(Boolean).length===1
const automatic=()=>!players.some(Boolean)
function button(parent,label,action,style=''){
  const b=document.createElement('button')
  b.textContent=label
  b.className=style
  b.onclick=action
  el(parent).appendChild(b)
  return b
}
function seats(){
  el('seats').innerHTML=''
  draft.forEach((human,p)=>{
    const b=button('seats',en.compass[p]+' · '+(human?en.human:en.bot),()=>{draft[p]=!human;seats()})
    b.setAttribute('aria-pressed',String(human))
  })
}
function setup(){
  clearTimeout(timer)
  el('nickname').value=nickname
  draft=players.slice()
  refreshText()
  el('settings').showModal()
}
function refreshText(){
  if(document.documentElement) document.documentElement.lang=language
  el('nickname').placeholder=en.guest
  el('profileLabel').textContent=en.nickname
  el('note').textContent=en.local
  el('language').value=language
  el('mode').textContent=en.setup
  el('help').textContent=en.rules
  for(const key of ['hint','solo','bots','pause']) el(key).textContent=en[key]
  for(const key of ['support','privacy','reset'])el(key).textContent=en[key]
  el('reset').hidden=!started
  el('apply').textContent=started?en.apply:en.start
  seats()
}
el('language').onchange=()=>{
  language=el('language').value
  remember('language',language)
  en=language==='es'?spanish:english
  refreshText()
}
el('solo').onclick=()=>{draft=[true,false,false,false];seats()}
el('bots').onclick=()=>{draft.fill(false);seats()}
el('apply').onclick=()=>{
  nickname=el('nickname').value.trim().slice(0,12)
  remember('nickname',nickname)
  players=draft.slice();paused=false;el('settings').close()}
el('settings').onclose=()=>{started=true;revealed=-1;draw()}
el('mode').textContent=en.setup
el('mode').onclick=setup
el('help').textContent=en.rules
el('help').onclick=()=>alert(en.help)
el('watch').onclick=()=>{players[homeSeat]=!players[homeSeat];paused=false;revealed=-1;draw()}
el('pause').onclick=()=>{paused=!paused;draw()}
function advance(){
  if(finished(g)){
    const totals=matchOver(g)?[0,0]:g.penalties.slice()
    g=deal()
    g.penalties=totals
  }else g.table=[]
  revealed=-1
  draw()
}
function draw(){
  clearTimeout(timer)
  const full=g.table.length===4, done=finished(g), over=matchOver(g)
  const active=!full && !done
  if(solo()) homeSeat=players.indexOf(true)
  remember('match.v1',JSON.stringify({game:g,people:players,seat:homeSeat}))
  const p=g.turn, human=players[p]
  // Only rotate the view. Seat indices still determine turns and partnerships.
  const bottom=solo() || automatic()?homeSeat:0
  const position=i=>(i-bottom+4)%4
  const names=solo()?en.compass.map((name,i)=>en.seats[position(i)]):en.compass
  if(solo() && nickname) names[homeSeat]=escapeName(nickname)
  const teams=solo()?[en.teams[homeSeat%2],en.teams[1-homeSeat%2]]:en.pairs
  const visible=solo()?homeSeat:active && human && revealed===p?p:-1
  const chooser=el('chooser')
  chooser.innerHTML=''
  el('watch').hidden=!solo() && !automatic()
  el('watch').textContent=automatic()?en.take:en.watch
  el('pause').hidden=!automatic() || over
  el('pause').textContent=paused?en.resume:en.pause
  el('score').innerHTML='<b>'+teams[0]+' '+g.score[0]+'</b>'+en.trick+' '+(g.count+(full && !g.capture?0:1))+' / 8<b>'+teams[1]+' '+g.score[1]+'</b>'
  el('losses').textContent=en.penalties+' · '+teams[0]+' '+g.penalties[0]+' / '+teams[1]+' '+g.penalties[1]+
    (g.capture?' — '+en.caught+' · '+teams[g.capture.loser]+' +4':'')
  el('felt').innerHTML='<aside>'+en.trump+'<br>7♣ Q J<br><strong>'+(g.trump||'?')+'</strong>'+(active?'<span class="pointer" style="transform:rotate('+position(p)*90+'deg)"></span>':'')+'</aside>'+names.map((name,i)=>{
    const x=g.table.find(a=>a.p===i)
    return '<div class="'+(active && p===i?'active':'')+'" style="grid-area:'+['3/2','2/1','1/2','2/3'][position(i)]+'"><span class="seat">'+badge(position(i))+name+'</span><i data-rank="'+(x?x.c.r:'')+'" data-suit="'+(x?x.c.s:'')+'" class="'+(x?red(x.c):'empty')+'">'+(x?x.c.r+x.c.s:'·')+'</i></div>'
  }).join('')
  const status=el('status')
  if(over) status.textContent=teams[g.penalties[0]>=12?1:0]+en.champ
  else if(done){
    const winner=g.capture?g.capture.winner%2:g.score[0]===60?-1:g.score[0]>60?0:1
    status.textContent=winner<0?en.draw:teams[winner]+en.winner
  }else if(full) status.textContent=solo() && p===homeSeat?en.youWon:names[p]+en.won
  else if(!human) status.textContent=names[p]+en.thinking
  else if(visible!==p){
    status.textContent=en.pass+names[p]
    button('chooser',en.show,()=>{revealed=p;draw()})
  }else if(!g.trump){
    status.textContent=en.choose
    suits.forEach((s,i)=>button('chooser',s,()=>{callTrump(g,p,s);draw()},red({s})).setAttribute('aria-label',en.suitNames[i]))
  }else status.textContent=solo()?en.turn:names[p]+en.play
  el('hand').innerHTML=''
  el('hand').className=active && human && g.trump?'':'preview'
  if(visible>=0) g.hands[visible].forEach(c=>{
    const b=button('hand',c.r+c.s,()=>{play(g,c);revealed=-1;draw()},'card '+red(c))
    b.setAttribute('aria-label',c.r+' '+en.suitNames[suits.indexOf(c.s)])
    b.setAttribute('data-rank',c.r)
    b.setAttribute('data-suit',c.s)
    b.disabled=visible!==p || !legal(g).includes(c)
  })
  const summary=el('summary')
  summary.hidden=!done
  if(done){
    const extra=g.score.map((score,i)=>g.capture?(i===g.capture.loser?4:0):penalty(score,g.tricks[i]))
    const rows=[teams,g.score,g.tricks,extra.map(n=>'+'+n),g.penalties]
    summary.innerHTML='<table>'+rows.map((r,j)=>'<tr><th>'+en.labels[j]+'</th><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table>'
  }
  el('action').hidden=active
  el('action').textContent=over?en.restart:done?en.again:en.next
  el('action').onclick=advance
  if(paused || over) return
  if(!active && automatic()) timer=setTimeout(advance,done?6500:1300)
  if(active && !human) timer=setTimeout(()=>{
    if(!g.trump) callTrump(g,p,botTrump(g.hands[p]))
    else play(g,chooseCard(legal(g),g.table,p,g.trump))
    draw()
  },600)
}
setup()
