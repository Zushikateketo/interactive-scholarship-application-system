// One entry per original. price: null = not confirmed, so the page skips the savings claim.
// Only list products sold under their own brand. No counterfeits (fake logos or brand names).
const CHECKED = 'December 2026';
const ITEMS = [
  {name:'Birkenstock Boston clog', cat:'Shoes', price:154.95, dupes:[
    {name:'Betsy Clog Mule', price:29.99, store:'Target', note:'Synthetic upper, so it breathes less than suede.'},
    {name:'Guoluofei suede clog', price:39.99, store:'Amazon', note:'Suede leather upper with an EVA foam sole.'},
    {name:'Cushionaire Hobby clog', price:45, store:'Amazon', note:'Real suede upper. Runs about $45 to $60.'},
    {name:'Quince suede clog mule', price:74, store:'Quince', note:'Priciest of the four, and rated best overall in one roundup.'}]},
  {name:'Ugg Tasman II slipper', cat:'Shoes', price:130, dupes:[
    {name:'Amira suede clog', price:30, store:'Target', note:'Cheap pairs tend to wear out in 2 to 3 years.'},
    {name:'Dearfoams Greta clog', price:50.96, store:'Amazon', note:'Shearling. That was a sale price, list is $98.'},
    {name:'Quince shearling clog', price:60, store:'Quince', note:'Real shearling and a close look-alike.'}]},
  {name:'Adidas Samba', cat:'Shoes', price:null, dupes:[
    {name:'No Boundaries retro sneaker', price:20, store:'Walmart', note:'Samba-style shape at a Walmart price.'}]},
  {name:'Lululemon Align leggings', cat:'Clothes', price:98, dupes:[
    {name:'CRZ Yoga Naked Feeling leggings', price:28, store:'Amazon', note:'The one reviewers name most. Runs about $28 to $45.'}]},
  {name:'Lululemon Wunder Puff', cat:'Clothes', price:348, dupes:[
    {name:'Quince Responsible Down Cropped Puffer', price:140, store:'Quince', note:'Shaped a bit more like a bomber.'}]},
  {name:'Lululemon Define jacket', cat:'Clothes', price:null, dupes:[
    {name:'Queenieke sports jacket', price:40, store:'Amazon', note:'The most-cited Amazon option for this one.'}]},
  {name:'Ray-Ban Wayfarer', cat:'Accessories', price:160, dupes:[
    {name:'goodr OG', price:25, store:'goodr', note:'Polarized and made for running.'}]},
  {name:'Stanley Quencher 40 oz', cat:'Accessories', price:55, dupes:[
    {name:'Simple Modern Trek 40 oz', price:27.99, store:'Simple Modern', note:'Same size with a handle and straw.'}]},
  {name:'Lululemon Everywhere belt bag', cat:'Accessories', price:null, dupes:[
    {name:'Ododos mini belt bag', price:16, store:'Amazon', note:'Nearly the same size and pocket layout.'}]},
  {name:'AirPods Max', cat:'Tech', price:549, dupes:[
    {name:'Soundcore Space One', price:99.99, store:'Amazon', note:'Up to 40 hours of battery with noise cancelling on.'},
    {name:'Sony WH-CH720N', price:149, store:'Amazon', note:'Often on sale for $100 to $130.'}]},
  {name:'Dyson Airwrap i.d.', cat:'Beauty', price:499.99, dupes:[
    {name:'Shark FlexStyle', price:249.99, store:'Amazon', note:'Also auto-wraps hair. Seen as low as $199.99.'}]},
  {name:'Creed Aventus', cat:'Beauty', price:null, dupes:[
    {name:'Armaf Club de Nuit Intense Man', price:25.99, store:'Amazon', note:'The usual pick for this scent.'}]},
  {name:'Baccarat Rouge 540', cat:'Beauty', price:null, dupes:[
    {name:'Ariana Grande Cloud 3.4 oz', price:72, store:'Target', url:'https://www.target.com/p/-/A-82677980', note:'Similar idea, but sweeter and softer.'}]},
];
// Stores with search open the results for that product. The rest open the brand's own site.
const STORES = {
  Amazon: q => 'https://www.amazon.com/s?k=' + q,
  Target: q => 'https://www.target.com/s?searchTerm=' + q,
  Walmart: q => 'https://www.walmart.com/search?q=' + q,
  Quince: () => 'https://www.quince.com/',
  goodr: () => 'https://goodr.com/',
  'Simple Modern': () => 'https://www.simplemodern.com/',
};
