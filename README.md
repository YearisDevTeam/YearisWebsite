# Tales of Yearis website

A static site for GitHub Pages. No build step.

## Put it online

1. Create a public repository on GitHub, for example `tales-of-yearis`.
2. Choose **Add file > Upload files** and drag in everything inside this folder (not the folder itself). Commit.
3. Open **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/tales-of-yearis/`.

## Release the launcher

1. In the repository, open **Releases > Draft a new release**.
2. Attach `Yearis-Launcher.exe` and `Yearis-Launcher.apk`. Use a hyphen, not a space, in the file names. Publish.
3. Edit `config.js` and paste the two links. The example links in that file always point to the newest release.

Do not upload the games to the repository itself: GitHub blocks files over 100 MB there. Releases accept files up to 2 GB.

## Edit the text

- Wiki (legends, factions, history, lore): `assets/yearis-data.js`
- Game pages: the matching `.html` file

Fonts: Grenze Gotisch and Alegreya Sans, both under the SIL Open Font License.
