import json
T=[(0.0, 0.52), (0.56, 0.8), (0.88, 0.96), (1.04, 1.44), (1.68, 1.84), (1.92, 2.24), (2.28, 2.88), (2.96, 3.32), (3.36, 3.76), (3.84, 4.08), (4.4, 4.96), (5.44, 5.6), (5.68, 5.84), (6.08, 6.32), (6.4, 6.8), (7.44, 7.68), (7.76, 8.0), (8.32, 8.64), (8.72, 8.96), (9.12, 9.44), (9.52, 9.76), (9.84, 9.92), (10.0, 10.24), (10.28, 11.2), (11.28, 11.6), (11.68, 11.84), (11.92, 12.28), (12.32, 12.44), (12.48, 13.2), (13.24, 13.6), (13.68, 14.0), (14.08, 14.32), (14.36, 14.48), (14.56, 14.8), (15.36, 15.76), (15.8, 16.8), (16.827, 16.96), (17.12, 17.36), (17.52, 17.84), (17.92, 18.32), (18.36, 18.64), (18.72, 18.96), (19.36, 19.84), (19.92, 20.16), (20.2, 20.52), (20.56, 21.0), (21.28, 21.52), (21.6, 22.0), (22.08, 22.4), (22.56, 22.72), (22.76, 23.12), (23.44, 23.76), (23.84, 24.08), (24.16, 24.88), (24.92, 25.12), (25.2, 25.28), (25.44, 25.76), (25.84, 26.32), (26.88, 27.28), (27.36, 27.44), (27.52, 28.24), (28.32, 28.64), (28.72, 28.88), (28.96, 29.28), (29.36, 29.52), (29.6, 29.96), (30.0, 30.8), (30.84, 30.96), (31.12, 31.36), (31.44, 31.76), (31.84, 32.0), (32.16, 32.56), (32.72, 32.88), (32.96, 33.28), (33.68, 33.84), (33.92, 34.56), (34.64, 34.72), (34.8, 35.52), (35.6, 35.92), (36.0, 36.24), (36.28, 36.36), (36.4, 37.12), (37.2, 37.68), (37.76, 38.08), (38.16, 38.8), (39.28, 39.44), (39.52, 39.68), (39.76, 40.24), (40.32, 40.8), (40.96, 41.6), (41.64, 41.92), (42.0, 42.32), (42.8, 43.12), (43.2, 43.28), (43.44, 43.84), (43.92, 44.72), (44.747, 45.12), (45.16, 45.44), (45.52, 45.84), (45.92, 46.08), (46.32, 46.4), (46.44, 46.56), (46.72, 47.12), (47.2, 47.52), (47.56, 47.64), (47.68, 48.24), (48.48, 48.72), (48.8, 48.96), (49.04, 49.44), (49.52, 49.84), (50.24, 50.4), (50.48, 50.88), (51.12, 51.44), (51.52, 52.16), (52.2, 52.56), (52.88, 53.04), (53.12, 53.44), (53.52, 53.68), (53.76, 54.16), (54.24, 54.48), (54.56, 55.08), (55.36, 55.68), (55.72, 56.12), (56.16, 56.4), (56.48, 56.72), (57.12, 57.44), (57.52, 57.68), (57.76, 58.16), (58.24, 58.56), (58.72, 59.36), (59.4, 59.48), (59.52, 59.76), (59.84, 60.16), (60.56, 60.8), (60.88, 61.04), (61.12, 61.24), (61.28, 62.08), (62.2, 62.44), (62.48, 62.56), (62.64, 62.88), (62.96, 63.64), (63.92, 64.48), (64.56, 64.88), (64.96, 65.28), (65.36, 65.68), (66.08, 66.24), (66.32, 66.56), (66.64, 66.96), (67.04, 67.2), (67.28, 67.44), (67.52, 67.76), (67.84, 68.4), (68.48, 68.72), (68.88, 69.12), (69.36, 70.16), (70.24, 70.64), (70.72, 71.28), (71.36, 71.48), (71.52, 71.84), (72.48, 72.72), (72.8, 73.28), (73.36, 73.92), (74.0, 74.96), (75.36, 75.52), (75.56, 75.68), (75.76, 76.08), (76.32, 76.64), (76.72, 77.04), (77.12, 77.4), (77.44, 77.6), (77.64, 78.0), (78.16, 78.48), (78.56, 78.64), (78.72, 79.52), (79.6, 79.76), (79.92, 80.16), (80.24, 81.36)]
W="""*Narmada nadi ke beech ek dweep hai... jiska aakaar hai *Om. Par ye bana *kaise?
Ek baar *Narad muni *Vindhya parvat ke paas pahunche. Vindhya ne *ghamand se kaha... "Mere paas sab kuchh hai."
Narad muskuraaye... "Par *Meru parvat tumse *ooncha hai. Devta vahin rehte hain."
Ye sunkar Vindhya *jal utha. Usne thaan liya... Shiv ko *prasann karoonga.
Narmada ke kinaare, Vindhya ne mitti ka *Shivling banaaya... aur *chhah mahine tak kathor *tap kiya.
Na khaana, na paani... bas ek hi jaap. *Om *Namah *Shivaya.
Tap se prasann hokar *Mahadev prakat hue. Vindhya ne *vardaan maanga... "Mujhe itna *badhne do ki main sabse ooncha ho jaaoon."
Shiv ne vardaan diya. Par Vindhya *badhta gaya... itna ki *suraj ka raasta rukne laga.
Tab *Agastya muni aaye. Vindhya ne *jhukkar pranaam kiya... aur muni bole, "Jab tak main lautoon, aise hi *jhuke rehna." Agastya *kabhi laute nahin.
Aur jahan Vindhya ne tap kiya tha, vahan Shiv *Omkareshwar bankar viraajmaan ho gaye.
Agle episode mein... *Mallikarjun. Jab ek *maa apne roothe bete se milne pahaad par gayi. *Har *Har *Mahadev!""".split()
assert len(W)==len(T),(len(W),len(T))
words=[]
for i,(w,(s,e)) in enumerate(zip(W,T)):
    em=w.startswith("*"); w=w.lstrip("*")
    words.append(dict(w=w,s=s,e=e,em=em,i=i))
def punct(w): return w.rstrip('"')[-1:] in ".,?!" or w.endswith("...")
chunks=[];cur=[]
for i,w in enumerate(words):
    cur.append(i)
    if punct(w["w"]) or len(cur)>=7:
        chunks.append(cur);cur=[];continue
    # look ahead: distance to next punctuation
    j=i+1
    while j<len(words) and not punct(words[j]["w"]): j+=1
    if len(cur)>=4 and len(cur)+(j-i)>7: chunks.append(cur);cur=[]
if cur: chunks.append(cur)
open("words.js","w").write("window.WORDS="+json.dumps(words,ensure_ascii=False)+";\nwindow.CHUNKS="+json.dumps(chunks)+";\n")
for c in chunks: print(" ".join(words[i]["w"] for i in c))
