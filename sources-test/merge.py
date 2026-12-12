import sys,json
sys.path.insert(0,'/tmp/diag'); import items, items2
P={}
for lv in items.P:
    slots=[]
    for i,s in enumerate(items.P[lv]):
        allv=list(s)+list(items2.X[lv][i])
        assert all(v[0]==allv[0][0] for v in allv),(lv,i,[v[0] for v in allv])
        for v in allv:
            assert len(v[2])==4 and len(set(v[2]))==4,v
            assert v[1]=="" or "___" in v[1] or v[1].startswith("Dans"),v
        stems=[v[1]+v[2][0] for v in allv]; assert len(set(stems))==len(stems),(lv,i)
        slots.append([dict(id=f"{lv}-{i}-{k}",m=v[0],t=v[1],o=v[2],e=v[3]) for k,v in enumerate(allv)])
    P[lv]=slots
data={"paliers":["A1","A2","B1","B2","C1"],"P":P,"auto":[dict(n=a,d=b) for a,b in items.AUTO]}
J=json.dumps(data,ensure_ascii=False).replace('</','<\\/')
p='/home/user/parcours/diagnostic.html';s=open(p).read()
a=s.index('const D=');b=s.index(';\nconst PAL=')
s=s[:a]+'const D='+J+s[b:]
old='S.questions=shuffle(D.P[lv].map(cases=>cases[Math.floor(Math.random()*cases.length)]));'
if old in s:
    s=s.replace(old,'''const vus=new Set((window.STOCK&&STOCK.get("ga-vus"))||[]);
  S.questions=shuffle(D.P[lv].map(cases=>{let c=cases.filter(x=>!vus.has(x.id));if(!c.length)c=cases;return c[Math.floor(Math.random()*c.length)]}));''')
old2='  const ok=ecrire(res);\n  resultats'
assert old2 in s
s=s.replace(old2,'''  const ok=ecrire(res);
  /* Questions déjà vues par ce profil : on les évite au prochain passage (une case dont toutes les versions ont été vues repart de zéro) */
  if(window.STOCK){const vus=new Set(STOCK.get("ga-vus")||[]);S.reponses.forEach(r=>vus.add(r.id));
    D.paliers.forEach(lv=>D.P[lv].forEach(cases=>{if(cases.every(x=>vus.has(x.id)))cases.forEach(x=>{if(!S.reponses.some(r=>r.id===x.id))vus.delete(x.id)})}));
    STOCK.set("ga-vus",[...vus])}
  resultats''')
s=s.replace('S.reponses.push({palier:PAL[S.pal],m:q.m,','S.reponses.push({id:q.id,palier:PAL[S.pal],m:q.m,')
s=s.replace('<li><b>12 questions par palier</b>, une à la fois','<li><b>12 questions par palier</b>, tirées parmi cinq versions de chaque question (les questions déjà vues sont évitées quand vous repassez le test), une à la fois')
open(p,'w').write(s)
print(sum(len(c) for lv in P for c in P[lv]))
p='/home/user/parcours/shared/stockage.js';t=open(p).read()
t=t.replace('var PAR_PROFIL = ["ga-diagnostic", "ga-progression", "ga-affichage"];','var PAR_PROFIL = ["ga-diagnostic", "ga-progression", "ga-affichage", "ga-vus"];')
open(p,'w').write(t)
