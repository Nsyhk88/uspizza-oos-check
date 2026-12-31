# US Pizza live OOS check

Search an item and see every menu, set, choice and add-on that has it, read live from the US Pizza app. It only reads the menu. It can't open or close anything.

## On your computer

1. Install [Node.js](https://nodejs.org/) (LTS), if you haven't.
2. Double-click `start.bat`. A page opens in your browser.
3. Choose the outlet, wait for the menu to load, then search the item.

- **Ran out: what to close** lists what is still on in the app.
- **It's back: what to open** lists what is still off.
- **Refresh from app** reads the menu again after you make changes. It also refreshes by itself every 5 minutes while the page is open.

Keep the black window open while you use it.

`public/ingredients.js` holds the ingredients the app doesn't list, such as mushroom inside each pizza. Update it when a recipe changes.

## Online, with a link

Put this folder in a GitHub repo, then choose one:

- **Vercel:** Add New > Project, pick the repo, Framework Preset: Other, Deploy.
- **Render:** New > Web Service, pick the repo, Build Command: leave empty or `npm install`, Start Command: `npm start`.

Anyone with the link can open it. It shows outlet names and what is on or off in the app.
