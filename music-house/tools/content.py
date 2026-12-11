"""Pull the homepage's content into content.json for the house's cards (run on a copy of the live index.html)."""
import json, re, sys
from bs4 import BeautifulSoup
src, out = sys.argv[1], sys.argv[2]
html = open(src, encoding='utf-8').read()
soup = BeautifulSoup(html, 'html.parser')
def inner(el): return ''.join(str(c) for c in el.contents).strip() if el else ''
papers = json.loads(soup.find('script', id='studio-papers').string)
mast = soup.find('section', id='page')
news = [dict(date=li.find('time').get_text(strip=True), iso=li.find('time').get('datetime'), html=inner(li.find('p'))) for li in soup.select('#news li') if li.find('time')]
about = soup.find('section', id='about')
facts = {d.find('dt').get_text(strip=True): inner(d.find('dd')) for d in about.select('dl.facts > div')}
stage = about.select_one('.stage')
program = [dict(piece=a.select_one('.piece').get_text(strip=True), where=a.select_one('.where').get_text(strip=True), href=a['href']) for a in stage.select('ol.program a')]
rec = soup.find('section', id='record')
def lst(h):
    for h3 in rec.find_all('h3'):
        if h3.get_text(strip=True) == h: return [inner(li) for li in h3.find_next('ul').find_all('li')]
    return []
foot = soup.find('footer', id='contact')
contact = dict(lead=foot.select_one('.contact-lead').get_text(strip=True), mail=foot.select_one('.contact-mail a')['href'],
               links=[dict(label=a.get_text(strip=True), href=a['href']) for a in foot.select('.contact-links a')],
               wechat=foot.select_one('[data-copy]')['data-copy'])
content = dict(
    name=mast.select_one('.mast-name').get_text(strip=True),
    lead=mast.select_one('.mast-lead').get_text(' ', strip=True),
    mastLinks=[dict(label=a.get_text(strip=True), href=a['href']) for a in mast.select('.mast-links a')],
    papers=papers, news=news,
    about=inner(about.select_one('.about-text')), facts=facts,
    stage=dict(text=[inner(p) for p in stage.select('.stage-text p')], program=program),
    teaching=lst('Teaching'), service=lst('Service'), honours=lst('Honours'), contact=contact)
json.dump(content, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('papers', len(papers), 'news', len(news), 'program', len(program), 'facts', list(facts))
