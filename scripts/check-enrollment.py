#!/usr/bin/env python3
"""Read-only checks for the enrollment page and real SmartMate handoff."""
import json
import sys
from pathlib import Path
from urllib.parse import urlparse
from validate_site import Document

root = Path(__file__).resolve().parents[1]
page = root / 'enrollment/index.html'
d = Document(page.read_text())
issues = list(d.errors)
for name in ['html', 'head', 'body', 'main', 'h1', 'title']:
    if len(d.tags(name)) != 1:
        issues.append('Expected one ' + name)
ids = [n.attrs['id'] for n in d.nodes if 'id' in n.attrs]
if len(ids) != len(set(ids)):
    issues.append('Duplicate IDs')
for n in d.nodes:
    for attr in ['src', 'href']:
        val = n.attrs.get(attr, '')
        if val.startswith('#') and val[1:] not in ids:
            issues.append('Missing anchor ' + val)
        if not val.startswith('/'):
            continue
        target = root / urlparse(val).path.lstrip('/')
        if target.is_dir(): target = target / 'index.html'
        if not target.exists() and target.with_suffix('.html').exists(): target = target.with_suffix('.html')
        if not target.exists(): issues.append('Missing file ' + val)
    if n.tag == 'img' and any(key not in n.attrs for key in ['alt', 'width', 'height']):
        issues.append('Image needs alt and intrinsic dimensions')
canonical = d.links('canonical')
if len(canonical) != 1 or canonical[0].attrs['href'] != 'https://www.espacodosanjoschildcare.com/enrollment/':
    issues.append('Incorrect canonical')
if d.tags('form'):
    issues.append('Landing must use the existing SmartMate form, not an unconnected copy')
links = [n for n in d.tags('a') if 'data-request-link' in n.attrs]
if len(links) != 4 or any(n.attrs.get('href') != 'https://www.smartimateapp.com/family-request/?company=espaco-dos-anjos-child-care' for n in links):
    issues.append('CTA does not point to this company in SmartMate')
source = page.read_text()
for banned in ['Only 2 Spots', '2 children', '2 spots', 'fbq(', 'gtag(']:
    if banned.lower() in source.lower(): issues.append('Unwanted claim or inline tracker: ' + banned)
for banned in ['Schedule a Visit', 'Book a Tour', 'Book a Visit', 'Reserve Your Spot', 'Guaranteed Enrollment', 'Schedule Now', 'tour_request_open', 'Openings Currently Available']:
    if banned.lower() in source.lower(): issues.append('Obsolete visit language: ' + banned)
if len(d.tags('section')) != 6:
    issues.append('Expected the six enrollment sections')
if source.count('fetchpriority="high"') != 1:
    issues.append('Only the hero should have high image priority')
if 'sms:+17742328156' not in source:
    issues.append('Incorrect SMS destination')
review_links = [n for n in d.tags('a') if 'data-review-link' in n.attrs]
if len(review_links) != 2 or any(n.attrs.get('href') != 'https://share.google/5inNF6rZnVAmLlbf2' for n in review_links):
    issues.append('Incorrect public review links')
if 'OPENINGS_AVAILABLE: null' not in (root / 'assets/js/enrollment-config.js').read_text():
    issues.append('An exact availability count must not be configured')
if 'noindex' in source or 'Private preview' in source or 'integrationPending' in source:
    issues.append('Draft marker remains in public page')
print(json.dumps({'status': 'fail' if issues else 'pass', 'scope': 'published landing candidate', 'integration': 'existing SmartMate form', 'issues': issues}, indent=2))
sys.exit(bool(issues))
