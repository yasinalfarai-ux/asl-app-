import os
from PIL import Image
logo=Image.open('icon-512.png').convert('RGBA')
dens={'mdpi':(48,108),'hdpi':(72,162),'xhdpi':(96,216),'xxhdpi':(144,324),'xxxhdpi':(192,432)}
base='android/app/src/main/res'
for d,(L,F) in dens.items():
    p=f'{base}/mipmap-{d}'; os.makedirs(p,exist_ok=True)
    bg=Image.new('RGBA',(L,L),(255,255,255,255)); k=int(L*.86); ic=logo.resize((k,k),Image.LANCZOS); bg.paste(ic,((L-k)//2,(L-k)//2),ic)
    bg.convert('RGB').save(f'{p}/ic_launcher.png'); bg.convert('RGB').save(f'{p}/ic_launcher_round.png')
    fg=Image.new('RGBA',(F,F),(0,0,0,0)); k=int(F*.60); ic=logo.resize((k,k),Image.LANCZOS); fg.paste(ic,((F-k)//2,(F-k)//2),ic); fg.save(f'{p}/ic_launcher_foreground.png')
print('icons done')
