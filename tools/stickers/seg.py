import cv2, numpy as np, sys, os, json
src, outdir, mode = sys.argv[1], sys.argv[2], sys.argv[3]  # mode: dark|light
os.makedirs(outdir, exist_ok=True)
g = cv2.imread(src, cv2.IMREAD_GRAYSCALE)
H, W = g.shape
if mode == 'dark2':
    blk = (g <= 128).astype(np.uint8)*255
    k=int(sys.argv[4]) if len(sys.argv)>4 else 45
    bgm = cv2.morphologyEx(blk, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
    paper = 255-bgm
    paper = cv2.morphologyEx(paper, cv2.MORPH_OPEN, np.ones((9,9),np.uint8))
elif mode == 'dark':
    paper = (g > 128).astype(np.uint8) * 255
    paper = cv2.morphologyEx(paper, cv2.MORPH_OPEN, np.ones((5,5),np.uint8))
    paper = cv2.morphologyEx(paper, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(sys.argv[4]) if len(sys.argv)>4 else 27,)*2))
else:
    ink = (g < 140).astype(np.uint8) * 255
    # die-cut: grow ink into a sticker silhouette
    paper = cv2.dilate(ink, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(33,33)))
    paper = cv2.morphologyEx(paper, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)))
cs, _ = cv2.findContours(paper, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
items = []
base = os.path.splitext(os.path.basename(src))[0][:12]
for c in cs:
    a = cv2.contourArea(c)
    if a < 6000: continue
    x,y,w,h = cv2.boundingRect(c)
    if a > (0.97 if mode=="light" or os.environ.get("BIG") else 0.35)*W*H: continue
    m = np.zeros_like(g); cv2.drawContours(m,[c],-1,255,-1)
    m = cv2.GaussianBlur(m,(3,3),0)
    crop = g[y:y+h, x:x+w]; mm = m[y:y+h, x:x+w]
    rgba = np.dstack([crop,crop,crop,mm])
    edge = x<=2 or y<=2 or x+w>=W-2 or y+h>=H-2
    name = f"{base}-{len(items):02d}"
    cv2.imwrite(f"{outdir}/{name}.png", rgba)
    items.append(dict(name=name,x=x,y=y,w=w,h=h,area=int(a),edge=edge))
json.dump(items, open(f"{outdir}/{base}.json","w"))
print(base, len(items))
