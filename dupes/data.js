// One entry per original, in the order they show under "Featured".
// price = regular US list price of the original.
// buy = where to get it, best option first: [price, store, link, condition, checked, note]
//   checked: 1 = we opened that shop on the CHECKED date and it was in stock. 0 = price came from a search listing.
//   An original's `buy` is optional and lists cheaper places for the real thing.
// img = file name in img/ (without .webp), or null if there's no photo. credit = for photos that need one.
// aka = extra words people might search for. note = why it works, catch = what you give up.
// Only list products sold under their own brand, no counterfeits. Skip big-name stores and use small shops.
const CHECKED = 'December 29, 2026';
const ITEMS = [
  // Consoles
  {name:'PlayStation 5 (disc)', cat:'Consoles', price:649.99, img:'ps5', aka:'ps5 sony playstation5', dupes:[
    {name:'PS5 Slim (disc), refurbished', img:'ps5', aka:'ps5 sony', note:'The same console with the disc drive, tested and graded A.', catch:"It's used, so expect a shorter warranty than new.", buy:[
      [399.95,'eStarland','https://www.estarland.com/product-description/Playstation5/Sony-PlayStation-5-Slim-Refurbished-System---Grade-A/76831','Refurbished',0]]},
    {name:'PS5 Slim Digital, used', img:'ps5-digital', aka:'ps5 sony', note:'Bought from people on Swappa, which checks listings and covers you through PayPal.', catch:'No disc drive, so no used games. Prices run up to about $500.', buy:[
      [445,'Swappa','https://swappa.com/listings/playstation-5-slim-digital-edition','Used',0],
      [384.95,'eStarland','https://www.estarland.com/product-description/Playstation5/PlayStation-5-Slim-Digital-Edition-Refurbished-System---Grade-A/78228','Refurbished',0,'Out of stock last time, worth a look']]}]},
  {name:'Steam Deck OLED 512GB', cat:'Consoles', price:789, img:null, aka:'valve steamdeck handheld pc', buy:[
    [607,'Swappa','https://swappa.com/listings/steam-deck-oled','Used',0]], dupes:[
    {name:'ROG Xbox Ally 512GB, used', img:'rog-xbox-ally', aka:'asus handheld pc windows', note:'Windows handheld with a 1080p 120Hz screen. Runs Steam, Xbox and Epic games.', catch:'LCD instead of OLED, and Windows is fussier than SteamOS.', review:["Tom's Hardware",'https://www.tomshardware.com/video-games/handheld-gaming/best-pc-gaming-handhelds'], buy:[
      [420,'Swappa','https://swappa.com/listings/asus-rog-xbox-ally','Used',0]]}]},
  {name:'Nintendo Switch 2', cat:'Consoles', price:499.99, img:'switch-2', aka:'ns2', buy:[
    [465,'Back Market','https://www.backmarket.com/en-us/p/switch-2','Refurbished',0]], dupes:[
    {name:'Nintendo Switch Lite, refurbished', img:'switch-lite', aka:'handheld', note:'Cheapest way into the original Switch library.', catch:"Handheld only, no TV. Can't play Switch 2 games.", buy:[
      [192.44,'Reebelo','https://reebelo.com/collections/nintendo-switch-lite-handheld-gaming-console','Refurbished',1,'Yellow'],
      [138,'Swappa','https://swappa.com/listings/nintendo-switch-lite','Used',0]]},
    {name:'Switch OLED, used', img:'switch-oled', aka:'nintendo', note:'Best screen of the original Switches, and it works on a TV.', catch:"Can't play Switch 2 games.", buy:[
      [205,'Swappa','https://swappa.com/listings/nintendo-switch-oled','Used',0],
      [314.94,'Reebelo','https://reebelo.com/collections/nintendo-switch-oled-model-handheld-gaming-console','Refurbished',1,'White']]}]},
  {name:'Xbox Series X (disc)', cat:'Consoles', price:799.99, img:'xbox-series-x', aka:'microsoft xsx', buy:[
    [535,'Swappa','https://swappa.com/listings/xbox-series-x','Used',0]], dupes:[
    {name:'Xbox Series S, used', img:'xbox-series-s', aka:'microsoft xss', note:'Plays the same current-gen games for well under half the price.', catch:'Lower resolution and no disc drive.', buy:[
      [309,'Swappa','https://swappa.com/listings/xbox-series-s','Used',0]]}]},
  {name:'PlayStation Portal', cat:'Consoles', price:249, img:'ps-portal', aka:'sony ps5 remote play handheld', buy:[
    [157.95,'eStarland','https://www.estarland.com/product-description/Playstation5/Playstation-5-Portal-Remote-Player-Refurbished---Grade-A/80671','Refurbished',0]], dupes:[
    {name:'GameSir G8 Plus', img:'gamesir-g8b', aka:'phone controller mobile', note:'Full-size grips and Hall effect sticks that clamp onto your phone or a small tablet.', catch:'Uses your phone screen and battery. Not an official PlayStation product.', review:['Pocket-lint','https://www.pocket-lint.com/gamesir-g8-plus-mfi-type-c-controller-review/'], buy:[
      [79.99,'GameSir','https://gamesir.com/products/gamesir-g8-plus-mfi/buy','New',0]]},
    {name:'Backbone One USB-C, refurbished', img:'backbone-one', aka:'phone controller mobile', note:'Turns a USB-C phone into a PS5 Remote Play handheld. Slimmer than the GameSir.', catch:'Uses your phone screen and battery.', review:['TechRadar','https://www.techradar.com/gaming/best-playstation-portal-alternatives'], buy:[
      [60.49,'Reebelo','https://reebelo.com/collections/backbone-one-mobile-gaming-controller-usb-c','Refurbished',1,'Black']]}]},

  // Gaming gear
  {name:'Xbox Elite Controller Series 2', cat:'Gaming gear', price:199.99, img:'xbox-elite-2', aka:'microsoft gamepad paddles', buy:[
    [139.99,'Reebelo','https://reebelo.com/collections/microsoft-xbox-elite-wireless-controller-series-2','Refurbished',1,'White. Black is $151.94'],
    [109.95,'eStarland','https://www.estarland.com/product-description/XboxSeriesX/Xbox-Series-X-Red-Elite-Series-2-Refurbished-Controller---Grade-A/79621','Refurbished',0,'Red']], dupes:[
    {name:'8BitDo Ultimate 2 Wireless', img:'8bitdo-ultimate-2', aka:'gamepad pc', note:'TMR sticks, back paddles and a charging dock.', catch:"PC and Android only. It won't work on an Xbox.", buy:[
      [59.99,'8BitDo','https://shop.8bitdo.com/products/8bitdo-ultimate-2','New',1]]},
    {name:'GameSir G7 Pro', img:'gamesir-g7-pro', aka:'gamepad', note:'Works on Xbox and PC, with TMR sticks and back buttons.', catch:'Wired only on Xbox. Wireless is for PC and phones.', buy:[
      [79.99,'GameSir','https://gamesir.com/products/gamesir-g7-pro/buy','New',0]]}]},
  {name:'Switch 2 Pro Controller', cat:'Gaming gear', price:89.99, img:'switch-2-pro', aka:'nintendo gamepad', dupes:[
    {name:'8BitDo Ultimate 2 Bluetooth', img:'8bitdo-ultimate-2-bt', aka:'nintendo gamepad', note:'Works on Switch, Switch 2 and PC, and comes with a charging dock.', catch:'Shorter battery life than the official one.', review:['Gfinity','https://www.gfinityesports.com/article/8bitdo-ultimate-2-vs-switch-2-pro-controller'], buy:[
      [69.99,'8BitDo','https://shop.8bitdo.com/products/8bitdo-ultimate-2-bluetooth-controller','New',1]]}]},
  {name:'SteelSeries Arctis Nova Pro Wireless', cat:'Gaming gear', price:349.99, img:'arctis-nova-pro', aka:'gaming headset headphones', dupes:[
    {name:'Logitech G Pro X 2 Lightspeed, refurbished', img:'logitech-pro-x2', aka:'gaming headset headphones wireless', note:'Wireless with 50mm graphene drivers. Works with PC, PS5 and Switch.', catch:'No noise cancelling and no swappable battery.', buy:[
      [104.99,'Secondipity','https://secondipity.com/products/logitech-g-pro-x-2-wireless-gaming-headset-981-001268','Refurbished',1,'White']]},
    {name:'Astro A50 Gen 5, refurbished', img:'astro-a50', aka:'gaming headset headphones wireless logitech', note:'Charges on a base station and switches between Xbox, PS5 and PC like the Arctis does.', catch:'No noise cancelling, and it needs the base station nearby.', buy:[
      [152.50,'Secondipity','https://secondipity.com/products/refurbished-astro-a50-gen-5-65533-black-english','Refurbished',1]]}]},
  {name:'Wooting 60HE v2', cat:'Gaming gear', price:179.99, img:'wooting-60he', aka:'keyboard hall effect rapid trigger', dupes:[
    {name:'Keychron K2 HE', img:'keychron-k2-he', aka:'keyboard hall effect rapid trigger', note:'Magnetic switches with rapid trigger, and it works wirelessly.', catch:'Bigger than a 60% board.', buy:[
      [103.99,'Keychron','https://www.keychron.com/products/keychron-k2-he-wireless-magnetic-switch-keyboard','New',1,'Price depends on the version']]},
    {name:'DrunkDeer A75 Pro', img:'drunkdeer-a75', aka:'keyboard hall effect rapid trigger', note:'Magnetic switches with rapid trigger, plus arrow and function keys.', catch:'Wired only.', buy:[
      [116.99,'DrunkDeer','https://drunkdeer.com/products/drunkdeer-a75-pro-wired-actuation-distance-adjustable-magnetic-switch-keyboard','New',1]]}]},
  {name:'Logitech G Pro X Superlight 2', cat:'Gaming gear', price:159.99, img:'superlight-2', aka:'gaming mouse gpx wireless', buy:[
    [71.10,'Secondipity','https://secondipity.com/products/used-g-pro-x-superlight-2-lightspeed-gaming-mouse-magenta-2-4ghz-215-910-006795','Refurbished',1,'Magenta']], dupes:[
    {name:'Lemokey G1', img:'lemokey-g1', aka:'gaming mouse wireless keychron', note:'55g wireless mouse with an 8K polling rate, from the people behind Keychron.', catch:'Smaller name, so fewer skates and grips made for it.', buy:[
      [55.24,'Keychron','https://www.keychron.com/products/lemokey-g1-wireless-mouse','New',1]]},
    {name:'Logitech G703, refurbished', img:'logitech-g703', aka:'gaming mouse wireless', note:'Older Logitech with the Hero 25K sensor and a comfy right-handed shape.', catch:'95g, so a lot heavier than a Superlight.', buy:[
      [39.60,'Secondipity','https://secondipity.com/products/refurbished-g703-lightspeed-wireless-gaming-mouse-with-hero-25k-sensor-black-2-4ghz-910-5644','Refurbished',1]]}]},

  // Tech
  {name:'AirPods Max 2', cat:'Tech', price:549, img:'airpods-max-2', aka:'apple headphones anc noise cancelling', dupes:[
    {name:'AirPods Max (2020), refurbished', img:'airpods-max-1', aka:'apple headphones anc noise cancelling', note:'Same look and most of the same feel, from the first generation.', catch:'Older chip and a Lightning port. Graded Good, so expect some wear.', buy:[
      [262.99,'Reebelo','https://reebelo.com/collections/apple-airpods-max','Refurbished',1,'Sky Blue. Space Grey is $297.94']]},
    {name:'Soundcore Space One', img:'space-one', aka:'headphones anc noise cancelling anker', note:'Noise cancelling and 40 hours of battery with it on.', catch:'Plastic build, and no Apple device switching.', review:["Tom's Guide",'https://tomsguide.com/reviews/anker-soundcore-space-one'], buy:[
      [99.99,'Soundcore','https://www.soundcore.com/products/space-one-a3035011','New',1]]}]},
  {name:'AirPods Pro 3', cat:'Tech', price:249, img:'airpods-pro-3', aka:'apple earbuds anc noise cancelling', buy:[
    [149.88,'Reebelo','https://reebelo.com/collections/apple-airpods-pro-3','Refurbished',1],
    [176,'Back Market','https://www.backmarket.com/en-us/p/airpods-pro-3','Refurbished',0]], dupes:[
    {name:'EarFun Air Pro 4', img:'earfun-air-pro-4', aka:'earbuds anc noise cancelling', note:'Adaptive noise cancelling.', catch:'No Apple device switching or heart rate tracking.', buy:[
      [79.99,'EarFun','https://www.myearfun.com/headphones/earfun-air-pro-4-adaptive-anc-true-wireless-earbuds-black','New',1]]},
    {name:'Soundcore Liberty 4 NC', img:'liberty-4-nc', aka:'earbuds anc noise cancelling anker', note:'Strong noise cancelling for the price.', catch:'No Apple device switching or heart rate tracking.', review:['NBC Select','https://www.nbcnews.com/select/shopping/soundcore-liberty-4-nc-deal-of-the-day-2026-rcna262109'], buy:[
      [99.99,'Soundcore','https://www.soundcore.com/products/liberty-4-nc-a3947z11','New',1]]}]},
  {name:'Sony WH-1000XM6', cat:'Tech', price:459.99, img:'sony-xm6', aka:'xm6 headphones anc noise cancelling', buy:[
    [303.98,'Reebelo','https://reebelo.com/collections/sony-wh-1000xm6-wireless-noise-cancelling-headphones','Refurbished',1],
    [340.20,'Beach Camera','https://www.beachcamera.com/products/sony-wh-1000xm6-best-wireless-noise-canceling-headphones-black-open-box-1','Open box',1]], dupes:[
    {name:'Sony WH-1000XM4, refurbished', img:'sony-xm4', aka:'xm4 headphones anc noise cancelling', note:'Two generations back and still great at blocking noise. Folds up small, too.', catch:'Weaker call mics and older noise cancelling.', buy:[
      [186.23,'Reebelo','https://reebelo.com/collections/sony-wh-1000xm4-wireless-noise-cancelling-headphones','Refurbished',1,'Midnight Blue']]},
    {name:'1More SonoFlow Pro HQ51', img:null, aka:'headphones anc noise cancelling', note:'Over-ear noise cancelling headphones for under $90.', catch:"Don't expect Sony-level noise cancelling or call quality.", buy:[
      [87.99,'1More','https://usa.1more.com/products/1more-sonoflow-pro-wireless-anc-over-ear-headphones-hq51','New',0]]}]},
  {name:'Apple Watch Series 12', cat:'Tech', price:399, img:'apple-watch', aka:'smartwatch fitness tracker iwatch', buy:[
    [268,'Swappa','https://swappa.com/listings/apple-watch-series-12-42mm','Used',0,'42mm']], dupes:[
    {name:'Amazfit Bip 6', img:'bip-6', aka:'smartwatch fitness tracker', note:'AMOLED screen, GPS and up to 14 days on a charge.', catch:"Far fewer apps, and you can't reply to iMessages.", buy:[
      [69.99,'Amazfit','https://us.amazfit.com/products/bip-6','New',1]]},
    {name:'Amazfit Bip Max', img:'bip-max', aka:'smartwatch fitness tracker', note:'Bigger 2.07 inch screen and up to 20 days of battery.', catch:"It's a large watch. Same app limits as the Bip 6.", buy:[
      [89.99,'Amazfit','https://us.amazfit.com/products/bip-max','New',1]]}]},
  {name:'Logitech MX Master 4', cat:'Tech', price:119.99, img:'mx-master-4', aka:'office mouse wireless', dupes:[
    {name:'Keychron M6 8K', img:'keychron-m6', aka:'office mouse wireless', note:'Same shape idea with two scroll wheels, and good enough for games.', catch:'Cheaper-feeling plastic. Pick the 8K version on the page.', review:["Tom's Guide",'https://www.tomsguide.com/computing/mice/keychron-m6-8k-review'], buy:[
      [59.49,'Keychron','https://www.keychron.com/products/keychron-m6-wireless-mouse','New',1]]},
    {name:'Logitech MX Master 3S, refurbished', img:'mx-master-3s', aka:'office mouse wireless', note:'The one right before it, with the same shape and scroll wheel.', catch:'No haptic feedback. This is the Bluetooth version, so no USB dongle.', buy:[
      [62.99,'Secondipity','https://secondipity.com/products/used-mx-master-3s-bluetooth-edition','Refurbished',1]]}]},
  {name:'GoPro HERO13 Black', cat:'Tech', price:429, img:'gopro-13', aka:'action camera', buy:[
    [319,'MPB','https://www.mpb.com/en-us/product/gopro-hero13','Used',0]], dupes:[
    {name:'DJI Osmo Action 4, open box', img:'osmo-action-4', aka:'action camera', note:'Older DJI with a big sensor that holds up well in low light.', catch:"Someone opened the box first. GoPro mounts and lens mods may not fit.", buy:[
      [227.99,'Beach Camera','https://www.beachcamera.com/products/dji-osmo-action-4-standard-combo-4k-120fps-waterproof-action-camera-open-box','Open box',1]]}]},
  {name:'JBL Charge 6', cat:'Tech', price:199.95, img:'jbl-charge-6', aka:'bluetooth speaker portable', buy:[
    [139.95,'World Wide Stereo','https://www.worldwidestereo.com/products/jbl-charge-6-portable-bluetooth-speaker-black','New',1]], dupes:[
    {name:'Tribit StormBox Flow', img:'stormbox-flow', aka:'bluetooth speaker portable', note:'25W with long battery life.', catch:'Not as loud as the JBL.', buy:[
      [79.99,'Tribit','https://tribit.com/products/tribit-stormbox-flow-portable-speaker','New',1]]},
    {name:'Soundcore Boom 2', img:'boom-2', aka:'bluetooth speaker portable anker bass', note:'Built for bass.', catch:'Bulkier to carry.', buy:[
      [99.99,'Soundcore','https://www.soundcore.com/products/boom2-bluetooth-speaker-for-bass','New',1]]}]},
  {name:'JBL Boombox 4', cat:'Tech', price:549.95, img:'jbl-boombox-4', aka:'bluetooth speaker party', buy:[
    [399.95,'World Wide Stereo','https://www.worldwidestereo.com/products/jbl-boombox-4-portable-bluetooth-speaker-black','New',1]], dupes:[
    {name:'Tribit StormBox Blast 2', img:'stormbox-blast-2', aka:'bluetooth speaker party', note:'Big party speaker that also does karaoke.', catch:'Large and heavy, like the JBL.', buy:[
      [299.99,'Tribit','https://tribit.com/products/tribit-stormbox-blast-2-portable-bluetooth-speaker','New',1]]}]},

  // Streetwear
  {name:'Fear of God Essentials hoodie', cat:'Streetwear', price:150, img:'essentials-hoodie', aka:'fog sweatshirt pullover', buy:[
    [77,'Feature','https://feature.com/products/fall-core-2023-fear-of-god-essentials-essential-hoodie-gold-heather','New',1,'Gold Heather, XL only']], dupes:[
    {name:'Pro Club 13oz heavyweight hoodie', img:'pro-club-hoodie', aka:'sweatshirt pullover blank', note:'Thick blank hoodie with no logo, in lots of colors and sizes.', catch:'60% cotton, 40% polyester.', buy:[
      [42.99,'TFashionMart','https://tfashionmart.com/products/pro-club-mens-heavyweight-pullover-hoodie-13oz','New',1]]},
    {name:'Los Angeles Apparel HF09 hoodie', img:'la-apparel-hf09', aka:'sweatshirt pullover blank', note:'14oz, all cotton, in washed colors close to the Essentials look.', catch:'Stiff until you break it in.', buy:[
      [78,'LA Apparel','https://losangelesapparel.net/products/hf09-heavy-fleece-hoodie-garment-dye','New',1]]}]},
  {name:'Nike Tech Fleece Windrunner', cat:'Streetwear', price:140, img:'tech-fleece', aka:'zip hoodie jacket techfleece', buy:[
    [119.98,'DTLR','https://www.dtlr.com/products/nike-tech-fleece-windrunner-full-zip-air-max-jacket-ma-black-iq1013-010','New',1,'Air Max version in S, L and 2XL']], dupes:[
    {name:'Champion Powerblend full-zip', img:'champion-powerblend', aka:'zip hoodie', note:'Solid everyday zip-up.', catch:'Regular fleece, without the slim Tech look.', buy:[
      [39.06,'Outlet Shirts','https://outletshirts.com/champion-powerblend-full-zip-hoodie-s800.html','New',1]]},
    {name:'Nike Club Fleece full-zip', img:'club-fleece', aka:'zip hoodie', note:'Still Nike, for about a third of the price.', catch:'Looser cut and softer shape.', buy:[
      [44.99,'Caltone','https://www.caltone.net/products/nike-mens-club-full-zip-fleece-hoodie-fn3861-063','New',1,'Grey in S, XL and XXL'],
      [44.99,'Caltone','https://www.caltone.net/products/nike-mens-club-fleece-full-zip-hoodie-fn3861-297','New',1,'Beige in M and L']]}]},
  {name:'Carhartt WIP Double Knee pant', cat:'Streetwear', price:168, img:'carhartt-wip-dk', aka:'pants work skate trousers', buy:[
    [117,'Feature','https://feature.com/products/carhartt-wip-double-knee-pant-aged-canvas-peanut','New',1,'Peanut, 29x32 only']], dupes:[
    {name:'Dickies 85283 double knee', img:'dickies-85283', aka:'pants work skate trousers', note:'Loose fit and a skate staple. 30 sizes were in stock.', catch:'Twill, not heavy canvas.', buy:[
      [34.99,"Dave's New York",'https://davesnewyork.com/products/dickies-loose-fit-double-knee-pant-black','New',1]]},
    {name:'Carhartt B136 double-front', img:'carhartt-b136', aka:'pants work trousers', note:"12oz canvas from Carhartt's regular workwear line.", catch:'Fewer washes and colors than WIP.', buy:[
      [64.99,"Dave's New York",'https://davesnewyork.com/products/carhartt-b136-double-front-washed-duck-dungaree-carhartt-brown','New',1]]}]},
  {name:'North Face 1996 Retro Nuptse', cat:'Streetwear', price:380, img:'nuptse', aka:'tnf puffer jacket coat down winter', buy:[
    [279,'Backcountry','https://www.backcountry.com/the-north-face-1996-retro-nuptse-jacket-mens','New',0],
    [130,'Geartrade','https://geartrade.com/products/1996-retro-nuptse-jacket-mens-moss-greentnf-black-xxl-g-1035355','Used',1,'One left, green XXL']], dupes:[
    {name:'Quince Responsible Down puffer', img:'quince-puffer', aka:'puffer jacket coat winter', note:'Real down at under half the price.', catch:'Plain, so you lose the retro two-tone look.', buy:[
      [175,'Quince','https://www.quince.com/men/responsible-down-puffer-jacket?color=black','New',1]]}]},
  {name:"Arc'teryx Beta jacket", cat:'Streetwear', price:400, img:'arcteryx-beta', aka:'arcteryx rain shell gorpcore goretex', buy:[
    [320,'evo','https://www.evo.com/products/279050-arc-teryx-beta-jacket-men-s','New',0]], dupes:[
    {name:'Marmot PreCip Eco', img:'marmot-precip', aka:'rain jacket shell gorpcore', note:'Light waterproof shell for normal rain.', catch:'Thinner and less durable.', buy:[
      [77.99,'GearX','https://www.gearx.com/products/marmot-precip-eco-jacket-f24-zh9iu-arctic-navy','New',1,'Navy, size S only'],
      [49.50,'Geartrade','https://geartrade.com/products/marmot-precip-rain-jacket-mens-1736343','Used',1,'Older PreCip, one left, orange XXL']]},
    {name:'Marmot PreCip Evo Flex', img:'precip-evo-flex', aka:'rain jacket shell gorpcore', note:'Stretchier version of the PreCip, in stock in most sizes.', catch:'Not as tough as Gore-Tex.', buy:[
      [155,'GearX','https://www.gearx.com/products/marmot-precip-evo-flex-jacket-lc9oh-dark-steel','New',1,'Grey in M to XXL']]}]},
  {name:'Stüssy tee', cat:'Streetwear', price:45, img:'stussy-tee', aka:'stussy t-shirt tshirt', dupes:[
    {name:'Shaka Wear 7.5oz Max Heavyweight tee', img:'shaka-max', aka:'t-shirt tshirt blank', note:'Thick blank tee that costs less than lunch.', catch:'No graphic. Shipping is extra, so buy a few at once.', buy:[
      [6.37,'BlankStyle','https://www.blankstyle.com/shaka-wear-shmhss-adult-75-oz-max-heavyweight-t-shirt','New',1],
      [9.50,'TFashionMart','https://tfashionmart.com/products/shaka-wear-7-5-oz-max-heavyweight-short-sleeve-t-shirt','New',1]]},
    {name:'Shaka Wear 7.5oz oversized tee', img:'shaka-oversized', aka:'t-shirt tshirt blank boxy', note:'Heavy, boxy blank tee.', catch:'No graphic.', buy:[
      [19.90,'Shaka Wear','https://www.shakawear.com/products/7-5oz-max-heavyweight-oversized-tee','New',1]]}]},

  // Sneakers
  {name:'Nike Dunk Low Retro', cat:'Sneakers', price:120, img:'dunk-low', aka:'panda dunks shoes', buy:[
    [79.98,'DTLR','https://www.dtlr.com/products/nike-dunk-low-dd1391-100-black-white','New',1,'Black and white, sizes 10 to 13'],
    [89.98,'Shoe Palace','https://www.shoepalace.com/products/nike-im4414-300-dunk-low-retro-mens-lifestyle-shoes-fir-light-british-tan-sesame-black','New',1,'Fir and tan, sizes 8 to 13']], dupes:[
    {name:'Reebok Club C 85', img:'club-c', aka:'shoes white court', note:'Clean 80s court shoe.', catch:'Slimmer and plainer. The real Dunk above costs the same if it comes in your size.', buy:[
      [79.99,'Just For Sports','https://justforsports.com/products/reeboks-mens-club-c-85-shoes-white-sheer-grey','New',1,'Five sizes left'],
      [85,'Shoe Palace','https://www.shoepalace.com/products/reebok-ar0456-club-c-85-low-mens-lifestyle-shoe-white','New',1,'Sizes 8 to 10']]}]},
  {name:'Salomon XT-6', cat:'Sneakers', price:180, img:'xt-6', aka:'gorpcore trail shoes', dupes:[
    {name:'Salomon XA Pro 3D V9', img:'xa-pro-3d', aka:'gorpcore trail shoes', note:'Salomon’s own trail shoe with the same quick laces and chunky shape.', catch:'Made for trail runs, so fewer fashion colors. Used pairs are the real saving.', buy:[
      [150,'GearX','https://www.gearx.com/products/salomon-xa-pro-3d-v9-men-s-xx4vl-sedona-sage_brilliant-olive_paloma','New',1,'Three sizes left'],
      [58.50,'Geartrade','https://geartrade.com/products/salomon-xa-pro-3d-v8-trail-running-shoes-mens-1758476','Used',1,'Older V8, black, size 10.5']]}]},
  {name:'Maison Margiela Replica', cat:'Sneakers', price:850, img:'margiela-replica', aka:'gats gat german army trainers mm6 shoes designer', dupes:[
    {name:'US 1951 German Army Trainer', img:'gat-1951', aka:'gats gat shoes military', note:'Margiela copied the old West German army gym shoe. So did these guys, for a lot less.', catch:'Suede instead of designer leather. Check their size chart first.', buy:[
      [59,'US 1951','https://us1951.com/products/german-army-trainer-shoes','New',1]]},
    {name:'Adidas BW Army', img:'bw-army', aka:'gats gat german army trainers shoes', note:'Adidas’s own version of the army shoe, with a gum sole.', catch:'Costs double the US 1951 pair.', buy:[
      [120,'Shoe Palace','https://www.shoepalace.com/products/adidas-kk2801-bw-army-mens-lifestyle-shoes-chalk-white-clear-granite-gum','New',1,'Sizes 8 to 13']]}]},
  {name:'Adidas Adilette 22 slides', cat:'Sneakers', price:60, img:'adilette-22', aka:'sandals foam', buy:[
    [55,'Asphalt NYC','https://asphalt-nyc.com/products/gy1597-adilette-22','New',1,'A few sizes left']], dupes:[
    {name:'Adidas Adilette Aqua', img:'adilette-aqua', aka:'slides sandals', note:'Same brand, a third of the price.', catch:'Classic slide shape, not the sculpted one.', buy:[
      [19.95,'U90 Soccer','https://u90soccer.com/products/adidas-adilette-aqua-slides','New',1,'Sizes 9, 10, 11 and 13']]}]},

  // Older tech
  {name:'Analogue Pocket', cat:'Older tech', price:239.99, img:'analogue-pocket', credit:['ThisDoesNotComp','CC BY 4.0','https://commons.wikimedia.org/wiki/File:Analogue_Pocket.jpg'], aka:'gameboy game boy retro handheld console', dupes:[
    {name:'Anbernic RG35XXSP', img:'rg35xxsp', aka:'gameboy game boy retro handheld console emulator', note:'Flip handheld in the style of a Game Boy Advance SP.', catch:"Doesn't take cartridges and comes with no games. Load your own backups.", buy:[
      [54.99,'Anbernic','https://anbernic.com/products/rg35xxsp','New',1]]},
    {name:'Game Boy Advance, refurbished', img:'game-boy-advance', aka:'gba gameboy nintendo retro handheld console', note:'The original. Plays real Game Boy, Color and Advance cartridges.', catch:'No backlight, so you need a lamp like it’s 2001.', buy:[
      [131.95,'Reebelo','https://reebelo.com/collections/nintendo-game-boy-advance-gaming-console','Refurbished',1,'White']]}]},
  {name:'Sony Walkman NW-A306', cat:'Older tech', price:399.99, img:'walkman-a306', aka:'mp3 player dap music ipod discontinued', dupes:[
    {name:'FiiO Snowsky Echo Mini', img:'echo-mini', aka:'mp3 player dap music cassette', note:'Looks like a tiny cassette player and plays your own music files.', catch:'No streaming apps. You load songs yourself.', buy:[
      [59.99,'HiFiGo','https://hifigo.com/products/fiio-snowsky-echo-mini','New',1,'Black or pink']]},
    {name:'FiiO Snowsky Disc', img:'snowsky-disc', aka:'mp3 player dap music', note:'Round touchscreen and a balanced headphone output.', catch:'Black is on back order, so it ships later.', buy:[
      [88.99,'HiFiGo','https://hifigo.com/products/fiio-snowsky-disc','New',1]]},
    {name:'iPod 4th gen 20GB, refurbished', img:'ipod-4g', aka:'apple mp3 player classic click wheel retro', note:'The real click wheel iPod with a new battery.', catch:'From 2004: grey screen, no Bluetooth, used case.', buy:[
      [112.95,'iMods','https://imods.com/products/used-apple-ipod-classic-4th-generation-20gb-white-refurbished','Refurbished',1]]}]},
  {name:'MacBook Air 13-inch (M5)', cat:'Older tech', price:1299, img:'macbook-air-m5', aka:'apple laptop computer mac', dupes:[
    {name:'MacBook Air M1 (2020), refurbished', img:'macbook-air-m1', aka:'apple laptop computer mac', note:'Same silent, all-day laptop idea, and still quick for school and everyday work.', catch:'8GB of memory and only 128GB of storage at this price.', buy:[
      [393.97,'Reebelo','https://reebelo.com/collections/apple-macbook-air-2020-13.3-inch','Refurbished',1,'Pick the M1 version. Some listings there are older Intel ones']]}]},
  {name:'Canon PowerShot G7 X Mark III', cat:'Older tech', price:929.99, img:'g7x-iii', aka:'digicam digital camera compact point and shoot g7x', dupes:[
    {name:'Kodak PixPro FZ45', img:'pixpro-fz45', aka:'digicam digital camera compact point and shoot y2k', note:'The cheap way to get that flash-heavy digicam look.', catch:'Small sensor, so no blurry backgrounds. Runs on AA batteries.', buy:[
      [99.99,'Beach Camera','https://www.beachcamera.com/products/kodak-pixpro-fz45-16mp-digital-camera-blue-fz45bl','New',1,'Blue']]},
    {name:'Kodak PixPro C1, open box', img:'pixpro-c1', aka:'digicam digital camera compact point and shoot y2k retro', note:'Retro look in brown.', catch:'Basic camera. A newer phone takes cleaner photos.', buy:[
      [96.99,'Beach Camera','https://www.beachcamera.com/products/kodak-pixpro-c1-friendly-zoom-digital-camera-in-brown-c1-bn-open-box','Open box',1]]}]},
  {name:'Fujifilm X100VI', cat:'Older tech', price:1799, img:'x100vi', aka:'fuji digital camera compact street', dupes:[
    {name:'Fujifilm X100S, used', img:'x100s', aka:'fuji digital camera compact street', note:'Early version of the same camera, with the hybrid viewfinder and the look people want.', catch:'16MP, slower focus and wear from use. Ships from Finland, so check duty.', buy:[
      [602,'Kamerastore','https://kamerastore.com/en-us/products/fujifilm-x100s-t155795','Used',1,'This exact camera. Cleaner ones run up to $705']]},
    {name:'Fujifilm X100F, used', img:null, aka:'fuji digital camera compact street', note:'Two versions back, with the same shape, dials and film looks.', catch:'24MP, no stabilization and no flip screen.', buy:[
      [934,'MPB','https://www.mpb.com/en-us/product/fujifilm-x100f','Used',0]]}]},
  {name:'Technics SL-1200MK7', cat:'Older tech', price:1299.99, img:'sl-1200', aka:'turntable record player vinyl dj deck', dupes:[
    {name:'Audio-Technica AT-LP120X', img:'at-lp120x', aka:'turntable record player vinyl dj deck', note:'Direct drive with pitch control and the same classic layout.', catch:'Lighter build, and not one for serious DJ use.', buy:[
      [399,'Turntable Lab','https://www.turntablelab.com/products/audio-technica-at-lp120xusb-bk-direct-drive-usb-turntable-black','New',1]]},
    {name:'Audio-Technica AT-LP60X', img:'at-lp60x', aka:'turntable record player vinyl', note:'Press a button and it plays. Easiest way into vinyl.', catch:"Belt drive with no pitch control, so it's for listening only.", buy:[
      [189,'Beach Camera','https://www.beachcamera.com/products/audio-technica-at-lp60x-gm-fully-automatic-belt-drive-turntable-33-1-3-45-rpm-gunmetal-black','New',1]]}]},
  {name:'Pentax 17', cat:'Older tech', price:499.95, img:null, aka:'film camera 35mm half frame analog', dupes:[
    {name:'Kodak Ektar H35N', img:'ektar-h35n', aka:'film camera 35mm half frame analog', note:'Also half frame, so you get about 72 photos from a 36 roll.', catch:'Plastic body with fixed focus and few settings.', buy:[
      [64.99,'Freestyle Photo','https://www.freestylephoto.com/4890111-Kodak-Ektar-H35N-Half-Frame-35mm-Camera-w-22mm-Lens-F-8-and-Flash','New',0],
      [73,'Kamerastore','https://kamerastore.com/en-us/products/kodak-ektar-h35n-half-frame-35mm-film-camera','New',1,'Ships from Finland, so check shipping and duty']]}]},

  // Niche
  {name:'Boox Palma 3', cat:'Niche', price:319.99, img:'palma-3', aka:'ereader e-reader eink e-ink kindle phone sized books', dupes:[
    {name:'Xteink X4 Classic', img:'xteink-x4-classic', aka:'ereader e-reader eink e-ink kindle pocket books', note:'Tiny pocket e-reader for your own ebook files.', catch:'No Android apps, so no Kindle or Libby.', buy:[
      [58,'Xteink','https://www.xteink.com/products/xteink-x4-classic-pocket-ereader','New',1]]},
    {name:'Xteink X4 Pro', img:'xteink-x4-pro', aka:'ereader e-reader eink e-ink kindle pocket books', note:'The upgraded X4, still pocket sized.', catch:'Same limit: no Android apps.', buy:[
      [99,'Xteink','https://www.xteink.com/products/xteink-x4-pro-pocket-ereader','New',1]]}]},
  {name:'Teenage Engineering OP-1 Field', cat:'Niche', price:1999, img:'op-1', aka:'synth synthesizer sampler beats music op1', dupes:[
    {name:'Teenage Engineering EP-133 K.O. II', img:'ep-133', aka:'synth sampler beats music ko2 ep133', note:'Same brand and the same playful feel, built for chopping samples and making beats.', catch:'A sampler, not a synth, with less memory.', buy:[
      [329,'Hollywood DJ','https://hollywooddj.com/products/teenage-engineering-ep-133-k-o-ii-powerful-sampler-sequencer','New',1]]}]},
  {name:'Minimoog Model D', cat:'Niche', price:4999, img:'minimoog', credit:['1904.CC','CC BY 4.0','https://commons.wikimedia.org/wiki/File:Minimoog_Model_D_Synthesizer_at_SMEM_Playroom.jpg'], aka:'synth synthesizer analog moog bass', dupes:[
    {name:'Behringer Model D', img:null, aka:'synth synthesizer analog moog bass', note:'Same analog design in a desktop box. Sold openly as a Behringer.', catch:'No keys, so you need a MIDI keyboard. Lots of tiny knobs.', buy:[
      [249,'Sweetwater','https://www.sweetwater.com/store/detail/BehringerDd1','New',0]]}]},
  {name:'Sennheiser HD 650', cat:'Niche', price:579.95, img:'hd-650', aka:'audiophile headphones open back wired', buy:[
    [492.96,'Audio46','https://audio46.com/products/sennheiser-hd-650-over-ear-open-back-headphones-open-box','Open box',1]], dupes:[
    {name:'HIFIMAN Sundara', img:'sundara', aka:'audiophile headphones open back wired planar', note:'Planar drivers and a detailed sound that reviewers love at this price.', catch:'Harder to drive, so plan on a small amp. Less bass warmth.', buy:[
      [179,'Bloom Audio','https://bloomaudio.com/products/hifiman-sundara-planar-magnetic-open-back-headphones','New',1]]},
    {name:'Drop + Sennheiser HD 6XX', img:null, aka:'audiophile headphones open back wired 6xx', note:'Nearly the same headphone as the HD 650, in dark blue.', catch:'May be getting discontinued, so stock is hit or miss.', buy:[
      [199,'Drop','https://drop.com/buy/massdrop-sennheiser-hd6xx','New',0]]}]},
  {name:'HHKB Professional Hybrid Type-S', cat:'Niche', price:385, img:'hhkb', aka:'keyboard topre happy hacking thock', dupes:[
    {name:'NiZ Atom68 Pro', img:'niz-atom68', aka:'keyboard topre electro capacitive thock', note:'Uses the same kind of soft, quiet switch as the HHKB.', catch:'This price is the wired one. Bluetooth is $245. Ships from China, so check duty.', buy:[
      [194,'NiZ','https://www.nizkeyboard.com/products/niz-2019-new-atom-68-ec-bluetooth-keyboard-rgb-or-non-rgb','New',1]]}]},
  {name:'Herman Miller Aeron', cat:'Niche', price:1775, img:null, aka:'office desk gaming chair ergonomic', dupes:[
    {name:'Aeron Classic, remanufactured', img:'aeron-remanufactured', aka:'herman miller office desk gaming chair ergonomic crandall', note:'A real older Aeron rebuilt with new parts and a 12-year warranty.', catch:'The previous version of the chair. Check your size before ordering.', buy:[
      [799,'Crandall','https://www.crandalloffice.com/products/herman-miller-aeron-classic-office-chair-remanufactured-by-crandall','Refurbished',1]]}]},
  {name:'Rolex Submariner', cat:'Niche', price:10050, img:null, aka:'dive diver watch luxury', dupes:[
    {name:'Orient Mako 3', img:'orient-mako', aka:'dive diver watch automatic', note:'Real automatic dive watch from a maker that builds its own movements.', catch:"Its own design, with big numerals and a day display. It won't pass for a Sub.", buy:[
      [375,'Long Island Watch','https://longislandwatch.com/products/orient-mako-3-automatic-dive-watch-with-blue-dial-ra-aa0818l19b','New',1]]},
    {name:'Casio Duro MDV106', img:null, aka:'dive diver watch quartz marlin', note:"The $70 diver that Bill Gates has been seen wearing. Good to 200m.", catch:'Quartz, and the stock strap is stiff.', buy:[
      [69,'eBay sellers','https://www.ebay.com/shop/casio-duro-mdv-106','New',0,'Check the seller rating']]}]},
  {name:'Audemars Piguet Royal Oak 37mm', cat:'Niche', price:30400, img:null, aka:'ap watch luxury', dupes:[
    {name:'Casio G-Shock GA-2100 "CasiOak"', img:'casioak', aka:'gshock watch casioak', note:'Eight-sided bezel that earned it the nickname.', catch:"Resin, not steel. It's a G-Shock and looks like one.", buy:[
      [103.55,'Creation Watches','https://www.creationwatches.com/products/casio-g-shock-world-time-100/casio-g-shock-ga-2100-1a1-ga2100-1a1-world-time-quartz-mens-watch-16951.html','New',1]]}]},
];
