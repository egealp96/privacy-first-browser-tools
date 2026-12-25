const checks = {
  width: (shelf,gap) => (gap - shelf * 2.54)*10,
  desk: (total,keys,laptop) => total - keys - laptop,
  bedside: (wall,frame) => (wall * 12 - frame)/2,
  room: (width,length) => width * length,
  soil: (width,length,depth,count) => width * length * depth * count / 1000,
  charge: (capacity,start,end,power) => end < start ? NaN : capacity * (end - start) / (100 * power),
  fee: (orders,average,percent,fixed) => orders * (average * percent / 100 + fixed),
  allowance: (usage,cap) => Math.max(0, usage - cap),
  seats: (guests,vacancies,price) => Math.max(0, guests - vacancies) * price,
  sample: (yes,total) => yes > total ? NaN : yes/total*100,
  length: text => [...text].length,
  marks: text => [...text].flatMap((ch,i) => /[\u200B-\u200F\u2060\uFEFF]/u.test(ch)
    ? ['U+' + ch.codePointAt(0).toString(16).toUpperCase() + ' at position ' + (i+1)] : []).join(', ') || 'None of the selected marks',
  review: date => {
    const d=new Date(date+'T00:00:00Z')
    if (!Number.isFinite(+d)) return NaN
    d.setUTCDate(d.getUTCDate()+7)
    return d.toISOString().split('T')[0]
  }
}
if (typeof module!=='undefined') module.exports=checks
if (typeof document!=='undefined') {
  for (const form of document.querySelectorAll('form')) {
    const fields=Array.from(form.querySelectorAll('input,textarea'))
    const update=()=>{
      const out=form.querySelector('output')
      const values=fields.map(field=>field.type==='number'?field.valueAsNumber:field.value)
      const result=fields.every(f=>f.validity.valid)?checks[form.id](...values):NaN
      out.textContent=typeof result==='string'?result:Number.isFinite(result)?
        new Intl.NumberFormat('en',{maximumFractionDigits:3}).format(result)+' '+out.dataset.unit:'Check your values'
    }
    form.addEventListener('input',update)
    form.addEventListener('reset',()=>setTimeout(update,0))
    form.addEventListener('submit',event=>event.preventDefault())
    update()
  }
}
