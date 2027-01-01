const suits = ['♣','♠','♥','♦']
const ranks = ['7','8','9','J','Q','K','10','A']
const points = [0,0,0,2,3,4,10,11]
function deal(random = Math.random) {
  const deck = []
  suits.forEach(s => ranks.forEach((r,i) => deck.push({s,r,i})))
  for(let i=31;i>0;i--){
    const j = Math.floor(random()*(i+1))
    const temp = deck[i]
    deck[i] = deck[j]
    deck[j] = temp
  }
  const hands=[0,1,2,3].map(p=>deck.slice(p*8,p*8+8))
  const caller=hands.findIndex(hand=>hand.some(c=>c.r==='J' && c.s==='♣'))
  return {hands,caller,trump:null,turn:caller,table:[],score:[0,0],tricks:[0,0],penalties:[0,0],capture:null,count:0}
}
function callTrump(g,seat,suit){
  if(g.trump || seat!==g.caller || !suits.includes(suit)) throw Error('Invalid trump call')
  g.trump=suit
}
function botTrump(hand){
  const weights=suits.map(s=>hand.reduce((n,c)=>
    c.s===s && !permanent(c) ? n+20+c.i : n,0))
  return suits[weights.indexOf(Math.max(...weights))]
}
function isTopTrump(c){
  return c.r==='7' && c.s==='♣'
}
function permanent(c){
  return isTopTrump(c) || c.r==='Q' || c.r==='J'
}
function effectiveSuit(c,trumpSuit){
  return permanent(c) ? trumpSuit : c.s
}
function strength(c,lead,trumpSuit){
  if(isTopTrump(c)) return 41
  if(c.r==='Q') return 40-suits.indexOf(c.s)
  if(c.r==='J') return 35-suits.indexOf(c.s)
  return (c.s===trumpSuit?20:c.s===lead?10:0)+c.i
}
function finished(g){return !!g.capture || g.count===8}
function matchOver(g){return g.penalties.some(n=>n>=12)}
function penalty(score,tricks){
  if(!tricks) return 6
  return score<31 ? 4 : score<60 ? 2 : 0
}
function legal(g){
  if(finished(g) || !g.trump || g.table.length===4) return []
  const hand=g.hands[g.turn]
  const matching=hand.filter(c=>g.table.length && effectiveSuit(c,g.trump)===effectiveSuit(g.table[0].c,g.trump))
  return matching.length ? matching : hand
}
function play(g,c){
  if(legal(g).indexOf(c)<0) throw Error('Illegal play')
  const hand=g.hands[g.turn]
  hand.splice(hand.indexOf(c),1)
  g.table.push({p:g.turn,c})
  const seven=g.table.find(x=>isTopTrump(x.c))
  const queen=g.table.find(x=>x.c.r==='Q' && x.c.s==='♣')
  if(seven && queen && seven.p%2!==queen.p%2){
    g.capture={winner:seven.p,loser:queen.p%2}
    g.penalties[g.capture.loser]+=4
    return
  }
  g.turn=(g.turn+1)%4
  if(g.table.length===4){
    const value=x=>strength(x.c,effectiveSuit(g.table[0].c,g.trump),g.trump)
    g.turn=g.table.reduce((a,b)=>value(a)>value(b)?a:b).p
    g.score[g.turn%2]+=g.table.reduce((n,x)=>n+points[x.c.i],0)
    g.tricks[g.turn%2]++
    g.count++
    if(g.count===8) g.score.forEach((score,i)=>{
      g.penalties[i]+=penalty(score,g.tricks[i])
    })
  }
}

// Only legal cards and public information enter the decision.
function chooseCard(options,table,seat,trump){
  const lead=table.length ? effectiveSuit(table[0].c,trump) : null
  const power=c=>strength(c,lead,trump)
  const cheapest=cards=>cards.reduce((a,b)=>power(a)<=power(b)?a:b)
  const safe=options.filter(c=>!(c.r==='Q' && c.s==='♣'))
  const pool=safe.length?safe:options
  if(!table.length){
    const plain=pool.filter(c=>effectiveSuit(c,trump)!==trump)
    return plain.find(c=>c.r==='A') || cheapest(plain.length?plain:pool)
  }
  const best=table.reduce((a,b)=>power(a.c)>power(b.c)?a:b)
  const seven=options.find(isTopTrump)
  if(seven && table.some(x=>x.p%2!==seat%2 && x.c.r==='Q' && x.c.s==='♣')) return seven
  if(best.p%2===seat%2){
    if(table.length===3){
      const gifts=pool.filter(c=>power(c)<power(best.c))
      if(gifts.length) return gifts.reduce((a,b)=>points[a.i]>=points[b.i]?a:b)
    }
    return cheapest(pool)
  }
  const winners=pool.filter(c=>power(c)>power(best.c))
  return cheapest(winners.length?winners:pool)
}

if(typeof module!=='undefined' && module.exports)
  module.exports={deal,play,callTrump,botTrump,chooseCard,legal,finished,matchOver}
