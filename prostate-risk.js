function evaluate(v){
const r={risk:'判定保留',reason:'N・M分類を確認してください',adt:'—',rt:'—',links:[],extra:[],comparison:'—',detail:''};
const gg={'3+3':1,'3+4':2,'4+3':3,'4+4':4,'3+5':4,'5+3':4,'4+5':5,'5+4':5,'5+5':5}[v.gs];
const valid=Number.isFinite(v.psa)&&v.psa>=0&&gg&&/^T(?:1[abc]|2[abc]|3[ab]|4)$/.test(v.t);
const count=valid?[(/^T[34]/.test(v.t)),gg>=4,v.psa>=40].filter(Boolean).length:0;
if(v.m==='M1'){r.risk='遠隔転移あり（M1）';r.reason='限局性リスク分類の対象外';r.adt='全身療法を主体に個別検討';r.rt='初発低転移量などで原発巣照射を検討。緩和照射は別判断。';return r}
if(v.n==='N1'&&v.m==='M0'){r.risk='所属リンパ節転移あり（N1M0）';r.reason='限局性リスク分類の対象外';r.adt='長期ADT（2〜3年が目安）';r.rt='前立腺＋骨盤リンパ節照射を検討';r.links=['pelvis'];r.detail='EAU 2026：適格例ではアビラテロン2年＋長期ADTを推奨。国内適応・保険、肝機能・血圧・K値等を確認。';return r}
if(v.n!=='N0'||v.m!=='M0')return r;
if(!valid){r.reason='PSA・Gleason score・cTを確認してください';return r}
const t3=/^T[34]/.test(v.t),ir=[['T2b','T2c'].includes(v.t),gg===2||gg===3,v.psa>=10&&v.psa<=20].filter(Boolean).length;
const hr=t3||gg>=4||v.psa>20;
if(hr){r.comparison=count>=2?'超高リスク':'高リスク';r.risk='高リスク';r.reason='高リスク条件：'+[t3?'c'+v.t:null,gg>=4?'GG'+gg:null,v.psa>20?'PSA >20':null].filter(Boolean).join('、');
if(['T3b','T4'].includes(v.t)||v.gs.startsWith('5')){r.risk='超高リスク';r.reason=['T3b','T4'].includes(v.t)?'cT3b–4':'Primary pattern 5'}
else if(gg>=4){r.extra.push('high');if(!Number.isInteger(v.hc)||v.hc<1){r.risk='高リスク以上（細分類保留）';r.reason='GG4–5陽性コア数を確認'}else if(v.hc>=5){r.risk='超高リスク';r.reason='GG4–5陽性コア5本以上'}}
r.adt='長期ADT 18〜36カ月';r.rt=r.risk==='超高リスク'?'前立腺・精嚢＋骨盤リンパ節照射を検討':'前立腺・精嚢照射。骨盤照射は節転移リスク等で個別検討';r.links=r.risk==='超高リスク'?['pelvis','local']:['local','pelvis'];
r.detail=count>=2?'STAMPEDE/EAUの治療強化条件（cT3–4、GG4–5、PSA≥40のうち2項目以上）に該当。アビラテロン2年＋長期ADTを検討。国内適応・保険、併存症を確認。':'治療強化のSTAMPEDE条件（N0で3項目中2項目以上）には非該当。国内分類の超高リスクと同義ではない。';return r}
if(ir){if(ir===1&&gg<=2)r.extra.push('inter');if(ir>=2||gg===3||Number.isFinite(v.pct)&&v.pct>=50&&v.pct<=100){r.risk='予後不良中間リスク（UIR）';r.reason='中間リスク因子'+ir+'個、GG'+gg+(v.pct>=50&&v.pct<=100?'、陽性コア50%以上':'');r.adt='短期ADT 4〜6カ月'}else if(Number.isFinite(v.pct)&&v.pct>0&&v.pct<50){r.risk='予後良好中間リスク（FIR）';r.reason='中間リスク因子1個・GG1–2・陽性コア50%未満';r.adt='原則不要（ルーチン併用なし）'}else{r.risk='中間リスク（細分類保留）';r.reason='陽性コア割合を確認';r.adt='FIR：原則不要／UIR：4〜6カ月'}r.comparison=r.risk;r.rt='前立腺・リスクに応じた精嚢照射';r.links=['local'];return r}
r.risk='低リスク';r.comparison='低リスク';r.reason='cT1–2a・GG1・PSA 10未満';if(v.t==='T1c'){r.extra.push('low');const a=Number.isInteger(v.lc)&&v.lc>=1,b=Number.isFinite(v.occ)&&v.occ>0&&v.occ<=100,c=Number.isFinite(v.dens)&&v.dens>=0;if((a&&v.lc>=3)||(b&&v.occ>50)||(c&&v.dens>=0.15))r.reason+='／超低リスク条件を満たさない';else if(a&&b&&c){r.risk='超低リスク';r.reason+='／陽性コア3本未満・最大占拠率50%以下・PSAD 0.15未満'}else r.reason+='／超低リスク条件は未確認'}r.adt='原則不要';r.rt='監視療法を含め治療適応を検討。根治EBRT選択時は局所照射。';r.links=['local'];return r
}
if(typeof module!=='undefined'&&module.exports)module.exports={evaluate};