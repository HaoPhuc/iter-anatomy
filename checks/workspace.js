await settle();
const by=id=>document.getElementById(id);
const click=id=>by(id).click();
ok(document.documentElement.dataset.theme==='lab'&&A.state.cut && !A.state.explode,'workbench opens in cutaway in Colour');
ok(Object.keys(window.PART_ART?.dark||{}).length===A.docs.PARTS.length && !!document.querySelector('.ti .thumb'),'every part has generated dark thumbnail art');
ok(Object.keys(window.PART_ART?.greyscale||{}).length===A.docs.PARTS.length && Object.keys(window.PART_ART?.blueprint||{}).length===A.docs.PARTS.length,'every part has greyscale and blueprint thumbnails');
const iconEl=document.querySelector('link[rel="icon"]');
const iconHref=iconEl?.getAttribute('href')||'';
ok(iconHref.length>10 && !iconHref.startsWith('data:,'),'page ships a non-empty browser tab icon');
const tabIcon=new Image();
tabIcon.src=iconEl?.href||'';
let iconOk=false;
try{await tabIcon.decode();iconOk=tabIcon.naturalWidth>0 && tabIcon.naturalHeight>0;}catch{}
ok(iconOk,'browser tab artwork decodes');
for(const theme of ['greyscale','blueprint','dark','lab']){
 click('bLook');document.querySelector('#looks button[data-look="'+theme+'"]').click();await settle();
 ok(document.documentElement.dataset.theme===theme && A.linkOf().includes('theme='+theme),'theme menu switches to '+theme);
 const visibleArt=selector=>{
   const svg=document.querySelector(selector);
   return svg?.getBoundingClientRect().width>0 && svg.getBBox().height>0 && getComputedStyle(svg).visibility==='visible';
 };
 ok(visibleArt('.brand .coil-mark') && visibleArt('#inspBody .winding'),theme+' shows header and overview artwork');
}
by('tsDocs').onclick();
const guide=await (await fetch(by('tsDocs').href)).text();
ok(guide.includes('ITER')&&guide.includes('Cooling tube')&&guide.includes('No open source found')&&!/SPM1|WEST/.test(guide),'downloaded guide uses ITER evidence and preserves gaps');
for(const id of ['bSettings','bVoice','bHand','bHelp','tSources']){
 click(id);ok(by('dialog').open&&by('contents').children.length,id+' opens without hardware access');click('closeDialog');
}
click('bFind');by('search').value='divertor';by('search').dispatchEvent(new Event('input'));
ok(document.querySelector('[data-part=divertor]'),'component search finds the divertor');
by('search').value='';by('search').dispatchEvent(new Event('input'));
by('compFilter').value='field';by('compFilter').dispatchEvent(new Event('change'));
ok(document.querySelectorAll('#list .tg').length===1 && document.querySelector('[data-part=tf]'),'group filter limits the tree');
document.querySelector('[data-part=tf] .eye').click();await settle();
ok(A.linkOf().includes('hide=tf')&&!A.piecesOf.get('tf').some(p=>p.children.some(m=>m.visible)),'visibility toggles affect the model and link');
document.querySelector('[data-part=tf] .eye').click();
click('bViews');document.querySelector('button[data-view=front]').click();await settle();
ok(A.goal.el===0&&A.goal.az===-90,'camera dock sets a front view');
click('bHome');click('bPanels');await settle();
ok(!by('openInsp').hidden,'inspector can be folded and reopened');
click('openInsp');click('tsInstall');
ok(!by('dialog').open && !by('install').hidden && /schematic/.test(by('instNote').textContent),'Install opens in the study area and says the joints are schematic');
// Every quantity is a count from the model.
const joint=(id)=>A.installJoints.find(j=>j.id===id),qty=(id,t)=>joint(id)?.kit.find(k=>k.title===t)?.qty;
ok(qty('clamp-pf1','Clamp')===9&&qty('clamp-pf2','Clamp')===18,'ring coil clamps are counted per coil: 9 and 18');
ok(qty('panel-shield-blocks-to-vessel','Flexible support')===4*qty('panel-shield-blocks-to-vessel','Shield block'),'four flexible supports per shield block');
const flanges=A.piecesOf.get('tf').reduce((n,p)=>n+p.userData.items['Ring flanges'],0);
ok(qty('ring-upper-rings','Coil flange')+qty('ring-lower-rings','Coil flange')===flanges,'the two ring sets share the '+flanges+' drawn coil flanges');
ok(A.installJoints.every(j=>j.kit.every(k=>k.qty>0&&A.docs.SUBDOCS[k.doc])&&j.gaps.length),'every joint has a drawn kit, its sheets and its open questions');
click('instNone');ok(A.install.pick.size===0&&/Tick joints/.test(by('instDoc').textContent),'Clear empties the kit');
click('instAll');A.openJoint('clamp-pf3');
ok(/Awaiting owner data/.test(by('instDoc').textContent)&&A.linkOf().startsWith('#install=clamp-pf3'),'a joint sheet lists what is missing and has its own link');
A.buildPack();ok(by('instPack').querySelectorAll('.is-sheet').length===A.installJoints.length+1,'the print pack holds the kit and a sheet for each joint');by('instPack').replaceChildren();
[...by('instDoc').querySelectorAll('button')].find(b=>/3D view/.test(b.textContent)).click();await settle();
ok(by('install').hidden&&A.iso.part==='pf'&&A.iso.focus.userData.label==='PF3'&&A.iso.pins.includes('Clamps'),'Show in the 3D view opens the coil with its clamps');
A.endInspect();
// The Lawson chart marks ITER as a projection on the chart itself.
click('tChart');await settle();
ok([...document.querySelectorAll('svg.lawson text.own')].some(t=>/projected/.test(t.textContent)),'the ITER point is labelled as projected on the chart');
click('tMachine');click('tRun');[...by('inspBody').querySelectorAll('button.primary')].find(b=>b.textContent==='Look inside a PFU').click();await settle();
ok(A.iso.part==='divertor' && A.iso.unit===11 && by('record').isConnected,'Run guide reaches the PFU section');
click('bSheets');A.keep('Cooling tube');await settle();
ok(document.querySelector('#hud .sheet')?.offsetWidth>0,'keeping a sheet brings the sheet back into view');
// Show me frames one sub-part. One that is drawn only outside the PFU view leaves that view.
const z=A.goal.zoom;A.showMe('Cooling tube');await settle();ok(A.goal.zoom!==z&&A.linkOf().includes('show=cooling-tube'),'Show me frames the cooling tube and is part of the link');
A.showMe('Cassette body');await settle();ok(A.iso.unit===0&&A.iso.pins.includes('Cassette body'),'Show me on the cassette body leaves the PFU view');
A.back();ok(A.iso.part==='divertor'&&!A.linkOf().includes('show='),'Esc returns to the whole piece');A.endInspect();await settle();
return out;
