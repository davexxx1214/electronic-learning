"""Test the login lifecycle locally or through a loopback SSH forward."""
from pathlib import Path
import sys

from playwright.sync_api import expect, sync_playwright
from grid_login import credentials, login


OUT = Path(__file__).resolve().parents[1] / ".cache" / "login"
OUT.mkdir(parents=True, exist_ok=True)
base = 'http://127.0.0.1:' + str(int(sys.argv[1]) if len(sys.argv)>1 else 5188)
mode = 'production' if len(sys.argv)>1 else 'development'


def check(browser):
    errors = []
    context = browser.new_context(viewport={'width': 390, 'height': 735}, is_mobile=True, has_touch=True)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("localStorage.setItem('tabletop-grid-auth-v1', '1')")
    page.goto(base + '/')
    expect(page.get_by_test_id("auth-card")).to_be_visible()
    assert not page.evaluate("!!window.__lab || !!window.__GRID_AUTH_CONFIG__")
    entry = page.locator('meta[name="grid-entry"]').get_attribute('content')
    assert context.request.get(base+entry).status == 401
    page.wait_for_timeout(420)
    page.screenshot(path=OUT / 'portrait.png')
    page.set_viewport_size({'width': 735, 'height': 390})
    expect(page.get_by_test_id('auth-submit')).to_be_in_viewport()
    page.set_viewport_size({'width': 390, 'height': 735})
    remember = page.get_by_test_id('auth-remember')
    expect(remember).not_to_be_checked()
    remember.check()
    with page.expect_response('**/api/grid-session') as response:
        login(page, mode)
    assert response.value.headers['x-session-remaining'] == '86400'
    expect(page.get_by_test_id("mobile-catalog")).to_be_visible()
    assert context.request.get(base+entry).status == 200
    page.goto(base + '/lab/balance/')
    page.wait_for_selector('#app[data-ready="1"]:not([data-loading])', timeout=45000)
    expect(page.get_by_test_id('theme-btn')).to_be_visible()
    second = context.new_page()
    second.goto(base + '/lab/pv/')
    expect(second.get_by_test_id("auth-card")).to_be_visible()
    assert second.locator('#auth-username').input_value() == credentials(mode)['username']
    assert not second.locator('#auth-password').input_value()
    second.close()
    remaining = int(context.request.get(base + '/api/grid-session').headers['x-session-remaining'])
    assert 0 < remaining < 86400
    page.get_by_test_id('mobile-more-btn').tap()
    page.locator('.mob-more-item', has_text='退出登录').tap()
    expect(page.get_by_test_id('auth-card')).to_be_visible()
    assert context.request.get(base+entry).status == 401
    expect(remember).to_be_checked()
    assert page.locator('#auth-username').input_value() == credentials(mode)['username']
    assert not page.locator('#auth-password').input_value()
    remember.uncheck()
    page.reload()
    expect(remember).not_to_be_checked()
    assert not page.locator('#auth-username').input_value()
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel='chrome', args=['--enable-unsafe-swiftshader'])
        check(b)
        b.close()
    print('Login, 24-hour expiry, username recall and removal, deep link, new tab, and logout passed.')
