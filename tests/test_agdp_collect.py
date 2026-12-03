import sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from agdp_collect import canonical,date,parse,Discovery
S={'id':'J01','name':'Example','section':'Industry'}
class CollectorTests(unittest.TestCase):
 def test_tracking(self):self.assertEqual(canonical('https://EXAMPLE.com/news?a=2&utm_source=x#p'),'https://example.com/news?a=2')
 def test_bad_url(self):
  with self.assertRaises(ValueError):canonical('javascript:alert(1)')
 def test_rss(self):
  r=parse(b'<rss><channel><item><title>Gold &amp; silver</title><link>https://example.com/a</link><pubDate>Wed, 02 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>','https://example.com/',S)
  self.assertEqual(r[0]['title'],'Gold & silver');self.assertEqual(r[0]['published_at'],'2026-12-02T12:00:00+00:00')
 def test_atom(self):
  r=parse(b'<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Metal</title><link href="/a"/><updated>2026-12-02T12:00:00Z</updated></entry></feed>','https://example.com/',S)
  self.assertIsNone(r[0]['published_at']);self.assertEqual(r[0]['url'],'https://example.com/a')
 def test_dtd(self):
  with self.assertRaises(ValueError):parse(b'<!DOCTYPE x><rss/>','https://example.com/',S)
 def test_discover(self):
  x=Discovery();x.feed('<link rel="alternate" type="application/rss+xml" href="/feed/">');self.assertEqual(x.feeds,['/feed/'])
 def test_naive_date(self):self.assertIsNone(date('2026-12-02'))
if __name__=='__main__':unittest.main()
