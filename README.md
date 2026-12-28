# Tales of Yearis website

A static site for GitHub Pages. No build step.

## Update the site

Choose **Add file > Upload files**, drag in everything inside this folder (not the folder itself) and commit. Files with the same name are replaced.

## Release a new game version

Edit the release (tag `MOBA` or `RTS`), attach the new file, delete the old one and update the release. The website finds the newest .exe and .apk by itself. Keep the version number in the file name, for example `5.40.0`.

When Yearis Launcher is ready, make a release with the tag `launcher`. Its download buttons then appear on the home page.

## Edit the text

- Wiki (legends, factions, history, lore): `assets/yearis-data.js`
- Game pages: the matching `.html` file

Fonts: Grenze Gotisch and Alegreya Sans, both under the SIL Open Font License.
