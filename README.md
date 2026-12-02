# Screen Buddy 

A tiny cartoon buddy that lives in the corner of your browser. Open a distracting site (Instagram by default) and she gets angry, hops up to your tab, says bye, and closes it.

## Install

Works in Chrome, Edge and Brave.

1. Get the code:
   ```
   git clone https://github.com/swastiranjan/screen-buddy.git
   ```
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the `screen-buddy` folder.

Keep the folder where it is, since the browser loads the extension straight from it.

## Customize

- **Sites that trigger the goodbye:** edit `BLOCKED_SITES` in `content.js`.
- **Where she lands above the tab:** tweak the three numbers at the top of `background.js`. They were tuned for Windows at 125% display scaling.
- **Your own character:** replace `buddy.png` with a transparent PNG.

After any change, reload the extension on `chrome://extensions` and reopen the page.

## Files

| File | Job |
|------|-----|
| `manifest.json` | Extension config |
| `content.js` | Draws the buddy and plays the animations |
| `background.js` | Closes the tab and estimates the tab's position |
| `buddy.png` | The character artwork |

## Demo
https://github.com/user-attachments/assets/92fe73ab-c0c2-458e-bfa1-bb0828bd3de8



