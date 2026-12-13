(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FitLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function limits(nominal,upper,lower){
  const N=num(nominal,'المقاس الاسمي'),U=num(upper,'الانحراف العلوي'),L=num(lower,'الانحراف السفلي');
  if(N<=0)throw Error('المقاس الاسمي يجب أن يكون أكبر من صفر.');
  if(U<L)throw Error('الانحراف العلوي يجب أن يكون أكبر من السفلي.');
  const hi=N+U,lo=N+L;
  return {high:hi,low:lo,tolerance:U-L};
}
function fit(holeHigh,holeLow,shaftHigh,shaftLow){
  const HH=num(holeHigh,'الحد الأعلى للفتحة'),HL=num(holeLow,'الحد الأدنى للفتحة'),SH=num(shaftHigh,'الحد الأعلى للعمود'),SL=num(shaftLow,'الحد الأدنى للعمود');
  if(HL>HH)throw Error('الحد الأدنى للفتحة يجب ألا يزيد على الأعلى.');
  if(SL>SH)throw Error('الحد الأدنى للعمود يجب ألا يزيد على الأعلى.');
  if(HH<=0||SH<=0)throw Error('أبعاد الفتحة والعمود يجب أن تكون أكبر من صفر.');
  const maxClearance=HH-SL,minClearance=HL-SH;
  const kind=minClearance>=0?'clearance':maxClearance<=0?'interference':'transition';
  return {maxClearance,minClearance,kind,maxInterference:maxClearance<=0?-maxClearance:0,minInterference:minClearance<=0?-minClearance:0};
}
function stack(raw){
  const lines=String(raw).split('\n').map(l=>l.trim()).filter(Boolean);
  if(lines.length<2)throw Error('أدخل بُعدين على الأقل، كل بُعد في سطر: المقاس ثم التفاوت.');
  let nominal=0,tolerance=0;
  lines.forEach((line,i)=>{
    const tok=line.replace(/[\u060c;]/g,' ').split(/\s+/).filter(Boolean);
    if(tok.length!==2)throw Error('السطر '+(i+1)+': اكتب المقاس ثم التفاوت، رقمين فقط.');
    const v=num(tok[0],'المقاس'),t=num(tok[1],'التفاوت');
    if(v<=0)throw Error('السطر '+(i+1)+': المقاس يجب أن يكون أكبر من صفر.');
    if(t<0)throw Error('السطر '+(i+1)+': التفاوت لا يكون سالبًا.');
    nominal+=v;tolerance+=t;
  });
  return {nominal,tolerance,high:nominal+tolerance,low:nominal-tolerance,count:lines.length};
}
return {limits,fit,stack,fmt};
}));
