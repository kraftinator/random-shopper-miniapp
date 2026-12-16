import { sdk } from '@farcaster/miniapp-sdk';
import './style.css';

// Backend base URL. Dev: Vite proxies /api to Rails. Prod: set VITE_API_URL to the Heroku URL.
const API_URL = import.meta.env.VITE_API_URL ?? '/api';

const status = document.querySelector<HTMLParagraphElement>('#status')!;
const verified = document.querySelector<HTMLParagraphElement>('#verified')!;

async function init() {
  const inMiniApp = await sdk.isInMiniApp();
  if (!inMiniApp) {
    status.textContent = 'Running outside Farcaster (plain browser).';
    await sdk.actions.ready();
    return;
  }

  // Display only: context is unverified.
  const ctx = await sdk.context;
  status.textContent = `Hello, ${ctx.user.username ?? `fid ${ctx.user.fid}`}!`;
  await sdk.actions.ready();

  // Trusted identity: backend verifies the Quick Auth token.
  verified.textContent = 'Verifying with backend…';
  try {
    const res = await sdk.quickAuth.fetch(`${API_URL}/me`);
    if (!res.ok) throw new Error(`backend returned ${res.status}`);
    const me: { fid: number } = await res.json();
    verified.textContent = `✅ Backend verified fid ${me.fid}`;
  } catch (err) {
    verified.textContent = `❌ Verification failed: ${err instanceof Error ? err.message : String(err)}`;
  }
}

init().catch((err) => {
  status.textContent = `Error: ${err instanceof Error ? err.message : String(err)}`;
  void sdk.actions.ready();
});
