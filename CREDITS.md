# Lingo Town • Browser build
Static web build with guided speaking only. Serve this directory over HTTPS or localhost. No Python service or API key is required. Wait for 语音就绪 and press V. Allow microphone access. For best results use a current desktop Chrome or Edge browser with WebGL 2 and WebAssembly SIMD support. The initial download for speech recognition is approximately 98 MiB. Cached files can be evicted by the browser.

English speech recognition uses Xenova/whisper-base.en (quantized ONNX, MIT) via Transformers.js 3.7.2 (Apache 2.0) and ONNX Runtime Web (MIT). See license files in asr/ and Whisper-LICENSE.txt. Model source https://huggingface.co/Xenova/whisper-base.en . No remote model downloads at runtime. Original game asset credits are retained in the asset folders.
