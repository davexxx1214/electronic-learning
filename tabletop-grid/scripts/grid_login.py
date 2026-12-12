"""Browser login for the local test server. Never print credentials or pass them as CLI arguments."""
import json
from pathlib import Path
import subprocess
from urllib.parse import urlparse


def credentials(mode='development'):
    source = """
      import {loadEnv} from 'vite';
      const env = loadEnv(process.argv[1], process.cwd(), 'VITE_AUTH_');
      process.stdout.write(JSON.stringify({
        username: env.VITE_AUTH_USERNAME, password: env.VITE_AUTH_PASSWORD
      }));
    """
    raw = subprocess.check_output(['node', '--input-type=module', '-e', source, mode],
                                  cwd=Path(__file__).resolve().parents[1])
    data = json.loads(raw)
    if not data.get('username') or not data.get('password'):
        raise RuntimeError('Missing login configuration in .env')
    return data


def login(page, mode='development'):
    if urlparse(page.url).hostname not in ('127.0.0.1', 'localhost'):
        raise ValueError('Use a local server or SSH tunnel for login tests')
    data = credentials(mode)
    page.locator('#auth-username').fill(data['username'])
    page.locator('#auth-password').fill(data['password'])
    with page.expect_response('**/api/grid-session') as response:
        page.locator('.auth-submit').click()
    assert response.value.status == 204, response.value.status
    page.wait_for_selector('#app[data-ready="1"]:not([data-loading])', timeout=45000)
