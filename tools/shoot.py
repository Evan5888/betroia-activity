import sys
from playwright.sync_api import sync_playwright
U='file:///workspace/betroia-site/index.html'
O='/workspace/betroia-site/screenshots-review/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    errs=[]
    pg=b.new_page(viewport={'width':1440,'height':900}); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(1500)
    print('font', pg.evaluate("getComputedStyle(document.body).fontFamily"), pg.evaluate("document.fonts.check('16px \"Noto Sans SC\"')"))
    pg.screenshot(path=O+'01-desktop-home.png')
    pg.screenshot(path=O+'01b-desktop-home-full.png',full_page=True)
    pg.click('#a-wheel .ib'); pg.wait_for_timeout(300); pg.click('.tab >> nth=1'); pg.wait_for_timeout(200)
    pg.locator('#a-wheel').scroll_into_view_if_needed(); pg.evaluate("document.getElementById('a-wheel').scrollIntoView()"); pg.wait_for_timeout(300)
    pg.screenshot(path=O+'02-desktop-detail-wheel.png')
    pg.click('[data-act=st][data-v=ended]'); pg.wait_for_timeout(300); pg.evaluate("document.getElementById('activities').scrollIntoView()"); pg.wait_for_timeout(300)
    pg.screenshot(path=O+'03-desktop-ended.png')
    pg.goto(U+'#log'); pg.wait_for_timeout(800); pg.reload(); pg.wait_for_timeout(800)
    pg.screenshot(path=O+'04-desktop-log.png')
    pg.click('.mnav a >> nth=2'); pg.wait_for_timeout(800)
    pg.screenshot(path=O+'05-desktop-log-month-oct.png')
    pg.goto(U+'#a-sports'); pg.reload(); pg.wait_for_timeout(1000); pg.screenshot(path=O+'06-desktop-sports-deeplink.png')
    m=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); m.on('pageerror',lambda e: errs.append(str(e)))
    m.goto(U); m.wait_for_timeout(1200); m.screenshot(path=O+'10-mobile-home.png')
    m.click('#a-firstdep .ib'); m.wait_for_timeout(300); m.evaluate("document.getElementById('a-firstdep').scrollIntoView()"); m.wait_for_timeout(300); m.screenshot(path=O+'11-mobile-detail.png')
    m.goto(U+'#log'); m.reload(); m.wait_for_timeout(1000); m.screenshot(path=O+'12-mobile-log.png')
    ov=m.evaluate("document.documentElement.scrollWidth"); print('mobile scrollWidth',ov)
    m.evaluate("document.getElementById('e-L43').scrollIntoView()"); m.wait_for_timeout(300); m.screenshot(path=O+'13-mobile-log-image.png')
    print('errors',errs)
    b.close()
