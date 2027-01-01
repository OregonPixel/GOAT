const english = {
  support:'Help & feedback',privacy:'Privacy',reset:'Discard match',discard:'Discard this match and all its points?',
  nickname:'Nickname (optional)',guest:'Guest',local:'Only in this browser. Clear your name to play as a guest.',
  labels:['Deal summary','Card points','Tricks won','Penalty this deal','Match penalties'],
  setup:'Players',solo:'Solo',bots:'Bots only',human:'Player',bot:'Bot',apply:'Resume',start:'Start match',
  hint:'Tap seats to switch between local players and bots. Opposite seats are partners. Pass one device between players.',
  compass:['South','West','North','East'],pairs:['N/S','E/W'],pass:'Pass to ',show:'Show hand',play:' to play',
  watch:'Enable autoplay',take:'Take control',pause:'Pause',resume:'Resume',winner:' wins the deal',champ:' wins the match',draw:'Draw',
  seats:['You','West','Partner','East'],teams:['Us','Them'],rules:'Rules',
  choose:'You hold J♣. Choose trump for this deal.',called:'called',suitNames:['Clubs','Spades','Hearts','Diamonds'],
  penalties:'Match penalties',caught:'7♣ caught Q♣',
  help:'Practice rules • Whoever holds J♣ must choose trump for this deal. No passing or extra penalty for calling. The caller leads. Play clockwise. The trick winner leads next. Play a card of the led suit if possible. Otherwise play any card. 7♣ is always the highest trump. All queens and jacks belong to the trump suit. Trumps rank 7♣, then Q♣ Q♠ Q♥ Q♦, then J♣ J♠ J♥ J♦, then the remaining cards of the chosen suit. Other cards rank A, 10, K, 9, 8, 7. A, 10, K, Q and J score 11, 10, 4, 3 and 2 points. All sevens, eights and nines score zero. Win more than 60 points with your partner. 60–60 costs nothing. Losing with 31–59 costs 2 penalties, 0–30 costs 4, and taking no tricks costs 6. At 12 or more penalties you lose the match. 7♣ catches Q♣ when opponents play them in the same trick, in either order. The deal ends immediately. Only the queen’s team gets 4 penalties.',
  turn:'Your move',thinking:' is playing…',youWon:'You take the trick',won:' takes the trick',next:'Next trick',
  match:['Your team wins the match','Their team wins the match'],restart:'New match',
  results:['Your team wins','Their team wins','Draw'],again:'Deal again',trick:'Trick',trump:'Trumps',practice:'Practice'
}
const spanish={
  support:'Ayuda y comentarios',privacy:'Privacidad',reset:'Descartar partida',discard:'¿Descartar la partida y todos sus puntos?',
  nickname:'Apodo (opcional)',guest:'Invitado',local:'Solo en este navegador. Borra tu apodo para jugar como invitado.',
  labels:['Resumen de la mano','Puntos','Bazas ganadas','Penalización','Penalizaciones totales'],
  setup:'Jugadores',solo:'En solitario',bots:'Solo bots',human:'Persona',bot:'Bot',apply:'Continuar',start:'Jugar',
  hint:'Toca cada asiento para elegir entre una persona y un bot. Tu pareja se sienta enfrente. Pásense el dispositivo cuando cambie el turno.',
  compass:['Sur','Oeste','Norte','Este'],pairs:['N/S','E/O'],pass:'Pasa el dispositivo a ',show:'Ver cartas',play:' juega',
  watch:'Activar juego automático',take:'Retomar el control',pause:'Pausa',resume:'Continuar',winner:' gana la mano',champ:' gana la partida',draw:'Empate',
  seats:['Tú','Oeste','Tu pareja','Este'],teams:['Tu equipo','Rival'],rules:'Reglas',
  choose:'Tienes la J♣. Elige el triunfo.',called:'eligió',suitNames:['Tréboles','Picas','Corazones','Diamantes'],
  penalties:'Penalizaciones',caught:'7♣ atrapó a Q♣',
  help:'Quien tenga la J♣ debe elegir el palo de triunfo y salir. Elegir el triunfo no añade penalización. Se juega en sentido horario. Quien gana la baza sale en la siguiente. Si tienes cartas del palo de salida, debes jugar una. Si no, juega cualquier carta.\n\nEl 7♣ es el triunfo más alto. Todas las damas y jotas cuentan como triunfos. El orden es 7♣, Q♣ Q♠ Q♥ Q♦, J♣ J♠ J♥ J♦ y las demás cartas del palo elegido. Las demás cartas se ordenan de mayor a menor así: A, 10, K, 9, 8, 7. A, 10, K, Q y J valen 11, 10, 4, 3 y 2 puntos respectivamente. Las demás valen cero.\n\nSe gana la mano con 61 puntos o más. Con 60–60 no hay penalización. Perder con 31–59 suma 2 puntos de penalización, con 0–30 suma 4 y sin bazas suma 6. Al llegar a 12 o más se pierde la partida. Si dos rivales juegan el 7♣ y la Q♣ en la misma baza, en cualquier orden, la mano termina de inmediato. Solo el equipo de la Q♣ recibe 4 puntos de penalización.',
  turn:'Tu turno',thinking:' está jugando…',youWon:'Ganas la baza',won:' gana la baza',next:'Siguiente baza',
  match:['Tu equipo gana la partida','El rival gana la partida'],restart:'Nueva partida',
  results:['Tu equipo gana','Gana el rival','Empate'],again:'Repartir de nuevo',trick:'Baza',trump:'Triunfos',practice:'Práctica'
}
function preference(key,fallback){
  try{return localStorage.getItem('goat.'+key)||fallback}catch(e){return fallback}
}
function remember(key,value){
  try{localStorage.setItem('goat.'+key,value);return true}catch(e){return false}
}
let language=preference('language',typeof navigator!=='undefined' && /^es/i.test(navigator.language)?'es':'en')
let en=language==='es'?spanish:english
