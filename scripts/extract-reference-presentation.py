"""Extract display copy from the original HTML; never execute its demo scripts."""
from pathlib import Path
from html.parser import HTMLParser
import hashlib, json, re

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'stitch_vietjourney_travel_experiences_platform'
class Node:
    def __init__(self, tag='', attrs=(), parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs), parent, []
    def text(self):
        return ' '.join(' '.join(c.text() if isinstance(c, Node) else c for c in self.children).split())
    def walk(self):
        for child in self.children:
            if isinstance(child, Node):
                yield child
                yield from child.walk()
    def find(self, tag):
        return [node for node in self.walk() if node.tag == tag]
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(); self.root = Node(); self.stack = [self.root]
    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1]); self.stack[-1].children.append(node)
        if tag not in ('area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'):
            self.stack.append(node)
    def handle_endtag(self, tag):
        for index in range(len(self.stack)-1, 0, -1):
            if self.stack[index].tag == tag:
                self.stack = self.stack[:index]; break
    def handle_data(self, data):
        self.stack[-1].children.append(data)

result = {}
for file in sorted(SOURCE.glob('*/code.html')):
    if 'details' in file.parent.name: continue
    parser = Parser(); parser.feed(file.read_text())
    cards = {}
    for article in parser.root.find('article'):
        if not article.find('h3') or not article.find('img'): continue
        image = file.parent / article.find('img')[0].attrs['src']
        key = hashlib.sha256(image.read_bytes()).hexdigest()[:12]
        spans = article.find('span')
        location = next((n.text() for n in spans if 'uppercase' in n.attrs.get('class', '')), '')
        classification = next((n.text() for n in spans if re.match(r'^\d-star', n.text())), '')
        badge = next((n for n in spans if 'absolute' in n.attrs.get('class','') and n.text() not in ('favorite_border','star')), None)
        cancellation = next((n.text() for n in spans if n.attrs.get('data-design-text-token')=='label-sm' and ('cancellation' in n.text().lower() or 'Breakfast &' in n.text())), '')
        paragraphs = [n.text() for n in article.find('p')]
        rating = next((n.text() for n in spans if re.fullmatch(r'[1-5]\.\d',n.text())), None)
        reviews = next((n.text() for n in spans if re.fullmatch(r'\([\d,]+(?: reviews)?\)',n.text())), None)
        cards[key] = {'title': article.find('h3')[0].text(), 'location': location, 'classification': classification, 'paragraphs': paragraphs, 'badge': badge.text() if badge else '', 'badgeTone': 'blue' if badge and 'bg-secondary' in badge.attrs.get('class','') else 'scarcity' if badge and ('scarcity' in badge.attrs.get('class','') or 'bg-discount' in badge.attrs.get('class','')) else 'navy', 'cancellation': cancellation, 'rating': rating, 'reviews': reviews}
    result[file.parent.name] = cards
(ROOT / 'src/data/presentation.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n')
print('Extracted',sum(len(cards) for cards in result.values()),'card presentations from',len(result),'reference screens.')
