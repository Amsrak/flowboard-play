# Flowboard web links

The page that plays prototypes shared from [Flowboard](https://github.com/Amsrak/flowboard-plugin) with **Web Link…**.

A prototype is encrypted on its maker's device and stored in iCloud. The key is in the link after the `#`, which
browsers don't send to any server, so only people with the link can open it. This page fetches the prototype, unlocks
it and plays it in a sandboxed frame.

`config.js` holds CloudKit API tokens. They are public by design: they only let this page read what anyone may read.

To report a link, use **Report** under the prototype, or [open an issue](https://github.com/Amsrak/flowboard-plugin/issues).
