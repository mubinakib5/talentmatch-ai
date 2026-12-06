export function chunk(text, size=100, overlap=20) {
 const words=String(text).trim().split(/\s+/).filter(Boolean); const out=[];
 for(let i=0;i<words.length;i+=size-overlap){out.push(words.slice(i,i+size).join(' '));if(i+size>=words.length)break;} return out;
}
export function cosine(a,b){if(a.length!==b.length||!a.length)return 0;let dot=0,x=0,y=0;for(let i=0;i<a.length;i++){dot+=a[i]*b[i];x+=a[i]**2;y+=b[i]**2;}return x&&y?dot/Math.sqrt(x*y):0;}
export function rank(query,docs,k=4){return docs.map(d=>({...d,score:cosine(query,d.vector)})).sort((a,b)=>b.score-a.score).slice(0,k);}
