import re, json, os, base64, html
SRC='/mnt/user-data/uploads/a9d08c16-sprint-3.html'
OUT='/home/claude/ext'
s=open(SRC,encoding='utf-8').read()
scripts=[]
def keep(m):
    scripts.append((m.group(1),m.group(2))); return '<SCRIPT n="%d"/>'%(len(scripts)-1)
stripped=re.sub(r'<script\b([^>]*)>(.*?)</script>',keep,s,flags=re.S)
head=stripped[:stripped.find('<body>')]
head_styles=re.findall(r'<style\b[^>]*>(.*?)</style>',head,re.S)
print('head styles',len(head_styles),[len(x) for x in head_styles])
os.makedirs(OUT+'/vendor',exist_ok=True); os.makedirs(OUT+'/modules',exist_ok=True)
open(OUT+'/head.css','w').write('\n'.join(head_styles))
# big bootstrap script
big=scripts[2][1]
dec=json.JSONDecoder()
def var(name):
    i=big.find('var %s='%name); 
    if i<0:
        i=big.find(' %s='%name)
        v,_=dec.raw_decode(big,i+len(name)+2); return v
    v,_=dec.raw_decode(big,i+len(name)+5); return v
PAGESRC=var('PAGESRC'); MODS=var('MODS'); SHELL=var('SHELL')
i=big.find('ASSETS='); ASSETS,_=dec.raw_decode(big,i+7)
PH=var('PH')
def split_dc(src):
    o=re.search(r'<x-dc(?:\s[^>]*)?>',src); c=src.rfind('</x-dc>')
    tpl=src[o.end():c]
    m=re.search(r'<script\b([^>]*\bdata-dc-script\b[^>]*)>(.*?)</script>',src[c:],re.S)
    js=m.group(2) if m else ''
    props=None
    if m:
        pm=re.search(r'data-props="([^"]*)"',m.group(1))
        if pm: props=json.loads(html.unescape(pm.group(1)))
    return tpl,js,props
tpl,js,props=split_dc(PAGESRC)
# root logic from document script 20 (data-dc-script)
r20=[x for x in scripts if 'data-dc-script' in x[0]]
assert len(r20)==1
pm=re.search(r'data-props="([^"]*)"',r20[0][0]); rprops=json.loads(html.unescape(pm.group(1)))
print('root js same as PAGESRC js:', js.strip()==r20[0][1].strip(), 'preview' , '$preview' in rprops)
os.makedirs(OUT+'/modules/sprint-3',exist_ok=True)
open(OUT+'/modules/sprint-3/template.html','w').write(tpl)
open(OUT+'/modules/sprint-3/logic.js','w').write(r20[0][1])
json.dump(rprops,open(OUT+'/modules/sprint-3/props.json','w'),ensure_ascii=False,indent=1)
for k,v in MODS.items():
    name=k[2:].replace('.dc.html','')
    t,j,p=split_dc(v)
    os.makedirs(OUT+'/modules/'+name,exist_ok=True)
    open(OUT+'/modules/%s/template.html'%name,'w').write(t)
    open(OUT+'/modules/%s/logic.js'%name,'w').write(j)
    if p: json.dump(p,open(OUT+'/modules/%s/props.json'%name,'w'),ensure_ascii=False,indent=1)
open(OUT+'/vendor/ub-v3-shell-glass.js','w').write(SHELL)
names={3:'ub-boot',5:'ds-bundle',6:'desc-tooltip',7:'a11y-kit',8:'table-toolbar',9:'toast-kit',10:'drawer-spacing',11:'title-scale',12:'tag-scale',13:'merchant-catalog',14:'ub-v2-shell',15:'i18n-vi',16:'proto-data',17:'ub-shell',18:'ds-thu-tao-tenant'}
order=[]
for idx,n in names.items():
    open(OUT+'/vendor/%s.js'%n,'w').write(scripts[idx][1]); order.append(n)
json.dump(order,open(OUT+'/vendor/order.json','w'))
print('script19',scripts[19][1][:80])
# assets
os.makedirs(OUT+'/public/assets',exist_ok=True)
for p,(mime,b64) in ASSETS.items():
    fp=OUT+'/public/'+p; os.makedirs(os.path.dirname(fp),exist_ok=True)
    open(fp,'wb').write(base64.b64decode(b64))
os.makedirs(OUT+'/public/icons/phosphor',exist_ok=True)
for n,u in PH.items():
    b=u.split(',',1)[1]; open(OUT+'/public/icons/phosphor/%s.svg'%n,'wb').write(base64.b64decode(b))
print('assets',len(ASSETS),'icons',len(PH))
print('mods',list(MODS))
