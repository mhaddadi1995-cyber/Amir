const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+__dirname+'/frames.html');await p.evaluate(()=>window.ready);await p.waitForTimeout(300);
for(const id of ['f1','f2','f3'])await (await p.$('#'+id)).screenshot({path:process.argv[2]+'/'+id+'.jpg',type:'jpeg',quality:88});
await b.close();})();
