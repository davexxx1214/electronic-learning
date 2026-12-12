"""Run with Python Playwright and Chrome against the local pnpm dev server."""
from pathlib import Path

from playwright.sync_api import sync_playwright, expect


OUT = Path(__file__).resolve().parents[1] / ".cache" / "seasons"
URL = "http://127.0.0.1:5188/lab/balance/"


def check(page):
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    # Test-only login fixture, isolated to this browser context.
    page.route("**/themes/auth-config.js", lambda route: route.fulfill(
        content_type="application/javascript",
        body="window.__GRID_AUTH_CONFIG__ = {username:'test',password:'test'};",
    ))
    page.goto(URL)
    page.locator("#auth-username").fill("test")
    page.locator("#auth-password").fill("test")
    page.locator(".auth-submit").click()
    page.wait_for_selector('#app[data-ready="1"]:not([data-loading])', timeout=45000)
    trigger = page.get_by_test_id("theme-btn")
    menu = page.get_by_test_id("theme-menu")
    expect(trigger).to_be_visible()
    page.evaluate("window.initialSession = __lab.session; void 0")

    def snapshot():
        return page.evaluate("""() => {
          const {world, session} = __lab;
          const weather = world.root.getObjectByName('season-weather');
          const tree = world.root.children.flatMap(o => o.children).find(o => o.instanceColor);
          const town = world.root.children.find(o => o.isMesh && !o.isInstancedMesh &&
              !o.geometry.index && o !== world.yardRest && o.material.vertexColors);
          const checksum = attr => attr.array.reduce((sum, x, i) => sum + x * (i % 7), 0);
          return {
            id: __gridTheme.get(), visible: weather.visible,
            snow: weather.material.uniforms.uWinter.value,
            ground: checksum(world.terrain.ground.geometry.attributes.color),
            trees: checksum(tree.instanceColor),
            buildings: checksum(town.geometry.attributes.color),
            yard: checksum(world.yardRest.geometry.attributes.color),
            sameSession: session === window.initialSession,
          };
        }""")

    before = snapshot()
    assert before["id"] == "spring"
    OUT.mkdir(exist_ok=True, parents=True)
    for season in ("summer", "autumn", "winter", "spring"):
        trigger.click()
        expect(menu).to_be_visible()
        page.get_by_test_id("theme-opt-" + season).click()
        expect(menu).to_be_hidden()
        page.mouse.move(10, 500)
        page.wait_for_function("() => __lab.stage.time > 0")
        state = snapshot()
        assert state["id"] == season and state["sameSession"]
        assert state["visible"] == (season != "summer")
        assert state["snow"] == (season == "winter")
        assert state["yard"] == before["yard"]
        assert (state["buildings"] != before["buildings"]) == state["snow"]
        if season == "spring":
            assert state == before, "Returning to spring must restore every sampled color"
        else:
            assert state["trees"] != before["trees"] and state["ground"] != before["ground"]
        if state["snow"]:
            time = "__lab.world.root.getObjectByName('season-weather').material.uniforms.uTime.value"
            page.wait_for_function(f"() => {time} > {page.evaluate(time)}")
        page.screenshot(path=OUT / f"{season}.png")

    trigger.click()
    page.keyboard.press("ArrowRight")
    page.keyboard.press("ArrowDown")
    page.keyboard.press("Enter")
    assert snapshot()["id"] == "winter"
    page.emulate_media(reduced_motion="reduce")
    page.reload()
    page.wait_for_selector('#app[data-ready="1"]:not([data-loading])', timeout=45000)
    expect(trigger).to_be_visible()
    saved = snapshot()
    assert saved["id"] == "winter" and saved["snow"] and not saved["visible"]
    for width, height in [(390, 844), (844, 390)]:
        page.set_viewport_size({"width": width, "height": height})
        trigger.click()
        expect(menu).to_be_visible()
        rect = menu.bounding_box()
        assert 0 <= rect["x"] <= width - rect["width"]
        assert 0 <= rect["y"] <= height - rect["height"]
        page.keyboard.press("Escape")
        expect(menu).to_be_hidden()
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        check(browser.new_page(viewport={"width": 1360, "height": 768}))
        browser.close()
    print("Season rendering, restoration, persistence, reduced motion and menu checks passed.")
