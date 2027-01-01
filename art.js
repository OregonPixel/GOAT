// Original animal badges, indexed by seat relative to the viewer.
function badge(n){
  const fur=['#e4c6a3','#ef9453','#c19a62','#967163'][n]
  const ears=[
    '<path fill="#584342" d="M19 26Q4 19 11 1L26 19M45 26Q60 19 53 1L38 19"/>',
    '<path d="M10 36L6 5 30 20H34L58 5 54 36Z"/>',
    '<path d="M10 33L8 9 32 18 56 9 54 33Z"/>',
    '<circle cx="14" cy="18" r="11"/><circle cx="50" cy="18" r="11"/>'
  ]
  return '<svg aria-hidden="true" viewBox="0 0 64 64" fill="'+fur+'"><circle cx="32" cy="32" r="32" fill="'+['#68aaa4','#653344','#235572','#604761'][n]+'"/>'+ears[n]+
    '<path d="M9 36Q9 14 32 14T55 36Q55 49 32 60 9 49 9 36"/>'+
    (n===2?'<g fill="#fff3cf"><circle cx="21" cy="32" r="12"/><circle cx="43" cy="32" r="12"/></g><path fill="#f49839" d="M26 39H38L32 49Z"/>':
    '<path fill="#fff0d8" d="M10 35Q26 34 32 44Q38 34 54 35Q50 50 32 57Q14 50 10 35"/><path fill="#332530" d="M25 42Q32 38 39 42L32 49Z"/>')+
    '<g fill="#251e28"><circle cx="21" cy="31" r="4"/><circle cx="43" cy="31" r="4"/></g></svg>'
}
