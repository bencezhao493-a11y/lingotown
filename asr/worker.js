const nativeFetch=self.fetch.bind(self)
self.fetch=async(input,opts)=>{
 const url=typeof input==='string'?input:input.url||String(input)
 if(!url.endsWith('/decoder_model_merged_quantized.onnx'))return nativeFetch(input,opts)
 const parts=await Promise.all(['00','01'].map(async suffix=>{
 const r=await nativeFetch(new URL('model/onnx/decoder.part'+suffix,location.href))
 if(!r.ok)throw Error('decoder '+r.status)
 return r.blob()
 }))
 const body=new Blob(parts)
 return new Response(body,{headers:{'content-type':'application/octet-stream','content-length':String(body.size)}})
}
import {pipeline,env} from './transformers.min.js'
env.allowLocalModels=true
const root=new URL('./',location.href).href
env.allowRemoteModels=false
env.localModelPath=root
env.backends.onnx.wasm.wasmPaths=root
env.backends.onnx.wasm.numThreads=1
env.useBrowserCache=true
let engine
self.onmessage=async({data})=>{
 try{
 engine??=pipeline('automatic-speech-recognition','model',{device:'wasm',dtype:'q8',progress_callback:p=>{if(p.status==='progress')postMessage({loading:p.file,progress:Math.floor(p.progress)})}})
 let transcribe=await engine
 if(!data.samples)return postMessage({ready:true})
 let {text}=await transcribe(data.samples,{max_new_tokens:60,do_sample:false})
 postMessage({id:data.id,text:text.trim()})
 }catch(e){engine=null;postMessage({error:String(e)})}
}
