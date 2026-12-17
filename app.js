const byId = id => document.getElementById(id)
const [w,h,x,y] = document.querySelectorAll('input')
const box = document.querySelector('figure'), stage = document.querySelector('.stage')
const result = document.querySelector('output'), copy = byId('copy')
let driver = x
const gcd = (a,b) => b ? gcd(b,a%b) : a

function draw(){
  const ratio = +w.value / +h.value
  if(!Number.isFinite(ratio) || ratio<=0) return
  const height = Math.min(stage.clientHeight*.77, stage.clientWidth*.8/ratio)
  box.style.width = height*ratio+'px'
  box.style.height = height+'px'
}
function update(){
  const other = driver===x ? y : x
  copy.textContent = 'Copy dimensions'
  const a=+w.value, b=+h.value
  const n=Math.round(driver===x ? +x.value*b/a : +y.value*a/b)
  const valid=[w,h,driver].every(el=>el.validity.valid) && n>=1 && n<=99999
  other.value=valid?n:''
  copy.disabled=!valid
  box.style.display=valid?'grid':'none'
  for(const btn of byId('presets').children){
    const [u,v]=btn.textContent.split(':').map(Number)
    btn.setAttribute('aria-pressed',String(a>0 && a*v===b*u))
  }
  byId('scale').textContent=''
  if(!valid){result.textContent='Use whole sizes from 1 to 99,999 px.';return}
  const d=gcd(a,b)
  box.querySelector('b').textContent=a/d+' : '+b/d
  byId('scale').textContent=+(100*driver.value/(driver===x?a:b)).toFixed(2)+'% scale'
  result.textContent=+x.value+' × '+ +y.value+' px'
  draw()
}
for(const [a,b] of [[1920,1080],[1600,1200],[1080,1080],[1080,1350],[1080,1920]]){
  const btn=document.createElement('button')
  btn.textContent=a/gcd(a,b)+':'+b/gcd(a,b)
  btn.onclick=()=>{w.value=a;h.value=b;update()}
  byId('presets').append(btn)
}
document.oninput=e=>{if(e.target===x||e.target===y)driver=e.target;update()}
byId('swap').onclick=()=>{[w.value,h.value]=[h.value,w.value];update()}
byId('reset').onclick=()=>{driver=x;w.value=1920;h.value=1080;x.value=1280;update()}
copy.onclick=async()=>{
  const text=result.textContent
  try{await navigator.clipboard.writeText(text);copy.textContent='Copied!'}
  catch{window.prompt('Copy dimensions',text)}
}
new ResizeObserver(draw).observe(stage)
update()
