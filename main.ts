f=require('fs');[i]=f.readdirSync(p='/input/');k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(`/output/${i.slice(0,-2)}out`,`${f.readFileSync(p+i)}`.split('\n').slice(0,-1).sort((a,b,c=k(a),d=k(b))=>c<d?-1:c>d).join('\n')+'\n')
