"""Touch checks for the local Vite server. Requires Python Playwright and Chrome."""
from pathlib import Path
from grid_login import login

from playwright.sync_api import expect, sync_playwright

OUT = Path(__file__).resolve().parents[1] / ".cache" / "mobile-layout"
OUT.mkdir(parents=True, exist_ok=True)


def check(page):
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.goto("http://127.0.0.1:5188/")
    login(page)
    by_id = page.get_by_test_id
    sheet = by_id("mobile-catalog")
    expect(sheet).to_be_visible()
    expect(by_id("auth-card")).to_have_count(0)
    expect(page.locator(".pin:visible")).to_have_count(0)
    expect(page.locator(".lab-link")).to_have_count(14)
    page.screenshot(path=OUT / "home.png")
    sheet.tap()
    expect(sheet).to_have_attribute("aria-expanded", "true")
    by_id("link-pv").scroll_into_view_if_needed()
    expect(by_id("link-pv")).to_be_in_viewport()
    assert page.locator(".hub-foot").evaluate("el => el.scrollWidth <= el.clientWidth")
    by_id("link-balance").scroll_into_view_if_needed()
    sheet.tap()
    by_id("start").tap()
    switch = page.locator(".tag.sw").first
    page.wait_for_function("() => __lab.slug === 'balance' && !__lab.stage.flying && !__lab.busy")
    switch.tap()
    expect(switch).to_have_attribute("data-on", "1")
    page.evaluate("window.firstSession = __lab.session; void 0")
    page.set_viewport_size({"width": 844, "height": 390})
    expect(by_id("mobile-more-btn")).to_be_hidden()
    expect(by_id("settings")).to_be_visible()
    page.set_viewport_size({"width": 390, "height": 735})
    expect(by_id("mobile-more-btn")).to_be_visible()
    expect(switch).to_have_attribute("data-on", "1")
    assert page.evaluate("window.firstSession === __lab.session")
    by_id("mobile-more-btn").tap()
    page.locator(".mob-more-item", has_text="隐藏界面").tap()
    page.locator(".mob-restore").tap()
    expect(by_id("theme-btn")).to_be_visible()
    page.evaluate("__lab.stage.reducedMotion = true")
    for width, height in [(390, 735), (320, 568)]:
        page.set_viewport_size({"width": width, "height": height})
        for slug in page.evaluate("[...__lab.pins.keys()]"):
            page.evaluate("s => __lab.go(s)", slug)
            page.wait_for_function("s => __lab.slug === s && !__lab.busy && !__lab.stage.flying", arg=slug)
            # Inspect the steady state after the introductory message.
            page.evaluate("__lab.hud.toastEl.classList.remove('show')")
            page.evaluate("() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
            page.screenshot(path=OUT / f"{slug}-{width}.png")
            problems = page.evaluate("""() => {
              const boxes = [...__lab.hud.tags].map(t => t.el)
                .filter(el => el.offsetWidth && el.style.visibility !== 'hidden')
                .map(el => el.getBoundingClientRect());
              return boxes.filter((a,i) => a.left < -1 || a.right > innerWidth+1 ||
                boxes.slice(i+1).some(b => b.left < a.right-1 && b.right > a.left+1 &&
                  b.top < a.bottom-1 && b.bottom > a.top+1)).length;
            }""")
            assert not problems, (slug, width, problems)
    page.set_viewport_size({"width": 844, "height": 390})
    page.evaluate("() => __lab.go(null)")
    page.locator(".chapter h4").nth(2).tap()
    expect(by_id("link-nr")).to_be_in_viewport()
    page.screenshot(path=OUT / "landscape.png")
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        check(browser.new_page(viewport={"width": 390, "height": 735}, is_mobile=True, has_touch=True))
        browser.close()
    print("Touch navigation, orientation, and all 14 portrait lab layouts passed.")
