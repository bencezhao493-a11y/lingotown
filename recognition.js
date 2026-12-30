(()=>{
let worker,job,ready=false,seq=0,timer,badge
function ui(text){
 if(!badge){
 badge=document.createElement('button');badge.style.cssText='position:fixed;bottom:8px;right:8px;z-index:500;border:0;border-radius:12px;padding:7px 12px;color:white;background:#144341ed;font:12px system-ui;max-width:44vw'
 badge.onclick=()=>{if(ready){badge.hidden=true;return}load()}
 document.body.append(badge)
 }
 badge.hidden=false;badge.textContent=text
}
function fail(){
 clearTimeout(timer);worker?.terminate();worker=null;ready=false
 ui('语音加载失败 · 点击重试');const j=job;job=null;j?.finish('network')
}
function load(){
 if(worker)return
 ui('正在准备本机英语识别 · 首次约 98 MB')
 worker=new Worker('asr/worker.js',{type:'module'})
 timer=setTimeout(fail,240000)
 worker.onerror=fail;worker.onmessage=({data:d})=>{
 if(d.error){console.warn(d.error);fail();return}
 if(d.loading){if(d.loading.endsWith('.onnx'))ui('加载语音模型 '+(d.loading.includes('encoder')?'A':'B')+' · '+d.progress+'%');return}
 if(d.ready){clearTimeout(timer);ready=true;ui('语音就绪 · 录音不上传');setTimeout(()=>{if(ready)badge.hidden=true},3800);return}
 if(job?.id===d.id){clearTimeout(timer);const j=job;job=null;j.finish(null,d.text)}
 }
 worker.postMessage({})
}
class OfflineSpeech{
 start(){
 job?.abort()
 if(!ready){load();queueMicrotask(()=>{this.onerror?.({error:'loading'});this.onend?.();ui('模型准备中 · 就绪后再按 V')});return}
 job=this;this.id=++seq
 this.cap=_d(s=>{if(s==='processing'&&job===this)ui('正在本机识别…')})
 this.cap.done.then(raw=>{
 if(job!==this)return
 const b=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),pcm=new Int16Array(b.buffer,44)
 let peak=0;for(const n of pcm)peak=Math.max(peak,Math.abs(n))
 if(peak<300)return this.finish('no-speech')
 const samples=Float32Array.from(pcm,n=>n*Math.min(6,27000/peak)/32768)
 timer=setTimeout(fail,60000);worker.postMessage({samples,id:this.id},[samples.buffer])
 }).catch(()=>this.finish('audio-capture'))
 }
 finish(error,text){
 if(this.ended)return;this.ended=true
 if(job===this)job=null
 if(ready)badge.hidden=true
 if(error||!text)this.onerror?.({error:error||'no-speech'})
 else{const row=[{transcript:text}];row.isFinal=true;this.onresult?.({resultIndex:0,results:[row]})}
 this.onend?.()
 }
 stop(){if(!this.ended&&this.cap)this.cap.stop()}
 abort(){if(job===this){job=null;clearTimeout(timer);badge.hidden=true}this.ended=true;this.cap?.abort()}
}
window.LingoSpeech=OfflineSpeech
addEventListener('load',load)
})()
