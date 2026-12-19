import cv2, numpy as np, sys, os, json
from PIL import Image
pick = {
 'logo-arch':'cut6/C_arch1-00','arch':'cut6/C_arch2-00','arch-b':'cut6/C_arch3-00','d':'cut6/C_dbig-00','wedge':'cut6/C_quarter-00',
 'check':'cut5/s3_check-00','arrow-diag':'cut5/km1fix-09','arrow-back':'cut5/s3fix-05','arrow-right':'cut5/s3fix-06','arrow-curve':'cut2/km1fix-13',
 'hash':'cut5/km1fix-07','hash-b':'cut5/s3fix-00','bang':'cut5/s3fix-02','c':'cut5/s3fix-01','wave':'cut5/km1fix-05',
 'bracket':'cut5/km1fix-06','bracket-b':'cut5/km1fix-04','swoosh':'cut5/km1fix-08','star':'cut2/s3fix-10','o':'cut2/s3fix-13',
 'ibeam':'cut2/s3fix-11','sq-close':'cut2/s3fix-06','sq-open':'cut2/s3fix-07','bar':'cut2/s3fix-08','squiggle':'cut2/s3fix-14',
 'box-o':'cut2/km1fix-00','colon':'cut3/km1fix-06','kreativne':'cut4/L_kreativne-00','media':'cut4/L_media-01','sig':'cut4/L_sig-00',
}
out = sys.argv[1]; os.makedirs(out, exist_ok=True); meta={}
for name, src in pick.items():
    im = cv2.imread(src+'.png', cv2.IMREAD_UNCHANGED)
    g, a = im[:,:,0], im[:,:,3]
    a = cv2.erode(a, np.ones((11,11),np.uint8)); a = cv2.GaussianBlur(a,(3,3),0)
    ys,xs = np.where(a>10); y0,y1,x0,x1 = ys.min(),ys.max()+1,xs.min(),xs.max()+1
    g,a = g[y0:y1,x0:x1], a[y0:y1,x0:x1]
    # clean ink: keep paper slightly warm, ink deep
    gl = np.clip((g.astype(np.float32)-40)*1.25,0,255).astype(np.uint8)
    rgb = np.dstack([gl, gl, (gl*0.985).astype(np.uint8)])
    s = (1100 if name in ("kreativne","media","sig") else 520)/max(gl.shape)
    img = Image.fromarray(np.dstack([rgb,a]),'RGBA')
    if s<1: img = img.resize((round(img.width*s), round(img.height*s)), Image.LANCZOS)
    img.save(f'{out}/{name}.webp','WEBP',quality=72,method=6)
    meta[name]=[img.width,img.height]
json.dump(meta, open(f'{out}/stickers.json','w'))
print(sum(os.path.getsize(f'{out}/{n}.webp') for n in meta)//1024,'KB total,',len(meta))
