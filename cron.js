const SPECS=[['minute',0,59],['hour',0,23],['day of month',1,31],['month',1,12],['day of week',0,7]];
export const HORIZON_YEARS=8;
function field(source,[name,min,max]){
 const values=new Set();
 for(const part of source.split(',')){
  const match=/^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/.exec(part);
  if(!match)throw Error(`Invalid ${name} field: use numbers, *, lists, ranges, or steps on * and ranges.`);
  const [base,stepText]=[match[1],match[2]];
  if(stepText&&base!=='*'&&!base.includes('-'))throw Error(`${name}: steps require * or a range, for example */5 or 10-30/5.`);
  const step=stepText===undefined?1:Number(stepText);
  if(!Number.isSafeInteger(step)||step<1||step>max-min+1)throw Error(`${name}: step must be from 1 to ${max-min+1}.`);
  const bounds=base==='*'?[min,max]:base.includes('-')?base.split('-').map(Number):[Number(base),Number(base)];
  const [start,end]=bounds;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<min||end>max||start>end)throw Error(`${name}: values must be ${min}–${max}, with ranges in ascending order.`);
  for(let value=start;value<=end;value+=step)values.add(name==='day of week'&&value===7?0:value);
 }
 return {source,values:[...values].sort((a,b)=>a-b),wildcard:source.startsWith('*')};
}
export function parseCron(source){
 if(typeof source!=='string'||source.length>200)throw Error('Enter a cron expression up to 200 characters.');
 const parts=source.trim().split(/\s+/);
 if(parts.length!==5)throw Error('Use exactly five fields: minute hour day-of-month month day-of-week.');
 return {expression:parts.join(' '),fields:parts.map((part,i)=>field(part,SPECS[i]))};
}
export function parseUTC(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?Z$/.test(value))throw Error('Use a valid UTC date and time (YYYY-MM-DDTHH:mm:ssZ).');
 const normalized=value.length===17?value.slice(0,-1)+':00Z':value;
 const date=new Date(normalized);
 if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,19)+'Z'!==normalized||date.getUTCFullYear()<1970||date.getUTCFullYear()>9990)throw Error('Start date must be a real UTC calendar date from 1970 through 9990.');
 return date;
}
export function dayMatches(date,cron){
 const [, ,dom,,dow]=cron.fields;
 const a=dom.values.includes(date.getUTCDate()),b=dow.values.includes(date.getUTCDay());
 return dom.wildcard||dow.wildcard?a&&b:a||b;
}
export function preview(source,start,count=10){
 const cron=parseCron(source),after=parseUTC(start);
 if(!Number.isInteger(count)||count<1||count>50)throw Error('Preview count must be 1–50.');
 const limit=new Date(after);limit.setUTCFullYear(limit.getUTCFullYear()+HORIZON_YEARS);
 const day=new Date(after);day.setUTCHours(0,0,0,0);
 const results=[];
 for(;day<=limit;day.setUTCDate(day.getUTCDate()+1)){
  if(!cron.fields[3].values.includes(day.getUTCMonth()+1)||!dayMatches(day,cron))continue;
  for(const hour of cron.fields[1].values)for(const minute of cron.fields[0].values){
   const candidate=new Date(day);candidate.setUTCHours(hour,minute,0,0);
   if(candidate>after&&candidate<=limit){results.push(candidate.toISOString());if(results.length===count)return {expression:cron.expression,results,until:limit.toISOString(),complete:true};}
  }
 }
 return {expression:cron.expression,results,until:limit.toISOString(),complete:false};
}
