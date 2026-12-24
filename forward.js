// open.wim.so: with the WIM app installed the phone opens the app and this page is never seen.
// Without it: ?get=1 (the "Get the app" button) goes to the store, every other address to the same one on www.wim.so.
;(function () {
  var APPLE = "https://apps.apple.com/app/wim-so/id6835461273"
  var PLAY = "" // the Google Play address once the Android app is public
  var q = location.search.replace(/^\?/, "").split("&").filter(Boolean)
  var get = q.indexOf("get=1") >= 0
  q = q.filter(function (x) { return x !== "get=1" })
  // The host is fixed, so this can only ever lead to www.wim.so.
  var path = "/" + location.pathname.replace(/^\/+/, "").replace(/\.html$/, "")
  if (path === "/404" || path === "/index") path = "/"
  var web = "https://www.wim.so" + path + (q.length ? "?" + q.join("&") : "") + location.hash
  var ua = navigator.userAgent
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  location.replace(get && ios ? APPLE : get && /Android/.test(ua) && PLAY ? PLAY : web)
})()
