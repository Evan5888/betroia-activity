from playwright.sync_api import sync_playwright
U='file:///workspace/betroia-site/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1440,'height':900}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(500)
    cnt=lambda: pg.inner_text('#cnt')
    print('init',cnt(), pg.locator('.it').count())
    pg.fill('#q','VIP'); print('search VIP',cnt())
    pg.fill('#q',''); pg.click('.fchip[data-v=竞标赛]'); print('cat 竞标赛',cnt())
    pg.click('[data-act=st][data-v=limited]'); print('limited+竞标赛',cnt())
    pg.click('[data-act=st][data-v=all]'); pg.click('.fchip[data-v=all]'); print('reset',cnt())
    pg.click('#allbtn'); print('open all', pg.locator('.idet').count()); pg.click('#allbtn'); print('close all', pg.locator('.idet').count())
    pg.fill('#lq','代理'); print('log search 代理',pg.inner_text('#lcnt')); pg.fill('#lq','')
    pg.click('#log .fchip[data-v=关闭]'); print('log 关闭',pg.inner_text('#lcnt')); pg.click('#log .fchip[data-v=all]')
    # log link -> activity
    pg.click('#e-L43 .lga a'); pg.wait_for_timeout(600); print('goto chest open', pg.locator('#a-chest.on').count(), pg.evaluate('location.hash'))
    pg.click('#a-chest .rel a >> nth=0'); pg.wait_for_timeout(600); print('back to log', pg.evaluate('location.hash'))
    # image zoom
    pg.click('#e-L43 .thumb img'); pg.wait_for_timeout(200); print('lightbox', pg.locator('#lb.on').count()); pg.click('#lb')
    for h in ['#ended','#a-tadadaily','#m-2026-09','#log','#notes']:
        pg.goto(U+h); pg.reload(); pg.wait_for_timeout(700); print(h, 'scrollY',pg.evaluate('Math.round(scrollY)'), pg.evaluate("document.querySelector('#nav a.on').dataset.s"))
    # all images load
    bad=pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth==0).map(i=>i.src)"); print('broken imgs',bad)
    pg.click('[data-act=st][data-v=all]'); 
    pg.evaluate("document.querySelectorAll('.it').forEach(()=>{})")
    print('errors',errs)
    # standalone
    pg2=b.new_page(); pg2.goto('file:///workspace/betroia-site/betroia-activities-standalone.html'); pg2.wait_for_timeout(800); print('standalone items',pg2.locator('.it').count(), pg2.locator('.lg').count())
    b.close()
