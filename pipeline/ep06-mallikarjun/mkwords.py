import json,sys
T=json.load(open(sys.argv[1]))
S=["Kya aap jaante hain, *Mahadev aur Maa *Parvati ko apne hi *bete se milne ke liye ek *pahaad par basna pada?",
"*Kailash par ek din bada *sawaal utha, *Kartikeya aur *Ganesh mein pehle *vivaah kiska hoga?",
"Mahadev muskuraaye aur bole, jo poori *prithvi ki *parikrama karke pehle lautega, usi ka vivaah pehle hoga.",
"Kartikeya turant apne *mor par savaar hokar *aakaash mein ud chale.",
"Pahaad, saagar, jangal, sab peechhe chhootte gaye.",
"Lekin Ganesh ka vaahan to ek chhota sa *mooshak tha.",
"Ganesh ne haath jode, aur *Mata-pita ke chaaron or *saat baar parikrama ki.",
"Bole, mere liye to mata-pita hi poora *sansaar hain.",
"Mahadev *prasann hue, aur Ganesh ka vivaah *Riddhi aur *Siddhi se ho gaya.",
"Jab Kartikeya laute, to unka *man toot gaya.",
"Vo Kailash chhodkar *dakshin mein *Kraunch parvat par chale gaye.",
"Maa Parvati ka *dil ro pada.",
"Mahadev aur Parvati bete se milne vahaan pahunche, aur vahin *jyotirling bankar bas gaye.",
"Aaj vahi dhaam hai, *Shrishailam ka *Mallikarjun.",
"Kehte hain, *amavasya ko Mahadev, aur *poornima ko Maa Parvati, aaj bhi apne bete se milne aate hain.",
"Agle episode mein, *Kumbhakarna ka beta *Bheem, jisne devtaaon ko *lalkaara.",
"*Bhimashankar ki kahaani.","*Har *Har *Mahadev!"]
W=" ".join(S).split()
assert len(W)==len(T),(len(W),len(T))
words=[]
for i,(w,(s,e)) in enumerate(zip(W,T)):
    em=w.startswith("*"); words.append(dict(w=w.lstrip("*"),s=s,e=e,em=em))
def punct(w): return w[-1:] in ".,?!"
chunks=[];cur=[]
for i,w in enumerate(words):
    cur.append(i)
    if (punct(w["w"]) and len(cur)>=3) or len(cur)>=7 or w["w"][-1:] in ".?!": chunks.append(cur);cur=[];continue
    j=i+1
    while j<len(words) and not punct(words[j]["w"]): j+=1
    if len(cur)>=4 and len(cur)+(j-i)>7: chunks.append(cur);cur=[]
if cur: chunks.append(cur)
st=lambda i: words[i]["s"]
CUES=dict(hook=0,kailash=st(21),shivaClose=st(36),takeoff=st(53),flight=st(64),ganeshMouse=st(71),circle=st(81),wedding=st(103),**{"return":st(116)},leave=st(124),parvatiCry=st(134),arrive=st(140),linga=st(149),moon=st(163),bhima=84.0,purnima=st(168))
open(sys.argv[2],"w").write("window.WORDS="+json.dumps(words,ensure_ascii=False)+";\nwindow.CHUNKS="+json.dumps(chunks)+";\nwindow.CUES="+json.dumps(CUES)+";\nwindow.DUR=95.0;\n")
print(CUES)
for c in chunks: print(" ".join(words[i]["w"] for i in c))
