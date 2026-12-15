/* SI calculations: kN, mm, MPa; elastic modulus input in GPa. */
(function(root){
const Physics = {
 axial({P,d,L,E,nu,limit}) {const A=Math.PI*d*d/4,s=P*1000/A,e=s/(E*1000);return {A,s,e,delta:e*L,lateral:-nu*e,dd:-nu*e*d,valid:Math.abs(s)<=limit};},
 shear({V,a,b,h,G}){const tau=V*1000/(a*b),gamma=tau/G;return {tau,gamma,delta:gamma*h,exact:h*Math.tan(gamma)};},
 joint({P,d,t,b,st,sb,ss,n}){const caps=[st*(b-d)*t/1000,sb*d*t/1000,ss*n*Math.PI*d*d/4000];return {caps,allow:Math.min(...caps),mode:caps.indexOf(Math.min(...caps)),util:P/Math.min(...caps),dmin:Math.sqrt(4000*P/(n*Math.PI*ss))};}
};if(typeof module!=='undefined')module.exports=Physics;else root.Physics=Physics;
})(globalThis);
