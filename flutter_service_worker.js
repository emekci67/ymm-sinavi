'use strict';
const ON_EK = 'ymm-';
const SURUM = ON_EK + '699e394cf3a0';
const ON_BELLEK = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/fonts/Nunito-Bold.ttf", "assets/assets/fonts/Nunito-ExtraBold.ttf", "assets/assets/fonts/Nunito-Regular.ttf", "assets/assets/fonts/Nunito-SemiBold.ttf", "assets/assets/icerik/bulten_2018.bin", "assets/assets/icerik/bulten_2019.bin", "assets/assets/icerik/bulten_2020.bin", "assets/assets/icerik/bulten_2021.bin", "assets/assets/icerik/bulten_2022.bin", "assets/assets/icerik/bulten_2023.bin", "assets/assets/icerik/bulten_2024.bin", "assets/assets/icerik/bulten_2025.bin", "assets/assets/icerik/bulten_2026.bin", "assets/assets/icerik/bulten_dizin.bin", "assets/assets/icerik/buyuk_vaka.bin", "assets/assets/icerik/cikmis_01.bin", "assets/assets/icerik/cikmis_02.bin", "assets/assets/icerik/cikmis_03.bin", "assets/assets/icerik/cikmis_04.bin", "assets/assets/icerik/cikmis_05.bin", "assets/assets/icerik/cikmis_06.bin", "assets/assets/icerik/cikmis_07.bin", "assets/assets/icerik/cikmis_08.bin", "assets/assets/icerik/cikmis_09.bin", "assets/assets/icerik/cikmis_10.bin", "assets/assets/icerik/cikmis_ozet.bin", "assets/assets/icerik/cikmis_tekrar.bin", "assets/assets/icerik/dby.bin", "assets/assets/icerik/kart.bin", "assets/assets/icerik/klasik.bin", "assets/assets/icerik/konu_01.bin", "assets/assets/icerik/konu_02.bin", "assets/assets/icerik/konu_03.bin", "assets/assets/icerik/konu_04.bin", "assets/assets/icerik/konu_05.bin", "assets/assets/icerik/konu_06.bin", "assets/assets/icerik/konu_07.bin", "assets/assets/icerik/konu_08.bin", "assets/assets/icerik/konu_09.bin", "assets/assets/icerik/konu_10.bin", "assets/assets/icerik/konu_EK.bin", "assets/assets/icerik/manifest.bin", "assets/assets/icerik/ozgun_deneme.bin", "assets/assets/icerik/parametre.bin", "assets/assets/icerik/rehber.bin", "assets/assets/icerik/sinav.bin", "assets/assets/icerik/test_01.bin", "assets/assets/icerik/test_02.bin", "assets/assets/icerik/test_03.bin", "assets/assets/icerik/test_04.bin", "assets/assets/icerik/test_05.bin", "assets/assets/icerik/test_06.bin", "assets/assets/icerik/test_07.bin", "assets/assets/icerik/test_08.bin", "assets/assets/icerik/test_09.bin", "assets/assets/icerik/test_10.bin", "assets/assets/simge/abacus.png", "assets/assets/simge/balance_scale.png", "assets/assets/simge/bank.png", "assets/assets/simge/bar_chart.png", "assets/assets/simge/bookmark.png", "assets/assets/simge/books.png", "assets/assets/simge/briefcase.png", "assets/assets/simge/bullseye.png", "assets/assets/simge/calendar.png", "assets/assets/simge/card_index_dividers.png", "assets/assets/simge/chart_increasing.png", "assets/assets/simge/check_mark_button.png", "assets/assets/simge/classical_building.png", "assets/assets/simge/coin.png", "assets/assets/simge/compass.png", "assets/assets/simge/cross_mark.png", "assets/assets/simge/fire.png", "assets/assets/simge/gear.png", "assets/assets/simge/graduation_cap.png", "assets/assets/simge/high_voltage.png", "assets/assets/simge/hourglass_not_done.png", "assets/assets/simge/joker.png", "assets/assets/simge/label.png", "assets/assets/simge/ledger.png", "assets/assets/simge/light_bulb.png", "assets/assets/simge/locked_with_key.png", "assets/assets/simge/magnifying_glass_tilted_left.png", "assets/assets/simge/memo.png", "assets/assets/simge/money_bag.png", "assets/assets/simge/newspaper.png", "assets/assets/simge/open_book.png", "assets/assets/simge/party_popper.png", "assets/assets/simge/puzzle_piece.png", "assets/assets/simge/receipt.png", "assets/assets/simge/scroll.png", "assets/assets/simge/seedling.png", "assets/assets/simge/ship.png", "assets/assets/simge/speaker_high_volume.png", "assets/assets/simge/stopwatch.png", "assets/assets/simge/trophy.png", "assets/assets/simge/umbrella.png", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon.png", "index.html", "main.dart.js", "manifest.json", "version.json", "tasinma.js"];

self.addEventListener('install', (e) => {
  // Tüm dosyalar inmeden kurulum başarılı sayılmaz: biri bile inmezse yeni sürüm
  // etkinleşmez, eski (çalışan) sürüm ve önbelleği yerinde kalır; sonraki açılışta yeniden denenir.
  e.waitUntil(caches.open(SURUM)
    // no-cache: tarayıcının kendi önbelleğindeki eski kopya sunucuya sorulmadan alınmaz (değişmeyen dosya yeniden inmez)
    .then((c) => c.addAll(ON_BELLEK.map((u) => new Request(u, {cache: 'no-cache'}))))
    .catch((h) => caches.delete(SURUM).then(() => { throw h; }))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  // Yalnızca bu uygulamanın eski sürümleri silinir (aynı alan adındaki başka önbelleklere dokunulmaz).
  e.waitUntil(caches.keys()
    .then((anahtarlar) => Promise.all(anahtarlar
      .filter((k) => k.startsWith(ON_EK) && k !== SURUM)
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const istek = e.request;
  if (istek.method !== 'GET') return;
  if (istek.mode === 'navigate') {
    // Sayfa: önce ağ (güncel sürüm); ağ yoksa ya da sunucu hata (5xx) dönerse önbellekteki index.html
    const sakli = () => caches.match('index.html');
    e.respondWith(fetch(istek).then((y) => (y.status >= 500 ? sakli().then((k) => k || y) : y)).catch(sakli));
    return;
  }
  e.respondWith(caches.match(istek).then((kayit) => kayit || fetch(istek).then((yanit) => {
    if (yanit && (yanit.ok || yanit.type === 'opaque')) {
      const kopya = yanit.clone();
      caches.open(SURUM).then((c) => c.put(istek, kopya));
    }
    return yanit;
  })));
});
