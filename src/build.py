#!/usr/bin/env python3
"""Builds the four language pages (local + GitHub Pages) and embed/ (for proximaresearch.com) from src/.
Run: python3 src/build.py
     python3 src/build.py --images https://example.com/folder/   (embed blocks link to uploaded photos)"""
import base64, json, pathlib, re, sys
S = pathlib.Path(__file__).resolve().parent; R = S.parent
rd = lambda n: (S / n).read_text(encoding='utf8')
url = sys.argv[2].rstrip('/') + '/' if len(sys.argv) == 3 and sys.argv[1] == '--images' else None
LANGS = [('en', 'en', 'EN', 'English'), ('uk', 'uk', 'UA', 'Українська'), ('ru', 'ru', 'RU', 'Русский'), ('pt', 'pt-BR', 'PT', 'Português')]
FILES = {'en': 'index.html', 'uk': 'uk.html', 'ru': 'ru.html', 'pt': 'pt.html'}
KEYS = {'en': ['pharma CRM', 'CRM for pharmaceutical companies', 'AI in pharma CRM', 'sales force effectiveness', 'Proxima Cloud CRM'],
        'uk': ['CRM для фармацевтичних компаній', 'фарма CRM', 'CRM для медичних представників', 'ефективність продажів', 'Proxima Cloud CRM'],
        'ru': ['CRM для фармацевтических компаний', 'фарма CRM', 'CRM для медицинских представителей', 'эффективность продаж', 'Proxima Cloud CRM'],
        'pt': ['CRM farmacêutico', 'CRM para a indústria farmacêutica', 'CRM com IA', 'força de vendas farmacêutica', 'Proxima Cloud CRM']}
URLS = dict(l.split() for l in rd('embed-urls.txt').splitlines() if l.strip() and l[0] != '#')

def table(name):
    d = {}
    for block in re.split(r'\n\s*\n', re.sub(r'(?m)^#.*\n', '', rd(name)).strip()):
        l = block.split('\n')
        if len(l) not in (1, 4): sys.exit(name + ': 1 or 4 lines expected:\n' + block)
        if l[0] in d: sys.exit(name + ': repeated: ' + l[0])
        d[l[0]] = l * 4 if len(l) == 1 else l
    return d
texts, links = table('translations.txt'), table('links.txt')
def link(u, n):
    if u not in links: sys.exit('No link in links.txt: ' + u)
    return links[u][n]
used = set()
def tr(t, n):
    k = t.strip()
    if not k: return t
    if k not in texts: sys.exit('No translation in translations.txt: ' + k)
    used.add(k)
    return t.replace(k, texts[k][n])
def translate(html, n):
    # data-skip="pt" leaves an element out of the listed languages, for example a link to a page that has no translation.
    html = re.sub(r'\s*<(\w+) data-skip="([^"]+)"[^>]*>.*?</\1>', lambda m: '' if LANGS[n][0] in m[2].split() else m[0].replace(f' data-skip="{m[2]}"', ''), html, flags=re.S)
    html = re.sub(r'>([^<>]+)<', lambda m: '>' + tr(m[1], n) + '<', html)
    html = re.sub(r'href="(https[^"]+)"', lambda m: 'href="' + link(m[1], n) + '"', html)
    return re.sub(r'(\s(?:alt|aria-label|data-live|data-play|data-city)=")([^"]+)"', lambda m: m[1] + tr(m[2], n) + '"', html)
def switch(cur, to, n):
    items = ''.join(f'<a href="{to[c]}" lang="{tag}" hreflang="{tag}" aria-label="{name}"{" aria-current=" + chr(34) + "page" + chr(34) if c == cur else ""}><span>{name}</span><abbr>{short}</abbr></a>' for c, tag, short, name in LANGS)
    return f'<nav class="pyr-langs" aria-label="{texts["Language"][n]}">{items}</nav>'

css, frag = rd('style.css'), rd('fragment.html').strip()
js = rd('app.js').replace('__MAP__', rd('map.txt').strip())
imgs = {}
for p in (R / 'assets/img').rglob('*.webp'):
    imgs['{{IMG}}' + p.relative_to(R / 'assets/img').as_posix()] = url + p.name if url else 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode()
# No blank lines: WordPress turns them into paragraphs.
tight = lambda t: '\n'.join(l for l in t.split('\n') if l.strip())
(R / 'embed').mkdir(exist_ok=True)
PREVIEW = 'https://singingfoot.github.io/proxima-2026-in-review/'
def schema(n, tag, t, d):
    org = {'@type': 'Organization', 'name': 'Proxima Research', 'url': 'https://proximaresearch.com/'}
    data = {'@context': 'https://schema.org', '@type': 'WebPage', 'name': t, 'description': d, 'inLanguage': tag, 'publisher': org,
            'about': {'@type': 'SoftwareApplication', 'name': 'Proxima Cloud CRM', 'applicationCategory': 'BusinessApplication',
                      'operatingSystem': 'Web, iOS, Android', 'url': 'https://proximacloudcrm.com/', 'publisher': org}}
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + '</script>'
guide = ['# SEO fields', '',
         'The title and description can\'t be part of the block, so enter them in the SEO fields of each page in WordPress (Yoast, Rank Math, or similar).',
         'Link the four pages as translations of each other, so that the site adds `hreflang`. Make sure that search engines are allowed to index them.', '']
done = []
title, desc = re.search('<title>(.*?)</title>', rd('page.html'))[1], re.search('name="description" content="(.*?)"', rd('page.html'))[1]
for n, (code, tag, _, _) in enumerate(LANGS):
    body = translate(frag.replace('{{SWITCH}}', ''), n).replace('{{LANG}}', tag)
    put = lambda to: body.replace('    <div class="pyr-hero-text">', '    ' + switch(code, to, n) + '\n    <div class="pyr-hero-text">', 1)
    # CSS and JS are inside the page, so the first screen needs one request.
    t, d = tr(title, n), tr(desc, n)
    address = lambda c: PREVIEW + ('' if c == 'en' else FILES[c])
    seo = [f'<link rel="alternate" hreflang="{g}" href="{address(c)}">' for c, g, _, _ in LANGS] + [f'<link rel="alternate" hreflang="x-default" href="{address("en")}">']
    seo += [f'<meta property="og:{k}" content="{v}">' for k, v in (('type', 'article'), ('site_name', 'Proxima Research'), ('title', t), ('description', d), ('url', address(code)), ('image', PREVIEW + 'assets/img/share.jpg'), ('locale', {'en': 'en_US', 'uk': 'uk_UA', 'ru': 'ru_RU', 'pt': 'pt_BR'}[code]))]
    seo += ['<meta name="twitter:card" content="summary_large_image">', schema(n, tag, t, d)]
    guide += [f'## {LANGS[n][3]}', '', f'- **Address in the blog (suggested):** {URLS["blog-" + code]}', f'- **Address on proximaresearch.com (suggested):** {URLS[code]}', f'- **Title:** {t}', f'- **Meta description:** {d}', f'- **Main keyword:** {KEYS[code][0]}', f'- **Other keywords:** {", ".join(KEYS[code][1:])}', '']
    page = rd('page.html').replace('{{SEO}}', '\n'.join(seo)).replace(title, t).replace(desc, d).replace('{{LANG}}', tag)
    page = page.replace('{{FONTS}}', "['manrope-cyrillic', 'manrope-latin', 'roboto-cyrillic', 'roboto-latin']" if code in ('uk', 'ru') else "['manrope-latin', 'worksans-latin']").replace('{{CSS}}', css).replace('{{JS}}', js)
    f = R / FILES[code]
    f.write_text(page.replace('{{FRAGMENT}}', put(FILES).replace('{{IMG}}', 'assets/img/')), encoding='utf8')
    done += [f]
    # 'blog' is for proximacloudcrm.com: its fixed header needs free space above the language switcher.
    for kind, pre, extra in (('block', '', ''), ('blog', 'blog-', '.pyr26{--header:124px}\n@media (max-width:860px){.pyr26{--header:96px}}\n')):
        block = put({c: URLS[pre + c] for c in FILES})
        for a, b in imgs.items(): block = block.replace(a, b)
        # The id makes our rules stronger than the styles of the host theme.
        strong = re.sub(r'\.pyr26(?=[\s.:{,])', '#proxima-2026.pyr26', css + extra)
        e = R / 'embed' / f'proxima-2026-{kind}-{"linked-" if url else ""}{code}.html'
        e.write_text(tight(f'<style>\n{strong}</style>\n{schema(n, tag, t, d)}\n{block}\n<script>\n{js}</script>\n'), encoding='utf8')
        done += [e]
(R / 'embed' / 'SEO.md').write_text('\n'.join(guide), encoding='utf8')
if set(texts) - used - {'Language'}: print('Not used:', *(set(texts) - used - {'Language'}), sep='\n  ')
print('ok', [(p.name, p.stat().st_size) for p in done])
