import { sdk } from '@farcaster/miniapp-sdk';
import './style.css';

const status = document.querySelector<HTMLParagraphElement>('#status')!;

async function init() {
  const inMiniApp = await sdk.isInMiniApp();
  if (inMiniApp) {
    const ctx = await sdk.context;
    status.textContent = `Hello, ${ctx.user.username ?? `fid ${ctx.user.fid}`}!`;
  } else {
    status.textContent = 'Running outside Farcaster (plain browser).';
  }
  // Hide the Farcaster splash screen. Without this the app stays on the splash.
  await sdk.actions.ready();
}

init().catch((err) => {
  status.textContent = `Error: ${err instanceof Error ? err.message : String(err)}`;
  void sdk.actions.ready();
});
