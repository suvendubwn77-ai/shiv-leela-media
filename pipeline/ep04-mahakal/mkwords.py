import json
T=[(0,0.56),(0.64,0.8),(0.88,1.2),(1.28,2.24),(2.32,2.44),(2.48,2.8),(2.84,2.96),(3.04,3.44),(3.84,4.32),(4.4,5.28),(5.76,5.92),(6,6.4),(7.04,7.68),(7.72,8.08),(8.16,8.44),(8.48,8.88),(9.12,9.68),(9.76,10),(10.08,10.16),(10.24,10.72),(10.76,11.04),(11.12,11.84),(11.92,12.24),(12.32,12.56),(12.72,13.04),(13.44,13.76),(13.84,14.12),(14.16,14.32),(14.4,14.72),(14.8,15.2),(15.28,15.6),(15.68,15.92),(16,16.72),(16.76,16.96),(17.04,17.36),(17.84,18.24),(18.32,18.56),(18.64,18.8),(18.96,19.2),(19.24,19.52),(19.6,20.32),(20.4,20.72),(20.8,20.96),(21,21.44),(21.493,21.84),(22.16,22.4),(22.44,23.04),(23.12,23.24),(23.28,23.44),(23.52,24.24),(24.28,24.72),(24.76,25.12),(25.2,25.36),(25.44,25.76),(25.84,26.24),(26.4,26.64),(26.72,27.68),(27.707,28),(28.16,28.32),(28.4,29.2),(29.28,29.6),(29.76,30),(30.04,30.24),(30.32,30.44),(30.48,30.96),(31.6,31.76),(31.84,32.32),(32.48,32.68),(32.72,33.12),(33.6,34),(34.08,34.24),(34.32,34.88),(34.92,35.04),(35.2,35.36),(35.44,35.6),(35.76,36),(36.08,36.36),(36.4,37.2),(37.28,37.64),(37.68,37.84),(37.92,38.24),(38.32,38.48),(38.56,38.96),(39,39.92),(40,40.32),(40.4,40.64),(40.68,40.96),(41,41.36),(41.44,42.16),(42.24,42.8),(42.88,43.28),(43.32,43.44),(43.52,44.24),(44.32,44.64),(44.68,44.8),(44.88,45.2),(45.24,45.52),(46,46.96),(47.44,48),(48.08,48.32),(48.4,48.64),(48.68,49.12),(49.2,49.44),(49.84,50.24),(50.4,50.68),(50.72,51.04),(51.12,51.24),(51.28,51.6),(52.08,52.64),(52.68,52.8),(52.96,53.44),(53.52,54.16),(54.2,54.56),(55.12,55.44),(55.52,55.76),(55.84,55.947),(55.973,56.08),(56.16,56.32),(56.4,57.08),(57.36,57.52),(57.6,57.92),(58.32,58.72),(58.8,59.4),(59.44,59.84),(60.16,60.8),(60.88,60.96),(61.04,61.28),(61.92,63.28),(63.32,63.44),(63.68,64),(64.08,64.2),(64.24,64.48),(64.56,64.8),(64.88,65.68),(65.76,66),(66.08,66.32),(66.64,67.12),(67.2,67.36),(67.44,68),(68.08,68.24),(68.4,68.68),(68.72,68.96),(69.04,69.32),(69.36,70.08),(70.16,70.44),(70.48,70.96),(71.04,71.68),(71.76,72.88),(73.28,73.6),(73.68,74.08),(74.16,74.24),(74.32,74.64),(75.04,75.36),(75.44,75.6),(75.68,76.08),(76.16,76.32),(76.48,76.8),(76.88,77.6),(77.68,77.92),(78.08,78.32),(78.4,79.52)]
W="""*Ujjain ki dharti *phati... aur usmein se nikle swayam *Mahakal. Par *kyun?
Prachin *Avanti nagri mein *Vedpriya naam ke brahman rehte the. Unke *chaar putra roz mitti ka *Shivling banakar pooja karte the.
Usi samay *Dooshan naam ka ek *asur aaya. Brahma se *vardaan paakar vo *ahankaari ho gaya tha.
Usne Avanti par *hamla kiya aur garja... "Pooja *band karo, varna sab *nasht kar doonga!"
Par brahman *dare *nahin. Aankhen band keen, aur *Shiv ka *dhyaan karte rahe.
Jaise hi Dooshan ne *hathiyaar uthaaya... Dharti mein ek gaddha *phata. *Bhayanak garjana ke saath, usmein se prakat hue *Mahakal.
*Mahadev ki ek *hunkaar se Dooshan vahin *bhasm ho gaya.
Brahmanon ne prarthna ki... *"Prabhu, yahin *sada ke liye bas jaiye." Aur Shiv vahin *Jyotirling bankar viraajmaan ho gaye. *Mahakal... jo *Kaal ke bhi *Kaal hain.
Aaj bhi Ujjain mein Mahakal ki *bhasm *aarti hoti hai.
Agle episode mein... *Omkareshwar. Jahan *Narmada ke beech *Om ke aakaar ka dweep hai. *Har *Har *Mahadev!""".split()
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
