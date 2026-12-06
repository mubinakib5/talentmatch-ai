import {chunk,rank} from './engine.js';
import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';
import config from './dataset.js';
env.allowLocalModels=false;
let modelPromise;let documents=config.samples.map(([title,text])=>({title,text}));const $=id=>document.getElementById(id);
function renderDocs(){ $('docs').replaceChildren(...documents.map(d=>{let el=document.createElement('div');el.className='item';let title=document.createElement('strong');title.textContent=d.title;let sub=document.createElement('small');sub.textContent=d.text.slice(0,125)+'…';el.append(title,sub);return el;}));$('count').textContent=documents.length+' sources';}
renderDocs();
for(const s of config.suggestions){let b=document.createElement('button');b.type='button';b.className='chip';b.textContent=s;b.onclick=()=>{$('query').value=s;$('query').focus();};$('suggestions').append(b);}
$('add').onclick=()=>{let text=$('source').value.trim(),title=$('title').value.trim();if(!text||!title||documents.length>=15){$('status').textContent='Enter a title and text; maximum 15 sources.';return;}documents.push({title:title.slice(0,180),text:text.slice(0,12000)});$('source').value='';$('title').value='';renderDocs();};
$('reset').onclick=()=>{documents=config.samples.map(([title,text])=>({title,text}));renderDocs();$('results').replaceChildren();$('answer').textContent='Your AI-generated response will appear here.';};
$('form').onsubmit=async e=>{e.preventDefault();const query=$('query').value.trim();if(!query)return;$('run').disabled=true;$('results').replaceChildren();$('answer').textContent='Working on your request…';try{
 $('status').textContent='Loading MiniLM embedding model (first run may take a minute)…';
 modelPromise??=pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2').catch(e=>{modelPromise=null;throw e;});
 const embed=await modelPromise;$('status').textContent='Encoding text and searching vector space…';
 const passages=documents.flatMap(d=>chunk(d.text).map(text=>({title:d.title,text}))).slice(0,120);
 const vector=async x=>Array.from((await embed(x,{pooling:'mean',normalize:true})).data);
 const q=await vector(query);for(const p of passages)p.vector=await vector(p.text);
 const results=rank(q,passages);for(const [i,r] of results.entries()){const el=document.createElement('div');el.className='item';const t=document.createElement('strong');t.textContent='['+(i+1)+'] '+r.title;const s=document.createElement('small');s.textContent=r.text+' · cosine '+r.score.toFixed(3);const meter=document.createElement('div');meter.className='meter';const bar=document.createElement('i');bar.style.width=Math.max(0,Math.min(100,r.score*100))+'%';meter.append(bar);el.append(t,s,meter);$('results').append(el);}
 $('status').textContent='Generating a grounded answer with Groq…';const response=await fetch('/api/answer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query,sources:results.map(({title,text})=>({title,text}))})});const data=await response.json();$('answer').textContent=data.answer||data.error||'No answer returned.';$('status').textContent=response.ok?'Complete · evidence retrieved':'Retrieval complete · AI unavailable';
 }catch(e){$('answer').textContent='Unable to complete request. Check your connection and try again.';$('status').textContent='Request failed';}finally{$('run').disabled=false;}};
