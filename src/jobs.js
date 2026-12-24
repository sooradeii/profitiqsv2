// Sample numbers. "billed" is what the customer paid, "cost" is everything it took. What you kept is worked out from the two.
export const trades = [
  { name: "Roofing", link: "roofing", unit: "job", rows: [
    ["Maple Street, full re-roof", 18400, 18090, "Went back twice for a leak"],
    ["Church hall, flat roof", 14200, 11650, "Crane for two days"],
    ["Hill Road, new shingles", 11800, 7900, "Done in three days"],
    ["Garage roof, Oak Lane", 6300, 3380, "One small crew"],
    ["Gutter repair, Ms. Lee", 2100, 740, "Half a day"] ] },
  { name: "Electrical", link: "electrical-contractor", unit: "contract", rows: [
    ["Dental office rewire", 22600, 21840, "Nine days became fifteen"],
    ["Four new kitchens", 16400, 12300, "Same plan every time"],
    ["Warehouse lighting", 12900, 8150, "No callbacks"],
    ["Panel upgrade, Elm Court", 4800, 2450, "One day"],
    ["Car charger, Mr. Diaz", 1900, 820, "Three hours"] ] },
  { name: "Trucking", link: "trucking-owner-operator", unit: "load", rows: [
    ["Dallas to Seattle", 5900, 5610, "Drove home empty"],
    ["Atlanta to Chicago", 2700, 1980, "Six hours at the dock"],
    ["Houston to Memphis", 2250, 1290, "Load both ways"],
    ["Tulsa to Dallas", 1150, 560, "Home for dinner"],
    ["Dallas to Austin", 900, 480, "Short and full"] ] },
  { name: "Airbnb", link: "airbnb", unit: "booking", rows: [
    ["Beach flat, one night x 9", 2430, 2190, "Nine cleanings"],
    ["City loft, two weeks", 1960, 1080, "One cleaning"],
    ["Garden studio, a month", 1850, 690, "Guest paid direct"],
    ["Beach flat, a week", 1540, 830, "One cleaning"],
    ["City loft, weekend", 620, 340, "Two late checkouts"] ] },
  { name: "Ecommerce", link: "ecommerce", unit: "product", rows: [
    ["Winter jacket", 12800, 12410, "Four in ten came back"],
    ["Wool blanket", 8600, 5900, "Heavy to ship"],
    ["Leather belt", 7400, 3650, "Hardly any returns"],
    ["Candle set", 4100, 2300, "Some broke on the way"],
    ["Gift card holder", 1700, 520, "Fits in an envelope"] ] },
].map((t) => ({ ...t, rows: t.rows.map(([name, billed, cost, why]) => ({ name, billed, kept: billed - cost, why })) }));
