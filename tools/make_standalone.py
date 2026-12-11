#!/usr/bin/env python3
"""把 index.html + data.js + assets/ 打成一个自包含的单文件（图片转 data URI），方便直接发给别人或离线打开。
用法：python3 tools/make_standalone.py  → 生成 betroia-activities-standalone.html"""
import re, base64, os, mimetypes
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
html = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
data = open(os.path.join(R, 'data.js'), encoding='utf-8').read()
def uri(p):
    m = mimetypes.guess_type(p)[0] or 'application/octet-stream'
    return 'data:%s;base64,%s' % (m, base64.b64encode(open(os.path.join(R, p), 'rb').read()).decode())
data = re.sub(r'"(assets/(?!banners/orig/)[^"]+)"', lambda m: '"' + uri(m.group(1)) + '"', data)  # 原图下载文件不内嵌
html = html.replace('<script src="data.js"></script>', '<script>\n' + data + '\n</script>')
html = re.sub(r'src="(assets/[^"]+)"', lambda m: 'src="' + uri(m.group(1)) + '"', html)
open(os.path.join(R, 'betroia-activities-standalone.html'), 'w', encoding='utf-8').write(html)
print('ok', len(html) // 1024, 'KB')
