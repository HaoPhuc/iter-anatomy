// iter.js: what makes this page ITER and not the starter: counts, cutaway, plasma, PFU view, link, take apart.
await settle();
const P=id=>A.piecesOf.get(id),subs=(pc,s)=>pc.children.filter(m=>m.userData.sub===s);
const COUNT={plasma:1,vessel:9,ports:41,vvts:9,tf:18,pcr:6,cs:7,pf:6,cc:18,blanket:9,ivc:29,divertor:54,cryopumps:6,heating:9,cryostat:4,cts:2};
const wrong=Object.entries(COUNT).filter(([id,n])=>P(id)?.length!==n).map(([id,n])=>`${id} ${P(id)?.length} for ${n}`);
ok(!wrong.length&&A.docs.PARTS.length===Object.keys(COUNT).length,'piece counts match the design ('+(wrong.join(', ')||'all 16 parts')+')');
const drawing=document.querySelector('#inspBody .winding');
ok(!!drawing&&drawing.getBoundingClientRect().width>0,'overview artwork is drawn');
ok(A.state.cut&&!A.state.explode,'opens in cutaway');
A.setMode('full');await settle();
ok(!A.state.cut&&P('tf').every(pc=>pc.children.some(m=>m.visible)),'all 18 TF coils visible in full mode');
A.setMode('cut');await settle();
ok(P('tf').some(pc=>!pc.children.some(m=>m.visible)),'cutaway opens a wedge in the coils');
document.querySelector('#plasmaSwitch').click();await settle();
ok(!A.state.plasma&&!P('plasma')[0].children[0].visible&&location.hash.includes('plasma=0'),'plasma switch uncovers the divertor and updates link');
document.querySelector('#plasmaSwitch').click();
A.setMode('explode');await settle();
ok(!P('cryostat').some(pc=>pc.children.some(m=>m.visible)),'exploded view leaves the cryostat out');
A.select('cryostat');await settle();
ok(P('cryostat').some(pc=>pc.children.some(m=>m.visible)),'selecting the cryostat brings it back');
A.select(null);A.setMode('cut');await settle();
const cas=P('divertor')[2],before=A.linkOf().split('view=')[1];
A.select('divertor',cas);await settle();
ok(A.linkOf().split('view=')[1]===before,'selection leaves camera unchanged');
[...document.querySelectorAll('#record button.primary')].find(b=>b.textContent==='Inside a PFU').click();await settle();
ok(A.iso.focus===cas&&A.iso.unit===11,'PFU opens in the selected cassette');
ok(['Cooling tube','Swirl tape','Copper interlayer'].every(s=>subs(cas,s).some(m=>m.visible)),'PFU view shows tube, tape and interlayer');
A.setUnit(22);A.keep('Swirl tape');await settle();
const url=A.linkOf();
A.endInspect();await settle();A.applyLink(url);await settle();
ok(A.iso.unit===22&&A.iso.focus===cas&&A.iso.pins.includes('Swirl tape'),'URL restores cassette, PFU and sheet');
// The view frames the opened stretch, not the whole 2 m unit: every layer must be there to click.
{const f=freeRect(),got=new Set();for(let y=f.top;y<f.bottom;y+=5)for(let x=f.left;x<f.right;x+=4){const h=A.pickAt(x,y);if(h)got.add(h.sub)}
ok(['Tungsten monoblocks','Copper interlayer','Cooling tube','Swirl tape'].every(s=>got.has(s)),'the PFU view shows all four layers ('+[...got].join(', ')+')');}
A.back();await settle();
ok(!A.iso.unit&&A.iso.focus===cas,'Esc leaves the PFU at the selected cassette');
A.setApart(true);A.setStep(1);A.setGhost(false);A.setSpread(1.2);A.keep('Tungsten monoblocks');await settle();
ok(A.iso.step===1&&A.iso.apart&&A.linkOf().includes('gap=1.2'),'cassette breakdown preserves spread');
ok(inside(A.screenRectOf('divertor'),freeRect()),'separated cassette fits');
A.endInspect();A.setGhost(true);await settle();
for(const {id} of A.docs.PARTS){
  A.inspect(id,P(id)[0]);await settle();
  const r=A.screenRectOf(id);
  ok(inside(r,freeRect())&&(r.right-r.left)*(r.bottom-r.top)>4000,id+' piece is framed when inspected '+fmt(r));
}
// Pieces at mirrored angles keep their own links.
A.inspect('tf',P('tf').find(p=>p.userData.label==='Coil at −10°'||p.userData.label==='Coil at -10°'));await settle();
const mirror=A.iso.focus,coil=A.linkOf();A.endInspect();A.applyLink(coil);await settle();
ok(mirror&&A.iso.focus===mirror,'a link to the coil at −10° opens that coil, not the one at 10°');
// Every take-apart step takes something off the piece in view.
A.endInspect();A.inspect('cs',P('cs')[0]);A.setApart(true);await settle();
ok(/\/ 1$/.test((A.setStep(1),document.getElementById('stepLbl').textContent)),'a solenoid module has one step, its winding units');
A.endInspect();A.homeView();await settle();
const cam=[A.goal.az,A.goal.el].join();
A.inspect('divertor',cas);A.setUnit(11);await settle();A.endInspect();await settle();
ok([A.goal.az,A.goal.el].join()===cam,'leaving a PFU turns the camera back to the open side');
A.inspect('divertor',cas);A.setUnit(11);await settle();A.setApart(true);A.endInspect();await settle();
ok([A.goal.az,A.goal.el].join()===cam,'so does taking the cassette apart from the PFU view');
// Choosing a closed shell must not shut the cutaway.
A.setMode('cut');A.select('cryostat',P('cryostat')[1]);await settle();
ok(P('cryostat')[1].children.some(m=>m.userData.mode==='front'&&!m.visible),'choosing a cryostat section keeps the cutaway open');
A.select(null);
const box=document.getElementById('search'),finds=q=>{box.value=q;box.oninput();return document.querySelectorAll('#list .ti').length};
for(const q of ['first wall','TF','CS','PFU','Nb-Ti','nb3sn'])ok(finds(q)>0,'search finds "'+q+'"');
ok(finds('zzzz')===0,'search shows nothing for nonsense');finds('');
A.inspect('divertor',cas);await settle();
return out;
