const el = id => document.getElementById(id)
let n=0, score=0
function refresh(){
  el('score').textContent='Балів '+score+' / '+questions.length
  el('steps').innerHTML=questions.map((_,i)=>i<=n?'<i class="done"></i>':'<i></i>').join('')
}
function show(){
  refresh()
  el('feedback').textContent=''
  el('answers').replaceChildren()
  el('next').hidden=true
  if(n===questions.length){
    el('label').textContent='ПІДСУМОК'
    el('title').textContent='Правильних відповідей — '+score+' із '+n
    el('next').textContent='Повторити'
    el('next').hidden=false
    return
  }
  const [task,correct,b,c,why]=questions[n]
  el('label').textContent='ЗАВДАННЯ '+(n+1)+' / '+questions.length
  el('title').textContent=task
  el('next').textContent=n===questions.length-1?'Результат →':'Далі →'
  const options=[b,c]
  options.splice([1,0,2,0,2,1][n],0,correct)
  for(const text of options){
    const btn=document.createElement('button')
    btn.textContent=text
    btn.onclick=()=>{
      const ok=text===correct
      if(ok)score++
      for(const item of el('answers').children){
        item.disabled=true
        if(item.textContent===correct)item.className='good'
      }
      if(!ok)btn.className='bad'
      el('feedback').textContent=(ok?'Правильно. ':'Правильна команда — '+correct+'. ')+why
      refresh()
      el('next').hidden=false
      el('next').focus()
    }
    el('answers').append(btn)
  }
}
el('next').onclick=()=>{
  if(n===questions.length){n=0;score=0}else n++
  show()
}
show()
