// One entry per original, in the order they show under "Featured".
// price = regular US list price, not a sale. url = the seller's own page.
// note = why it works, catch = what you give up, review = [site, link] (optional).
// Only list products sold under their own brand. No counterfeits (fake logos or brand names).
const CHECKED = 'December 2026';
const ITEMS = [
  // Consoles
  {name:'PlayStation 5 (disc)', cat:'Consoles', price:649.99, dupes:[
    {name:'PS5 Digital Slim, certified refurbished', price:499, store:'PlayStation', url:'https://direct.playstation.com/en-us/certified-refurbished', note:'Refurbished by Sony with a 12-month warranty.', catch:'No disc drive, so no used games. Stock comes and goes.', review:['Notebookcheck','https://www.notebookcheck.net/PS5-Slim-sees-Certified-Refurbished-prices-increase-by-100-as-cheaper-PlayStation-5-options-erode.1289115.0.html']},
    {name:'PS5 Slim (disc), certified refurbished', price:549, store:'PlayStation', url:'https://direct.playstation.com/en-us/certified-refurbished', note:'Same console with the disc drive and a 12-month warranty.', catch:'Can sell out fast.'}]},
  {name:'Steam Deck OLED 512GB', cat:'Consoles', price:789, dupes:[
    {name:'ROG Xbox Ally 512GB', price:599.99, store:'Best Buy', url:'https://www.bestbuy.com/product/rog-xbox-ally-7-fhd-120hz-gaming-handheld-3-month-xbox-game-pass-premium-amd-ryzen-z2-a-16gb-ram-512gb-ssd/JJGHGPGFL4', note:'Windows handheld with a 1080p 120Hz screen. Runs Steam, Xbox and Epic games.', catch:'LCD instead of OLED, and Windows is fussier than SteamOS.', review:["Tom's Hardware",'https://www.tomshardware.com/video-games/handheld-gaming/best-pc-gaming-handhelds']}]},
  {name:'Nintendo Switch 2', cat:'Consoles', price:499.99, dupes:[
    {name:'Nintendo Switch Lite', price:229.99, store:'Nintendo', url:'https://www.nintendo.com/us/switch/lite/', note:'Cheapest new way into the original Switch library.', catch:"Handheld only, no TV. Can't play Switch 2 games."},
    {name:'Switch OLED, refurbished', price:319.99, store:'Nintendo', url:'https://www.nintendo.com/us/store/hardware/refurbished-switch/', note:'Refurbished by Nintendo with a one-year warranty. Works on a TV.', catch:"Can't play Switch 2 games. May have small cosmetic marks."}]},
  {name:'Xbox Series X (disc)', cat:'Consoles', price:799.99, dupes:[
    {name:'Xbox Series S 512GB, certified refurbished', price:399.99, store:'Microsoft', url:'https://www.microsoft.com/en-us/d/xbox-series-s-certified-refurbished/8p01kzxz5j21', note:'Plays the same current-gen games for half the price.', catch:'Lower resolution and no disc drive.'},
    {name:'Xbox Series S 512GB, new', price:499.99, store:'Microsoft', url:'https://www.microsoft.com/en-us/d/xbox-series-s/942j774tp9jn', note:'Same console, brand new.', catch:'Lower resolution and no disc drive.'}]},
  {name:'PlayStation Portal', cat:'Consoles', price:249, dupes:[
    {name:'Backbone One, PlayStation Edition', price:79.99, store:'Backbone', url:'https://backbone.com/products/backbone-one-usb-c-playstation', note:'Turns a USB-C phone into a PS5 Remote Play handheld.', catch:'Uses your phone screen and battery.', review:['TechRadar','https://www.techradar.com/gaming/best-playstation-portal-alternatives']},
    {name:'GameSir G8 Plus MFi', price:79.99, store:'GameSir', url:'https://gamesir.com/products/gamesir-g8-plus-mfi/buy', note:'Full-size grips and Hall effect sticks. Fits USB-C iPhones and Androids.', catch:'Not an official PlayStation product.', review:['Pocket-lint','https://www.pocket-lint.com/gamesir-g8-plus-mfi-type-c-controller-review/']}]},
  {name:'Analogue Pocket', cat:'Consoles', price:239.99, dupes:[
    {name:'Anbernic RG35XXSP', price:64.99, store:'Anbernic', url:'https://anbernic.com/products/rg35xxsp', note:'Flip handheld in the style of a Game Boy Advance SP.', catch:"Doesn't take cartridges and comes with no games. Load your own backups."}]},

  // Gaming gear
  {name:'Xbox Elite Controller Series 2', cat:'Gaming gear', price:199.99, dupes:[
    {name:'8BitDo Ultimate 2 Wireless', price:59.99, store:'8BitDo', url:'https://shop.8bitdo.com/products/8bitdo-ultimate-2', note:'TMR sticks, back paddles and a charging dock.', catch:"PC and Android only. It won't work on an Xbox."},
    {name:'GameSir G7 Pro', price:79.99, store:'GameSir', url:'https://gamesir.com/products/gamesir-g7-pro/buy', note:'Works on Xbox and PC, with TMR sticks and back buttons.', catch:'Wired only on Xbox. Wireless is for PC and phones.'}]},
  {name:'Switch 2 Pro Controller', cat:'Gaming gear', price:89.99, dupes:[
    {name:'8BitDo Ultimate 2 Bluetooth', price:69.99, store:'8BitDo', url:'https://shop.8bitdo.com/products/8bitdo-ultimate-2-bluetooth-controller', note:'Works on Switch, Switch 2 and PC, and comes with a charging dock.', catch:'Shorter battery life than the official one.', review:['Gfinity','https://www.gfinityesports.com/article/8bitdo-ultimate-2-vs-switch-2-pro-controller']}]},
  {name:'SteelSeries Arctis Nova Pro Wireless', cat:'Gaming gear', price:349.99, dupes:[
    {name:'HyperX Cloud III S Wireless', price:179.99, store:'HyperX', url:'https://hyperx.com/products/hyperx-cloud-iii-s-wireless-gaming-headset', note:'Works with PC, PS5 and Switch.', catch:'No noise cancelling, and no Xbox support.'}]},
  {name:'Wooting 60HE v2', cat:'Gaming gear', price:179.99, dupes:[
    {name:'DrunkDeer A75 Pro', price:129.99, store:'DrunkDeer', url:'https://drunkdeer.com/products/drunkdeer-a75-pro-wired-actuation-distance-adjustable-magnetic-switch-keyboard', note:'Magnetic switches with rapid trigger, plus arrow and function keys.', catch:'Wired only.'},
    {name:'Keychron K2 HE', price:129.99, store:'Keychron', url:'https://www.keychron.com/products/keychron-k2-he-wireless-magnetic-switch-keyboard', note:'Magnetic switches and it works wirelessly.', catch:'Bigger than a 60% board.'}]},
  {name:'Logitech G Pro X Superlight 2', cat:'Gaming gear', price:159.99, dupes:[
    {name:'Razer Viper V3 HyperSpeed', price:69.99, store:'Razer', url:'https://www.razer.com/gaming-mice/razer-viper-v3-hyperspeed', note:'Wireless, with a 30K sensor that keeps up with pricier mice.', catch:'Heavier, and it runs on a AA battery.'}]},

  // Tech
  {name:'AirPods Max 2', cat:'Tech', price:549, dupes:[
    {name:'Soundcore Space One', price:99.99, store:'Soundcore', url:'https://www.soundcore.com/products/space-one-a3035011', note:'Noise cancelling and 40 hours of battery with it on.', catch:'Plastic build, and no Apple device switching.', review:["Tom's Guide",'https://tomsguide.com/reviews/anker-soundcore-space-one']}]},
  {name:'AirPods Pro 3', cat:'Tech', price:249, dupes:[
    {name:'EarFun Air Pro 4', price:89.99, store:'EarFun', url:'https://www.myearfun.com/headphones/earfun-air-pro-4-adaptive-anc-true-wireless-earbuds-black', note:'Adaptive noise cancelling.', catch:'No Apple device switching or heart rate tracking.'},
    {name:'Soundcore Liberty 4 NC', price:99.99, store:'Soundcore', url:'https://www.soundcore.com/products/liberty-4-nc-a3947z11', note:'Strong noise cancelling for the price.', catch:'No Apple device switching or heart rate tracking.', review:['NBC Select','https://www.nbcnews.com/select/shopping/soundcore-liberty-4-nc-deal-of-the-day-2026-rcna262109']}]},
  {name:'Sony WH-1000XM6', cat:'Tech', price:459.99, dupes:[
    {name:'1More SonoFlow Pro HQ51', price:87.99, store:'1More', url:'https://usa.1more.com/products/1more-sonoflow-pro-wireless-anc-over-ear-headphones-hq51', note:'Over-ear noise cancelling headphones for under $90.', catch:"Don't expect Sony-level noise cancelling or call quality."}]},
  {name:'Apple Watch Series 12', cat:'Tech', price:399, dupes:[
    {name:'Amazfit Bip 6', price:79.99, store:'Amazfit', url:'https://us.amazfit.com/products/bip-6', note:'AMOLED screen, GPS and up to 14 days on a charge.', catch:"Far fewer apps, and you can't reply to iMessages."},
    {name:'Amazfit Bip Max', price:99.99, store:'Amazfit', url:'https://us.amazfit.com/products/bip-max', note:'Bigger 2.07 inch screen and up to 20 days of battery.', catch:"It's a large watch. Same app limits as the Bip 6."}]},
  {name:'Logitech MX Master 4', cat:'Tech', price:119.99, dupes:[
    {name:'Keychron M6 8K', price:69.99, store:'Keychron', url:'https://www.keychron.com/products/keychron-m6-wireless-mouse', note:'Same shape idea with two scroll wheels, and good enough for games.', catch:'Cheaper-feeling plastic. Pick the 8K version on the page.', review:["Tom's Guide",'https://www.tomsguide.com/computing/mice/keychron-m6-8k-review']}]},
  {name:'GoPro HERO13 Black', cat:'Tech', price:429, dupes:[
    {name:'DJI Osmo Action 4', price:239, store:'DJI', url:'https://us.store.dji.com/products/osmo-action-4', note:'Older model with the same size sensor as the Action 5 Pro.', catch:'Has gone in and out of stock.'},
    {name:'DJI Osmo Action 5 Pro', price:319, store:'DJI', url:'https://us.store.dji.com/products/osmo-action-5-pro', note:'The one reviewers most often pick over a GoPro.', catch:'GoPro mounts and lens mods may not fit.'}]},
  {name:'JBL Charge 6', cat:'Tech', price:199.95, dupes:[
    {name:'Tribit StormBox Flow', price:79.99, store:'Tribit', url:'https://tribit.com/products/tribit-stormbox-flow-portable-speaker', note:'25W with long battery life.', catch:'Not as loud as the JBL.'},
    {name:'Soundcore Boom 2', price:139.99, store:'Soundcore', url:'https://www.soundcore.com/products/boom2-bluetooth-speaker-for-bass', note:'Built for bass.', catch:'Bulkier to carry.'}]},
  {name:'JBL Boombox 4', cat:'Tech', price:549.95, dupes:[
    {name:'Tribit StormBox Blast 2', price:299.99, store:'Tribit', url:'https://tribit.com/products/tribit-stormbox-blast-2-portable-bluetooth-speaker', note:'Big party speaker that also does karaoke.', catch:'Large and heavy, like the JBL.'}]},

  // Streetwear
  {name:'Fear of God Essentials hoodie', cat:'Streetwear', price:150, dupes:[
    {name:'Pro Club 13oz heavyweight hoodie', price:39.99, store:'Walmart', url:'https://www.walmart.com/ip/Pro-Club-Men-s-Heavyweight-Pullover-Hoodie-13oz/767093684', note:'Thick blank hoodie with no logo.', catch:'60% cotton, 40% polyester. Price changes by color and size.'},
    {name:'Los Angeles Apparel HF09 hoodie', price:78, store:'LA Apparel', url:'https://losangelesapparel.net/products/hf09-heavy-fleece-hoodie-garment-dye', note:'14oz, all cotton, in washed colors close to the Essentials look.', catch:'Stiff until you break it in.'}]},
  {name:'Nike Tech Fleece Windrunner', cat:'Streetwear', price:140, dupes:[
    {name:'Champion Powerblend full-zip', price:55, store:'Champion', url:'https://www.champion.com/collections/mens-sale/products/champion-powerblend-full-zip-hoodie-c-logo-black', note:'Solid everyday zip-up.', catch:'Regular fleece, without the slim Tech look.'},
    {name:'Nike Club Fleece full-zip', price:70, store:'Nike', url:'https://www.nike.com/t/sportswear-club-fleece-mens-full-zip-hoodie-nR8tst/BV2645-010', note:'Still Nike, half the price.', catch:'Looser cut and softer shape.'}]},
  {name:'Carhartt WIP Double Knee pant', cat:'Streetwear', price:168, dupes:[
    {name:'Dickies 85283 double knee', price:34.99, store:'Dickies', url:'https://www.dickies.com/en-us/products/loose-fit-double-knee-work-pants-dk0852830sv', note:'Loose fit and a skate staple. Bigger sizes cost a few dollars more.', catch:'Twill, not heavy canvas.'},
    {name:'Carhartt B136 double-front', price:59.99, store:'Carhartt', url:'https://www.carhartt.com/product/B136/loose-straight-washed-duck-double-front-dungaree', note:"12oz canvas from Carhartt's regular workwear line.", catch:'Fewer washes and colors than WIP. Some run $64.99.'}]},
  {name:'North Face 1996 Retro Nuptse', cat:'Streetwear', price:380, dupes:[
    {name:'Uniqlo Pufftech jacket', price:79.90, store:'Uniqlo', url:'https://www.uniqlo.com/us/en/men/outerwear-and-blazers/ultra-light-down/pufftech', note:'Light, packs small and handles being damp better than down.', catch:'Synthetic fill, and much less puffy.'},
    {name:'Quince Responsible Down puffer', price:175, store:'Quince', url:'https://www.quince.com/men/responsible-down-puffer-jacket?color=black', note:'Real down at under half the price.', catch:'Plain, so you lose the retro two-tone look.'}]},
  {name:"Arc'teryx Beta jacket", cat:'Streetwear', price:400, dupes:[
    {name:'Marmot PreCip Eco', price:135, store:'Marmot', url:'https://www.marmot.com/p/mens-precip-eco-rain-jacket/SP_3185003/AFS_195115270629.html', note:'Light waterproof shell for normal rain.', catch:'Thinner and less durable.'},
    {name:'Patagonia Torrentshell 3L', price:189, store:'Patagonia', url:'https://www.patagonia.com/product/mens-torrentshell-3-layer-rain-jacket/85241.html', note:'Three-layer shell that scored 78 to the Beta’s 83 in OutdoorGearLab testing.', catch:'Noisier fabric and a boxier fit.', review:['OutdoorGearLab','https://www.outdoorgearlab.com/best-rain-jacket']}]},
  {name:'Stüssy Basic tee', cat:'Streetwear', price:45, dupes:[
    {name:'Shaka Wear 7.5oz Max Heavyweight tee', price:6.37, store:'BlankStyle', url:'https://www.blankstyle.com/shaka-wear-shmhss-adult-75-oz-max-heavyweight-t-shirt', note:'Wholesale site for blank tees, so it costs a third of retail.', catch:'Shipping is extra, so buy a few at once. Regular fit.'},
    {name:'Shaka Wear 7.5oz oversized tee', price:19.90, store:'Shaka Wear', url:'https://www.shakawear.com/products/7-5oz-max-heavyweight-oversized-tee', note:'Heavy, boxy blank tee.', catch:'No graphic.'},
    {name:'Uniqlo AIRism cotton oversized tee', price:24.90, store:'Uniqlo', url:'https://www.uniqlo.com/us/en/products/E461914-000/00', note:'Smooth, cool fabric with a clean oversized cut.', catch:'No graphic, and lighter than a heavyweight tee.'}]},
  {name:'Audemars Piguet Royal Oak 37mm', cat:'Streetwear', price:30400, dupes:[
    {name:'Casio G-Shock GA-2100 "CasiOak"', price:110, store:'Casio', url:'https://www.casio.com/us/watches/gshock/product.GA-2100-1A1/', note:'Eight-sided bezel that earned it the nickname.', catch:"Resin, not steel. It's a G-Shock and looks like one."}]},

  // Sneakers
  {name:'Nike Dunk Low Retro', cat:'Sneakers', price:120, dupes:[
    {name:'Nike Court Vision Low', price:85, store:'Nike', url:'https://www.nike.com/t/court-vision-low-mens-shoes-FpEqIQ3A', note:'Closest shape, and still Nike.', catch:'Synthetic leather and fewer colorways.', review:['Street Sneakers Vault','https://streetsneakersvault.com/nike-dunk-low-vs-budget-alternatives-what-to-buy-instead/']},
    {name:'Reebok Club C 85', price:90, store:'Reebok', url:'https://www.reebok.com/collections/mens-club-c-collection', note:'Clean 80s court shoe.', catch:'Slimmer and plainer than a Dunk.'}]},
  {name:'Adidas Adilette 22 slides', cat:'Sneakers', price:60, dupes:[
    {name:'Adidas Adilette Aqua', price:30, store:'Adidas', url:'https://www.adidas.com/us/adilette-aqua-slides/F35543.html', note:'Same brand, half the price.', catch:'Classic slide shape, not the sculpted one.'}]},
];
