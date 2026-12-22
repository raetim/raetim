#!/usr/bin/env python3
"""배포 버전 올리기: 모든 html 의 css/js 주소 ?v=값 과 version.json 을 같은 값으로 맞춥니다.
사용: python3 tools/bump-version.py            (오늘 날짜 + 다음 글자로 자동)
      python3 tools/bump-version.py 20261222z  (직접 지정)
"""
import glob, re, sys, json, datetime, os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(root)
if len(sys.argv) > 1:
    v = sys.argv[1]
else:
    cur = json.load(open('version.json'))['v'] if os.path.exists('version.json') else ''
    today = datetime.date.today().strftime('%Y%m%d')
    if cur.startswith(today) and cur[-1].isalpha() and cur[-1] != 'z':
        v = today + chr(ord(cur[-1]) + 1)
    else:
        v = today + 'a'
for f in glob.glob('*.html'):
    c = open(f, encoding='utf-8').read()
    c2 = re.sub(r'(\.(?:css|js))\?v=\w+', r'\1?v=' + v, c)
    if c2 != c:
        open(f, 'w', encoding='utf-8').write(c2)
open('version.json', 'w').write(json.dumps({'v': v}) + '\n')
print('version ->', v)
