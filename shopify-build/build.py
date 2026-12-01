import os, re, shutil, json, zipfile
SRC='/home/claude/mango-jack-wireframe'; OUT='/home/claude/mj-theme'
NETLIFY='https://mango-jack-staging-site.netlify.app/'
shutil.rmtree(OUT, ignore_errors=True)
for d in ['layout','templates','templates/customers','sections','snippets','assets','config','locales']: os.makedirs(f'{OUT}/{d}')

# ---------- assets (flat) ----------
def flat(rel):  # assets/products/x.jpg -> p-x.jpg
    rel=rel[len('assets/'):]
    if rel.startswith('products/'): return 'p-'+rel[9:]
    if rel.startswith('looks/'): return 'l-'+rel[6:]
    if rel.startswith('film/'): return rel[5:]
    return rel
for root,_,files in os.walk(f'{SRC}/assets'):
    for f in files:
        rel=os.path.relpath(os.path.join(root,f),SRC)
        if f.endswith('.mp4') or rel.startswith('assets/ref/') or f=='site.js': continue
        shutil.copy(os.path.join(root,f), f'{OUT}/assets/'+flat(rel))

FILM='assets/film/mango-jack-film.mp4'
def js_paths(code):
    code=re.sub(r'''([:,\[(])(["'])(assets/)''', r'\1 \2\3', code)
    code=code.replace(f"'{FILM}'",f"'{NETLIFY}{FILM}'").replace(FILM, NETLIFY+FILM)
    code=re.sub(r'''(?<=[:,\[(]\s)(["'])(assets/[\w./\-]+?\.(?:jpg|png|jpeg|webp))\1''', lambda m:f"(MJ_A+{m.group(1)}{flat(m.group(2))}{m.group(1)})", code)
    code=re.sub(r'''(?<![\w/:])(assets/[\w./\-]+?\.(?:jpg|png|jpeg|webp))''', lambda m:'${MJ_A}'+flat(m.group(1)), code)
    return code
def html_paths(h):
    h=h.replace(FILM, NETLIFY+FILM)
    return re.sub(r'''(?<![\w/:])(assets/[\w./\-]+?\.(?:jpg|png|jpeg|webp))''', lambda m:"{{ '%s' | asset_url }}"%flat(m.group(1)), h)
def links(s, in_js=False):
    s=re.sub(r'product\.html#\$\{([^}]+)\}', (r'${purl(\1)}' if in_js=='site' else r'${MJ.purl(\1)}'), s)
    s=s.replace("shop.html#","/collections/all#").replace("shop.html","/collections/all")
    s=s.replace("about.html","/pages/our-story").replace("contact.html","/pages/contact").replace('href="index.html"','href="/"')
    s=s.replace(' (Draft)','')
    return s

# ---------- site.js ----------
js=open(f'{SRC}/assets/site.js').read()
MAP={'murray-cod-fresh-tee':'murray-cod-fresh-tee','sand-whiting-tee':'sand-whiting-ghost-tee-1','mangrove-jack-tee':'mangrove-jack-assassin-tee',
 'broadwater-cord-short-beige':'mj-broadwater-cord-short','broadwater-cord-short-navy':'mj-broadwater-cord-short','broadwater-cord-short-salmon':'mj-broadwater-cord-short',
 'dad-cap-beige':'mj-beige-dad-cap','dad-cap-sky-blue':'mj-sky-blue-dad-cap','dad-cap-navy':'mj-navy-dad-cap',
 'tournament-button-up-ripstop-navy':'mj-tournament-button-up-ripstop','tournament-button-up-ripstop-beige':'mj-tournament-button-up-ripstop','tournament-button-up-cotton-white':'mj-tournament-button-up-cotton','tournament-button-up-cotton-navy':'mj-tournament-button-up-cotton',
 'gold-outline-ls-sun-shirt':'mj-gold-outline-ls-sun-shirt','ruby-outline-ls-sun-shirt':'mj-ruby-outline-ls-sun-shirt',
 'outline-logo-regfit-tee-white':'mj-outline-logo-regfit-tee','outline-logo-regfit-tee-navy':'mj-outline-logo-regfit-tee','marlin-compass-oversize-tee-white':'marlin-compass-oversize-tee','marlin-compass-oversize-tee-navy':'marlin-compass-oversize-tee','ladies-cap-pink':'mj-ladies-pink-cap','ladies-cap-white':'mj-ladies-white-cap','kids-crabby-tee':'mj-crabby-kids-tee','kids-gold-outline-tee':'mj-kids-gold-outline-tee','kids-ruby-bubble-tee':'mj-kids-ruby-bubble-tee','kids-ruby-bubble-rashie':'mj-kids-ruby-bubble-rashie','kids-crabby-rashie':'mj-crabby-kids-rashie',
 'protect-flex-game-boat-hoodie':'mj-protect-flex-game-boat-hoodie','kids-crabby-ls-sun-shirt':'mj-kids-crabby-ls-sun-shirt'}
json.dump(MAP, open('/home/claude/mj-theme-build/map.json','w'), indent=1)
merge = r'''
  // ---- Shopify live data: price, stock and variant ids by handle ----
  const MJ_HANDLE = %s;
  const SIZE_NORM = { Small: 'S', Medium: 'M', Large: 'L', 'Extra Large': 'XL' };
  const SHOP = window.MJ_SHOP || {};
  const VARIANTS = {};
  for (let i = PRODUCTS.length - 1; i >= 0; i--) {
    const p = PRODUCTS[i]; const s = SHOP[MJ_HANDLE[p.id]];
    if (!s) { PRODUCTS.splice(i, 1); continue; }
    p.handle = MJ_HANDLE[p.id]; p.price = s.price / 100;
    const ci = s.options.findIndex((o) => /colou?r/i.test(o)); const si = s.options.findIndex((o) => /size/i.test(o));
    p.stock = {}; p.vid = {};
    for (const c of p.colours) {
      p.stock[c.name] = {}; p.vid[c.name] = {};
      for (const v of s.variants) {
        if (ci > -1 && String(v.o[ci]).toLowerCase() !== c.name.toLowerCase()) continue;
        const size = si > -1 ? (SIZE_NORM[v.o[si]] || v.o[si]) : 'One size';
        p.stock[c.name][size] = !!v.a; p.vid[c.name][size] = v.id;
        VARIANTS[v.id] = { id: p.id, colour: c.name, size };
      }
      if (!Object.keys(p.vid[c.name]).length) { delete p.stock[c.name]; delete p.vid[c.name]; }
    }
    p.colours = p.colours.filter((c) => p.vid[c.name]);
    if (!p.colours.length) PRODUCTS.splice(i, 1);
  }
  const purl = (id) => { const p = PRODUCTS.find((x) => x.id === id); if (!p) return '/collections/all'; const twins = PRODUCTS.filter((x) => x.handle === p.handle).length > 1; return '/products/' + p.handle + (twins ? '?colour=' + encodeURIComponent(p.colours[0].name) : ''); };
  const pdpId = () => { const h = window.MJ_PDP; const col = new URLSearchParams(location.search).get('colour'); const c = PRODUCTS.filter((x) => x.handle === h); return ((col && c.find((x) => x.colours.some((k) => k.name === col))) || c[0] || {}).id; };
''' % json.dumps(MAP)
# insert merge right after PRODUCTS array closes
pe = js.index('\n  ];', js.index('const PRODUCTS = ['))+5
js = js[:pe] + merge + js[pe:]
js = js.replace("window.MJ = { PRODUCTS,", "window.MJ = { purl, pdpId, VARIANTS, PRODUCTS,")
# Bag -> Shopify cart
b0=js.index('  // Bag, remembered between pages'); b1=js.index('  // Shared size picker')
cart = r'''  // Bag: the real Shopify cart
  let cart = { items: [], item_count: 0, total_price: 0 };
  const lineImg = (it) => { const m = VARIANTS[it.variant_id]; if (m) { const p = PRODUCTS.find((x) => x.id === m.id); const c = p && p.colours.find((x) => x.name === m.colour); if (c) return c.front; } return it.image || ''; };
  const renderBag = () => {
    const n = cart.item_count;
    document.getElementById('bagCount').textContent = n;
    document.getElementById('bagCount2').textContent = n;
    document.getElementById('subtotal').textContent = money(cart.total_price / 100) + ' AUD';
    document.getElementById('bagItems').innerHTML = cart.items.length ? cart.items.map((it, ix) => {
      const m = VARIANTS[it.variant_id]; const p = m && PRODUCTS.find((x) => x.id === m.id);
      const opts = m ? `${esc(m.colour)} · ${esc(m.size)}` : esc((it.options_with_values || []).map((o) => o.value).join(' · '));
      return `<div class="line-item"><a href="${it.url}" class="pimg"><img src="${lineImg(it)}" alt=""></a><div><div>${esc(p ? p.name : it.product_title)}</div><div class="small" style="margin-top:4px">${opts}</div><div style="margin-top:4px">${money(it.final_price / 100)}</div><div class="qty"><button type="button" data-q="${ix + 1}" data-n="${it.quantity - 1}" aria-label="Remove one">−</button><span>${it.quantity}</span><button type="button" data-q="${ix + 1}" data-n="${it.quantity + 1}" aria-label="Add one">+</button></div></div></div>`;
    }).join('') : '<p style="color:var(--ink-2)">Your bag is empty.</p>';
    const inIds = new Set(cart.items.map((it) => (VARIANTS[it.variant_id] || {}).id));
    const inBag = new Set([...inIds].map((id) => (PRODUCTS.find((p) => p.id === id) || {}).cat));
    const order = ['tees', 'shorts', 'headwear', 'fishing'].filter((c) => !inBag.has(c)).concat(['tees', 'shorts', 'headwear', 'fishing']);
    const sugg = [];
    for (const c of order) { const p = PRODUCTS.find((x) => x.cat === c && !inIds.has(x.id) && !sugg.includes(x)); if (p) sugg.push(p); if (sugg.length === 3) break; }
    document.getElementById('bagCl').innerHTML = sugg.map((p) => `<a href="${purl(p.id)}" class="pimg" aria-label="${esc(p.name)}"><img src="${p.colours[0].front}" alt=""></a>`).join('');
  };
  const refresh = () => fetch('/cart.js', { headers: { Accept: 'application/json' } }).then((r) => r.json()).then((c) => { cart = c; renderBag(); }).catch(() => {});
  document.getElementById('bagItems').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    fetch('/cart/change.js', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ line: +b.dataset.q, quantity: +b.dataset.n }) }).then((r) => r.json()).then((c) => { cart = c; renderBag(); });
  });
  document.querySelector('.drawer-ft .btn').addEventListener('click', () => { if (cart.item_count) location.href = '/checkout'; });
  window.MJ.addToBag = (id, colour, size) => {
    const p = PRODUCTS.find((x) => x.id === id); const vid = p && p.vid[colour] && p.vid[colour][size];
    if (!vid) return;
    fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ items: [{ id: vid, quantity: 1 }] }) })
      .then((r) => r.json()).then((res) => { if (res.status) alertLine(res.description || 'Could not add to bag'); return refresh(); }).then(openDrawer);
  };
  const alertLine = (msg) => { const el = document.getElementById('bagItems'); el.insertAdjacentHTML('beforebegin', `<p class="small" style="color:#b42318">${esc(msg)}</p>`); };
  renderBag(); refresh();

'''
js = js[:b0] + cart + js[b1:]
js = js.replace('Complimentary standard delivery within Australia</p>','{{SHIPNOTE}}</p>') if False else js
js = links(js, 'site'); js = js_paths(js)
js = js.replace("  document.body.id = 'top';", "  document.body.id = 'top';\n  if (!window.MJ_STORY) { header = header.replace(/<a[^>]*href=\"\\/pages\\/our-story\"[^>]*>Our story<\\/a>/g, ''); footer = footer.replace(/<a[^>]*href=\"\\/pages\\/our-story\"[^>]*>Our story<\\/a>/g, ''); }")
js = js.replace('  const header = `', '  let header = `').replace('  const footer = `', '  let footer = `')
js = js.replace('/* Mango Jack draft', '/* Mango Jack theme (ported from the approved staging site)')
open(f'{OUT}/assets/site.js','w').write(js)

# ---------- page parts ----------
def part(name):
    h=open(f'{SRC}/{name}').read()
    main=h[h.index('<main'):h.index('</main>')+7]
    scripts=re.findall(r'<script>\s*(.*?)</script>', h, re.S)
    hero='data-hero="1"' in h[:h.index('<main')]
    return main, scripts, hero
def wrap_scripts(scripts):
    out=''
    for s in scripts:
        s=links(s, 'page'); s=js_paths(s)
        out+="<script>\ndocument.addEventListener('DOMContentLoaded', () => {\n"+s+"\n});\n</script>\n"
    return out
def tmpl(name, main, scripts, hero, pre=''):
    main=html_paths(links(main))
    body=pre+('{%- assign mj_hero = true -%}\n' if hero else '')+main+'\n'+wrap_scripts(scripts)
    # Liquid: hero flag passed via a capture the layout reads
    open(f'{OUT}/templates/{name}','w').write(body)

m,s,h=part('index.html'); tmpl('index.liquid',m,s,h)
m,s,h=part('shop.html')
s=[x.replace("const h = location.hash.slice(1);","const h = location.hash.slice(1) || window.MJ_CAT || '';") for x in s]
tmpl('collection.liquid',m,s,h, pre="{%- liquid\n  case collection.handle\n    when 'fishing-shirts', 'mens-fishing-shirts' \n      assign mj_cat = 'fishing'\n    when 'shirts', 'mens-t-shirts', 'womens-tees'\n      assign mj_cat = 'tees'\n    when 'shorts', 'mens-shorts'\n      assign mj_cat = 'shorts'\n    when 'headwear'\n      assign mj_cat = 'headwear'\n  endcase\n-%}\n<script>window.MJ_CAT = {{ mj_cat | json }};</script>\n")
m,s,h=part('product.html')
s=[x.replace("PRODUCTS.find((x) => x.id === location.hash.slice(1)) || PRODUCTS.find((x) => x.id === 'broadwater-cord-short-navy')","PRODUCTS.find((x) => x.id === MJ.pdpId())")
     .replace("history.replaceState(null, '', '/collections/all#' + to.dataset.to); render(); return;","location.href = MJ.purl(to.dataset.to); return;")
     .replace("history.replaceState(null, '', 'product.html#' + to.dataset.to); render(); return;","location.href = MJ.purl(to.dataset.to); return;")
     .replace("const inStock = (p, col, size) => !p.stock || !p.stock[col] || p.stock[col][size] !== false;","const inStock = (p, col, size) => !!(p.stock && p.stock[col] && p.stock[col][size]);")
     .replace("const p = current; const list = p.sizes || SIZES[p.cat];","const p = current; const list = Object.keys((p.vid || {})[colour] || {});")
     .replace("window.addEventListener('hashchange', () => { render(); window.scrollTo({ top: 0 }); });\n  render();","if (!MJ.pdpId()) return; render();")
   for x in s]
fallback = open('/home/claude/mj-theme-build/pdp_fallback.liquid').read()
main=html_paths(links(m))
body=("{%- assign mj_ids = '"+','.join(sorted(set(MAP.values())))+"' | split: ',' -%}\n{%- if mj_ids contains product.handle -%}\n<script>window.MJ_PDP = {{ product.handle | json }};</script>\n"
      +main+'\n'+wrap_scripts(s)+"{%- else -%}\n"+fallback+"\n{%- endif -%}\n")
open(f'{OUT}/templates/product.liquid','w').write(body)
m,s,h=part('about.html'); tmpl('page.our-story.liquid',m,s,h)
m,s,h=part('contact.html')
form=('{%- form \'contact\', id: \'cForm\' -%}\n'
 '{%- if form.posted_successfully? -%}<p class="copy" style="margin-bottom:24px">Thanks, your message is on its way. We\'ll get back to you within one business day.</p>{%- endif -%}\n'
 '{%- if form.errors -%}<p class="small" style="color:#b42318;margin-bottom:16px">Please add your name, a valid email and a message.</p>{%- endif -%}\n'
 '        <div class="field"><label for="cName">Name</label><input id="cName" name="contact[name]" autocomplete="name" required></div>\n'
 '        <div class="field"><label for="cEmail">Email</label><input id="cEmail" name="contact[email]" type="email" autocomplete="email" required></div>\n'
 '        <div class="field"><label for="cTopic">Topic</label>\n          <select id="cTopic" name="contact[Topic]"><option>Order or delivery</option><option>Sizing</option><option>Returns</option><option>Wholesale</option><option>Something else</option></select></div>\n'
 '        <div class="field"><label for="cOrder">Order number (optional)</label><input id="cOrder" name="contact[Order number]"></div>\n'
 '        <div class="field"><label for="cMsg">Message</label><textarea id="cMsg" name="contact[body]" required></textarea></div>\n'
 '        <button class="btn" type="submit">Send message <span aria-hidden="true">→</span></button>\n{%- endform -%}')
m=re.sub(r'<form id="cForm".*?</form>', lambda _: form, m, flags=re.S)
tmpl('page.contact.liquid',m,[],h)
os.rename(f'{OUT}/templates/page.our-story.liquid', '/tmp/os.liquid'); os.rename(f'{OUT}/templates/page.contact.liquid', '/tmp/ct.liquid')
generic='<main id="main"><div class="wrap" style="padding:clamp(40px,6vw,90px) 0;max-width:760px"><span class="label">Mango Jack</span><h1 class="h2" style="margin-bottom:24px">{{ page.title }}</h1><div class="copy rte">{{ page.content }}</div></div></main>\n'
open(f'{OUT}/templates/page.liquid','w').write("{%- case page.handle -%}\n{%- when 'our-story', 'about', 'about-us' -%}\n"+open('/tmp/os.liquid').read()+"\n{%- when 'contact' -%}\n"+open('/tmp/ct.liquid').read()+"\n{%- else -%}\n"+generic+"{%- endcase -%}\n")
if False: open(f'{OUT}/templates/page.liquid','w').write('<main id="main"><div class="wrap" style="padding:clamp(40px,6vw,90px) 0;max-width:760px"><span class="label">Mango Jack</span><h1 class="h2" style="margin-bottom:24px">{{ page.title }}</h1><div class="copy rte">{{ page.content }}</div></div></main>\n')
for f in ['cart','search','404','list-collections','blog','article','password','gift_card','customers/account','customers/login','customers/order','customers/register','customers/addresses','customers/activate_account','customers/reset_password']:
    src=f'/home/claude/mj-theme-build/tpl/{f}.liquid'
    if os.path.exists(src): shutil.copy(src, f'{OUT}/templates/{f}.liquid')

# ---------- layout ----------
lay=open('/home/claude/mj-theme-build/theme.liquid').read()
lay=lay.replace('__HANDLES__', ','.join(sorted(set(MAP.values()))))
open(f'{OUT}/layout/theme.liquid','w').write(lay)
shutil.copy('/home/claude/mj-theme-build/password.liquid', f'{OUT}/layout/password.liquid')
for f in ['config/settings_schema.json','config/settings_data.json','locales/en.default.json']:
    shutil.copy('/home/claude/mj-theme-build/'+f.split('/')[-1], f'{OUT}/{f}')
# em dash guard
for root,_,files in os.walk(OUT):
    for f in files:
        if f.endswith(('.liquid','.js','.json','.css')):
            t=open(os.path.join(root,f)).read()
            if '—' in t: print('EM DASH in', f)
# zip
z='/home/claude/mj-theme-build/mango-jack-ivy-theme.zip'
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as zf:
    for root,_,files in os.walk(OUT):
        for f in files: p=os.path.join(root,f); zf.write(p, os.path.relpath(p,OUT))
print('built', z, os.path.getsize(z)//1024,'KB')
