/* SCORM 1.2 adapter with local preview fallback. No external service required. */
window.CourseStore=(()=>{
let api=null,active=false,ended=false,failed=false;const started=Date.now(),key='mech305-ch1-v1';
function find(w){for(let i=0;w&&i<50;i++){try{if(w.API)return w.API;if(w.parent===w)break;w=w.parent;}catch{break;}}return null;}
try{api=find(window)||find(window.opener);}catch{}
function call(name,...args){try{const result=api[name](...args);if(result==='false'||result===false)failed=true;return result;}catch{failed=true;return '';}}
if(api){active=String(call('LMSInitialize',''))==='true';if(active){const s=call('LMSGetValue','cmi.core.lesson_status');if(!s||s==='not attempted')call('LMSSetValue','cmi.core.lesson_status','incomplete');}}
function load(){try{const raw=active?call('LMSGetValue','cmi.suspend_data'):localStorage.getItem(key);return raw?JSON.parse(raw):null;}catch{return null;}}
function save(state,finish=false){if(ended)return false;failed=false;let localOK=true;try{localStorage.setItem(key,JSON.stringify(state));}catch{localOK=false;}
if(active){const done=state.reviewed.length===8&&state.best>=80;const set=(k,v)=>call('LMSSetValue',k,String(v));set('cmi.suspend_data',JSON.stringify(state));set('cmi.core.lesson_location',state.page);set('cmi.core.score.min',0);set('cmi.core.score.max',100);if(state.best!==null)set('cmi.core.score.raw',state.best);set('cmi.core.lesson_status',done?'passed':'incomplete');set('cmi.core.exit',done?'':'suspend');const t=Math.floor((Date.now()-started)/1000);set('cmi.core.session_time',String(Math.floor(t/3600)).padStart(4,'0')+':'+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0')+'.00');call('LMSCommit','');if(finish){call('LMSFinish','');ended=true;}return !failed;}
return !api&&localOK;}
return {load,save,mode:active?'LMS connected':api?'LMS connection failed':'Browser practice',get ended(){return ended;}};
})();
