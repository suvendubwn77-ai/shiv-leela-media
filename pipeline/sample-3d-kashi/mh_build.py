import json, numpy as np
V=[];VT=[];faces={}  # group -> list of [(v,vt),...]
grp=None
for line in open('base.obj'):
    if line.startswith('v '): V.append([float(x) for x in line.split()[1:4]])
    elif line.startswith('vt '): VT.append([float(x) for x in line.split()[1:3]])
    elif line.startswith('g '): grp=line.split()[1]
    elif line.startswith('f '):
        fs=[]
        for t in line.split()[1:]:
            p=t.split('/'); fs.append((int(p[0])-1, int(p[1])-1 if len(p)>1 and p[1] else -1))
        faces.setdefault(grp,[]).append(fs)
V=np.array(V)
def target(fn,w):
    for line in open(fn):
        if line[0]=='#' or not line.strip(): continue
        a=line.split(); V[int(a[0])]+=w*np.array([float(x) for x in a[1:4]])
target('universal-male-young-maxmuscle-minweight.target',0.6); target('universal-male-young-maxmuscle-averageweight.target',0.45)
target('male-young-averagemuscle-averageweight-maxheight.target',0.35)
target('male-young-averagemuscle-averageweight-idealproportions.target',0.8)
sk=json.load(open('default.mhskel')); J={k:V[v].mean(0) for k,v in sk['joints'].items()}
names=list(sk['bones']); bi={n:i for i,n in enumerate(names)}
bones=[{'name':n,'parent':sk['bones'][n]['parent'],'head':J[sk['bones'][n]['head']].tolist(),'tail':J[sk['bones'][n]['tail']].tolist()} for n in names]
W=json.load(open('default_weights.mhw'))['weights']
vw=[[] for _ in V]
for b,lst in W.items():
    if b not in bi: continue
    for vi,w in lst: vw[vi].append((w,bi[b]))
def mesh(groups):
    key={};pos=[];uv=[];si=[];sw=[];idx=[]
    for g in groups:
        for f in faces.get(g,[]):
            ids=[]
            for v,t in f:
                k=(v,t)
                if k not in key:
                    key[k]=len(pos); pos.append(V[v].tolist()); uv.append(VT[t] if t>=0 else [0,0])
                    ws=sorted(vw[v],reverse=True)[:4]; s=sum(w for w,_ in ws) or 1
                    ws=ws+[(0,0)]*(4-len(ws)); si.append([b for _,b in ws]); sw.append([w/s for w,_ in ws])
                ids.append(key[k])
            for i in range(1,len(ids)-1): idx+= [ids[0],ids[i],ids[i+1]]
    return dict(pos=np.round(np.array(pos),4).flatten().tolist(),uv=np.round(np.array(uv),5).flatten().tolist(),idx=idx,si=np.array(si).flatten().tolist(),sw=np.round(np.array(sw),4).flatten().tolist())
out=dict(bones=bones,body=mesh(['body']),eyes=mesh(['helper-l-eye','helper-r-eye']),
 lashes=mesh([g for g in faces if 'eyelashes' in g]), teeth=mesh(['helper-upper-teeth','helper-lower-teeth']))
print({k:len(v['idx'])//3 for k,v in out.items() if k!='bones'}, 'height', V[:,1].max()-V[:,1].min())
json.dump(out,open('../sample3d/human.json','w'),separators=(',',':'))
