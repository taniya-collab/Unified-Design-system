/* Theme: light, dark or system. The choice is stored per person; system follows the device (or the page that hosts this one). */
const theme={mode:'system',mq:matchMedia('(prefers-color-scheme: dark)'),
 now(){if(this.mode!=='system')return this.mode;const h=document.documentElement.dataset.theme;return h==='light'||h==='dark'?h:this.mq.matches?'dark':'light'},
 apply(){const r=document.documentElement;if(r.dataset.pc!==this.now()){r.classList.add('noanim');r.dataset.pc=this.now();getComputedStyle(r).color;setTimeout(()=>r.classList.remove('noanim'),60)}document.querySelectorAll('[data-thseg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.thseg===this.mode))},
 set(m){this.mode=m;try{localStorage.setItem('pc-theme',m)}catch(e){}this.apply()}};
try{theme.mode=localStorage.getItem('pc-theme')||'system'}catch(e){}
theme.mq.addEventListener('change',()=>theme.apply());
new MutationObserver(()=>theme.apply()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
theme.apply();
