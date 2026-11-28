import {preview} from './cron.js';
const $=id=>document.getElementById(id);
function now(){ $('start').value=new Date().toISOString().slice(0,19); }
function run(){
 $('occurrences').replaceChildren();$('error').hidden=true;$('status').textContent='';
 try{
  const result=preview($('expression').value,$('start').value+'Z');
  $('status').textContent=`${result.expression} • Strictly after ${$('start').value.replace('T',' ')} UTC. ${result.complete?'Showing 10 matches.':`Found ${result.results.length} matches through ${result.until.slice(0,19).replace('T',' ')} UTC (eight-year search limit).`}`;
  result.results.forEach((iso,index)=>{const li=document.createElement('li'),number=document.createElement('span'),time=document.createElement('time'),day=document.createElement('small');number.className='number';number.textContent=String(index+1).padStart(2,'0');time.dateTime=iso;time.textContent=iso.slice(0,19).replace('T',' ')+' UTC';day.textContent=new Date(iso).toLocaleDateString('en',{weekday:'long',timeZone:'UTC'});time.append(day);li.append(number,time);$('occurrences').append(li);});
  if(!result.results.length)$('status').textContent+=' No matching dates were found; check the day and month constraints.';
 }catch(e){$('error').textContent=e.message;$('error').hidden=false;$('status').textContent='No preview shown. Correct the expression or UTC start time.';}
}
$('form').onsubmit=e=>{e.preventDefault();run();};$('now').onclick=()=>{now();run();};
for(const button of document.querySelectorAll('[data-example]'))button.onclick=()=>{$('expression').value=button.dataset.example;run();};
for(const id of ['expression','start'])$(id).addEventListener('input',()=>{$('occurrences').replaceChildren();$('error').hidden=true;$('status').textContent='Inputs changed. Choose Preview next 10 to calculate.';});
now();run();
