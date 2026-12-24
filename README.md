# open.wim.so

Links to `open.wim.so/...` open the same content in the WIM app. Without the app they lead to the same address on `www.wim.so`.

- `.well-known/apple-app-site-association` and `.well-known/assetlinks.json`: tell iPhones and Android phones that the WIM app may open these links.
- `forward.js`: the forwarding for everyone without the app. It can only lead to `www.wim.so` or the app stores.
- Served by GitHub Pages. DNS: CNAME `open` to `wim-music.github.io`.
