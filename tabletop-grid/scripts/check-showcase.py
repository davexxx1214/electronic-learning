"""Check the live sample and the original view against the local authenticated Vite server."""
from pathlib import Path
from sys import argv

from playwright.sync_api import expect, sync_playwright

from grid_login import login

OUT = Path(__file__).resolve().parents[1] / ".cache" / "showcase"
URL = "http://127.0.0.1:" + str(int(argv[1]) if len(argv) > 1 else 5188)


def check(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" or
            "样板区未加载" in msg.text else None)
    page.goto(URL + "/?shot&tour=plant&q=high")
    login(page)
    bar = page.locator("#grid-tour")
    expect(bar).to_be_visible(timeout=15000)
    page.wait_for_function("() => !__lab.stage.flying")
    page.wait_for_timeout(800)
    OUT.mkdir(parents=True, exist_ok=True)

    def shot(name):
        page.mouse.move(1, 1)
        page.evaluate("() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
        page.screenshot(path=OUT / (name + ".jpg"), quality=93)

    def state():
        return page.evaluate("""() => {
          const {world, stage}=__lab;
          const model=world.root.getObjectByName('grid-showcase');
          const windows=world.root.children.find(o=>o.userData.district==='town');
          const groups=model.getObjectByName('town-windows').children;
          return [model.visible,windows.visible,world.turbo.group.position.toArray(),stage.view,
            groups.length===4 && groups.every((g,i)=>g.material===world.windows.town.materials[i])];
        }""")

    for name, key in [("火电厂","plant"),("变电站","yard"),("跨河段","river"),("居民区","town"),("全景","valley")]:
        if key != 'plant':
            bar.get_by_text(name, exact=True).click()
        page.wait_for_function("() => !__lab.stage.flying")
        on = state()
        assert on[:2] == [True, False] and on[4]
        shot(key)
        bar.get_by_text("查看原版").click()
        off = state()
        assert off[:2] == [False, True] and on[3] == off[3] and on[2] != off[2]
        shot(key + "-original")
        bar.get_by_text("查看样板").click()
        assert state() == on
    page.evaluate("__gridTheme.set('winter')")
    shot("winter")
    page.evaluate("__gridTheme.set('spring')")
    page.set_viewport_size({"width": 390, "height": 844})
    bar.get_by_text("火电厂").click()
    page.wait_for_function("() => !__lab.stage.flying")
    shot("tour-mobile")
    bounds = bar.bounding_box()
    assert bounds["x"] >= 0 and bounds["x"] + bounds["width"] <= 390
    page.set_viewport_size({"width": 1440, "height": 810})
    bar.get_by_text("回大厅").click()
    page.wait_for_url(URL + "/")
    page.wait_for_selector('#app[data-ready="1"]:not([data-loading])', timeout=45000)
    expect(bar).to_have_count(0)
    page.wait_for_function("() => !!__lab.world.root.getObjectByName('grid-showcase')")
    if page.locator("#hud.attract").count():
        page.keyboard.press("Escape")
    page.wait_for_function("() => !__lab.busy && !__lab.stage.flying")
    page.get_by_test_id("start").click()
    page.wait_for_function("() => __lab.slug==='balance' && !__lab.stage.flying && !__lab.busy")
    shot("balance")
    page.evaluate("window.originalSession=__lab.session; void 0")
    switch = page.locator(".tag.sw").first
    switch.click()
    expect(switch).to_have_attribute('data-on', '1')
    for i in range(1,8):
        control = page.locator(".tag.sw").nth(i)
        control.click()
        expect(control).to_have_attribute("data-on", "1")
        if i >= 4:
            page.wait_for_function("""n => __lab.world.windows.town.goal.every(
                (value, index) => (value > 0) === (index < n))""", arg=i-3, timeout=3000)
    page.wait_for_function("() => __lab.world.windows.town.level.every(n => n > .2)", timeout=3000)
    shot("powered")
    page.wait_for_function("""() => {
      const {stage, world} = __lab;
      const model=world.root.getObjectByName('grid-showcase');
      return !!model && !stage.flying && world.turbo.rotor.rotation.x!==0;
    }""")
    page.evaluate("__lab.stage.setTier('low')")
    page.wait_for_function("() => !__lab.world.root.getObjectByName('grid-showcase').getObjectByName('trim').visible")
    expect(switch).to_have_attribute('data-on', '1')
    assert page.evaluate("__lab.session===window.originalSession")
    page.goto(URL + "/lab/balance/?showcase=0")
    page.wait_for_selector('#app[data-ready="1"]:not([data-loading])', timeout=45000)
    expect(page.get_by_test_id('theme-btn')).to_be_visible()
    assert page.evaluate("!__lab.world.root.getObjectByName('grid-showcase')")
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        check(browser.new_page(viewport={"width": 1440, "height": 810}))
        browser.close()
    print("Showcase, A/B views, mobile, first lab and opt-out passed.")
