/* Mango Jack draft · shared header, footer, bag and product data */
{
  // Launch range: fish species tees, Broadwater Cord Shorts, Dad Cap
  const PRODUCTS = [
    {
      "id": "murray-cod-fresh-tee",
      "name": "Murray Cod Fresh Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/murray-cod-fresh-tee-beige-front.jpg",
          "back": "assets/products/murray-cod-fresh-tee-beige-back.jpg"
        }
      ],
      "price": 54.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "This design features the heavyweight fish of Australia's freshwater waterways. Growing to an impressive size, the charismatic Murray Cod has been accurately hand drawn and placed front and centre in this stunning design.",
      "fabric": "Reg Fit Tee, 100% cotton 195gsm"
    },
    {
      "id": "sand-whiting-tee",
      "name": "Sand Whiting Ghost Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "Beige",
          "front": "assets/products/sand-whiting-tee-beige-front.jpg",
          "back": "assets/products/sand-whiting-tee-beige-back.jpg"
        }
      ],
      "price": 54.99,
      "stock": {
        "Beige": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "At the heart of this design is a meticulous hand drawn pencil artwork and has been created for your family adventures and for anyone who has an admiration for the beautiful sand whiting, the ghost of the sand flats.",
      "fabric": "Reg Fit Tee, 100% cotton 195gsm"
    },
    {
      "id": "mangrove-jack-tee",
      "name": "Mangrove Jack Assassin Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/mangrove-jack-tee-white-front.jpg",
          "back": "assets/products/mangrove-jack-tee-white-back.jpg"
        }
      ],
      "price": 54.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "The Mangrove Jack is the nastiest estuary fish out there, and we wanted to pay homage to the ultimate estuary assassin by way of a detailed pencil artwork design, rendered precisely by our inhouse artist.",
      "fabric": "Reg Fit Tee, 100% cotton 195gsm"
    },
    {
      "id": "outline-logo-regfit-tee-white",
      "name": "MJ Outline Logo RegFit Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/outline-logo-regfit-tee-white-front-v2.jpg",
          "back": "assets/products/outline-logo-regfit-tee-white-back-v2.jpg"
        }
      ],
      "price": 54.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "A clean, easy-wearing design made to pair effortlessly with your favourite shorts or boardies. Featuring a simple outline logo, the understated design makes it an easy choice for everyday wear without losing that relaxed saltwater feel.",
      "fabric": "Reg Fit Tee, 100% cotton 195gsm",
      "group": "outline-logo-regfit-tee"
    },
    {
      "id": "outline-logo-regfit-tee-navy",
      "name": "MJ Outline Logo RegFit Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/outline-logo-regfit-tee-navy-front-v2.jpg",
          "back": "assets/products/outline-logo-regfit-tee-navy-back-v2.jpg"
        }
      ],
      "price": 54.99,
      "stock": {
        "Navy": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "A clean, easy-wearing design made to pair effortlessly with your favourite shorts or boardies. Featuring a simple outline logo, the understated design makes it an easy choice for everyday wear without losing that relaxed saltwater feel.",
      "fabric": "Reg Fit Tee, 100% cotton 195gsm",
      "group": "outline-logo-regfit-tee"
    },
    {
      "id": "marlin-compass-oversize-tee-white",
      "name": "Marlin Compass Oversize Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/marlin-compass-oversize-tee-white-front-v3.jpg",
          "back": "assets/products/marlin-compass-oversize-tee-white-back-v3.jpg"
        }
      ],
      "price": 69.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "This tee features a bold marlin graphic combined with a compass design and well-connected typography to evoke a strong offshore-inspired sense of adventure and angling excitement.",
      "fabric": "Oversized Tee, 63% cotton 37% polyester 225gsm",
      "group": "marlin-compass-oversize-tee"
    },
    {
      "id": "marlin-compass-oversize-tee-navy",
      "name": "Marlin Compass Oversize Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/marlin-compass-oversize-tee-navy-front-v3.jpg",
          "back": "assets/products/marlin-compass-oversize-tee-navy-back-v3.jpg"
        }
      ],
      "price": 69.99,
      "stock": {
        "Navy": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "This tee features a bold marlin graphic combined with a compass design and well-connected typography to evoke a strong offshore-inspired sense of adventure and angling excitement.",
      "fabric": "Oversized Tee, 63% cotton 37% polyester 225gsm",
      "group": "marlin-compass-oversize-tee"
    },
    {
      "id": "kids-crabby-tee",
      "name": "MJ Crabby Kids Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "Azure Blue",
          "front": "assets/products/kids-crabby-tee-azure-front.jpg",
          "back": "assets/products/kids-crabby-tee-azure-back.jpg"
        }
      ],
      "price": 54.99,
      "sizes": [
        "4Y",
        "6Y",
        "8Y",
        "10Y",
        "12Y",
        "14Y",
        "16Y"
      ],
      "stock": {
        "Azure Blue": {
          "4Y": true,
          "6Y": true,
          "8Y": true,
          "10Y": true,
          "12Y": true,
          "14Y": false,
          "16Y": false
        }
      },
      "desc": "This tee design features everyone's favourite crustacean, the mighty mud crab, and has been arranged in a playful yet stylish print for kids who are living a life well fished.",
      "fabric": "Youth Tee, 100% cotton 195gsm",
      "fit": "Kids"
    },
    {
      "id": "kids-gold-outline-tee",
      "name": "MJ Kids Gold Outline Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/kids-gold-outline-tee-navy-front.jpg",
          "back": "assets/products/kids-gold-outline-tee-navy-back.jpg"
        }
      ],
      "price": 54.99,
      "sizes": [
        "4Y",
        "6Y",
        "8Y",
        "10Y",
        "12Y",
        "14Y",
        "16Y"
      ],
      "stock": {
        "Navy": {
          "4Y": true,
          "6Y": true,
          "8Y": true,
          "10Y": true,
          "12Y": true,
          "14Y": false,
          "16Y": false
        }
      },
      "desc": "A clean, easy-wearing design made to pair effortlessly with your favourite shorts or boardies. Featuring a simple outline logo, the understated design makes it an easy choice for everyday wear without losing that relaxed saltwater feel.",
      "fabric": "Youth Tee, 100% cotton 195gsm",
      "fit": "Kids"
    },
    {
      "id": "kids-ruby-bubble-tee",
      "name": "MJ Kids Ruby Bubble Tee",
      "cat": "tees",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/kids-ruby-bubble-tee-white-front.jpg",
          "back": "assets/products/kids-ruby-bubble-tee-white-back.jpg"
        }
      ],
      "price": 54.99,
      "sizes": [
        "4Y",
        "6Y",
        "8Y",
        "10Y",
        "12Y",
        "14Y",
        "16Y"
      ],
      "stock": {
        "White": {
          "4Y": true,
          "6Y": true,
          "8Y": true,
          "10Y": true,
          "12Y": true,
          "14Y": false,
          "16Y": false
        }
      },
      "desc": "This design is a throwback to the original kids design that kicked things off for us back in 2012 and was one of our fan favourite prints. This tee is a perfect blend of youthful versatility, playful colour and durability.",
      "fabric": "Youth Tee, 100% cotton 195gsm",
      "fit": "Kids"
    },
    {
      "id": "kids-ruby-bubble-rashie",
      "name": "MJ Kids Ruby Bubble Rashie",
      "cat": "tees",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/kids-ruby-bubble-rashie-white-front.jpg",
          "back": "assets/products/kids-ruby-bubble-rashie-white-back.jpg"
        }
      ],
      "price": 64.99,
      "sizes": [
        "4Y",
        "6Y",
        "8Y",
        "10Y",
        "12Y",
        "14Y",
        "16Y"
      ],
      "stock": {
        "White": {
          "4Y": true,
          "6Y": true,
          "8Y": true,
          "10Y": true,
          "12Y": true,
          "14Y": false,
          "16Y": false
        }
      },
      "desc": "This design is a throwback to the original kids design that kicked things off for us back in 2012 and was one of our fan favourite prints. Our rashie is perfect for the active kid needing a durable but stylish rashie to get wet and live a life well fished.",
      "fabric": "Youth Rashie, 83% polyester 17% spandex 230gsm",
      "fit": "Kids"
    },
    {
      "id": "kids-crabby-rashie",
      "name": "MJ Crabby Kids Rashie",
      "cat": "tees",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/kids-crabby-rashie-navy-front.jpg",
          "back": "assets/products/kids-crabby-rashie-navy-back.jpg"
        }
      ],
      "price": 64.99,
      "sizes": [
        "4Y",
        "6Y",
        "8Y",
        "10Y",
        "12Y",
        "14Y",
        "16Y"
      ],
      "stock": {
        "Navy": {
          "4Y": false,
          "6Y": false,
          "8Y": true,
          "10Y": true,
          "12Y": true,
          "14Y": false,
          "16Y": false
        }
      },
      "desc": "This design features everyone's favourite crustacean, the mighty mud crab, and has been arranged in a playful yet stylish print for kids who are living a life well fished. Our rashie is perfect for the active kid needing a durable but stylish rashie to get wet and live a life well fished.",
      "fabric": "Youth Rashie, 83% polyester 17% spandex 230gsm",
      "fit": "Kids"
    },
    {
      "id": "broadwater-cord-short-beige",
      "name": "MJ Broadwater Cord Short",
      "cat": "shorts",
      "colours": [
        {
          "name": "Beige",
          "front": "assets/products/broadwater-cord-short-beige-front.jpg",
          "back": "assets/products/broadwater-cord-short-beige-back.jpg"
        }
      ],
      "price": 79.99,
      "stock": {
        "Beige": {
          "XS": false,
          "S": true,
          "M": false,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "group": "broadwater-cord-short",
      "fit": "Men's",
      "desc": "Our Broadwater Cord short is the ultimate in coastal comfort and effortless style. It blends undeniable class with a relaxed beach vibe.",
      "fabric": "Corduroy Shorts, 100% cotton 340-350gsm",
      "tag": "New"
    },
    {
      "id": "broadwater-cord-short-navy",
      "name": "MJ Broadwater Cord Short",
      "cat": "shorts",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/broadwater-cord-short-navy-front.jpg",
          "back": "assets/products/broadwater-cord-short-navy-back.jpg"
        }
      ],
      "price": 79.99,
      "stock": {
        "Navy": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "group": "broadwater-cord-short",
      "fit": "Men's",
      "desc": "Our Broadwater Cord short is the ultimate in coastal comfort and effortless style. It blends undeniable class with a relaxed beach vibe.",
      "fabric": "Corduroy Shorts, 100% cotton 340-350gsm",
      "tag": "New"
    },
    {
      "id": "broadwater-cord-short-salmon",
      "name": "MJ Broadwater Cord Short",
      "cat": "shorts",
      "colours": [
        {
          "name": "Salmon",
          "front": "assets/products/broadwater-cord-short-salmon-front.jpg",
          "back": "assets/products/broadwater-cord-short-salmon-back.jpg"
        }
      ],
      "price": 79.99,
      "stock": {
        "Salmon": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "group": "broadwater-cord-short",
      "fit": "Men's",
      "desc": "Our Broadwater Cord short is the ultimate in coastal comfort and effortless style. It blends undeniable class with a relaxed beach vibe.",
      "fabric": "Corduroy Shorts, 100% cotton 340-350gsm",
      "tag": "New"
    },
    {
      "id": "dad-cap-beige",
      "name": "MJ Beige Dad Cap",
      "cat": "headwear",
      "colours": [
        {
          "name": "Beige",
          "front": "assets/products/dad-cap-beige-front.jpg",
          "back": "assets/products/dad-cap-beige-back.jpg"
        }
      ],
      "price": 49.99,
      "stock": {
        "Beige": {
          "One size": true
        }
      },
      "desc": "Our Dad caps feature a clean and understated embroidered MJ logo design and has the versatility for everyday wear without losing the relaxed saltwater feel.",
      "fit": "Men's",
      "group": "dad-cap"
    },
    {
      "id": "dad-cap-sky-blue",
      "name": "MJ Sky Blue Dad Cap",
      "cat": "headwear",
      "colours": [
        {
          "name": "Sky Blue",
          "front": "assets/products/dad-cap-sky-blue-front.jpg",
          "back": "assets/products/dad-cap-sky-blue-back.jpg"
        }
      ],
      "price": 49.99,
      "stock": {
        "Sky Blue": {
          "One size": true
        }
      },
      "desc": "Our Dad caps feature a clean and understated embroidered MJ logo design and has the versatility for everyday wear without losing the relaxed saltwater feel.",
      "fit": "Men's",
      "group": "dad-cap"
    },
    {
      "id": "dad-cap-navy",
      "name": "MJ Navy Dad Cap",
      "cat": "headwear",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/dad-cap-navy-front.jpg",
          "back": "assets/products/dad-cap-navy-back.jpg"
        }
      ],
      "price": 49.99,
      "stock": {
        "Navy": {
          "One size": false
        }
      },
      "desc": "Our Dad caps feature a clean and understated embroidered MJ logo design and has the versatility for everyday wear without losing the relaxed saltwater feel.",
      "fit": "Men's",
      "group": "dad-cap"
    },
    {
      "id": "ladies-cap-pink",
      "name": "MJ Ladies Pink Cap",
      "cat": "headwear",
      "colours": [
        {
          "name": "Pink",
          "front": "assets/products/ladies-cap-pink-front.jpg",
          "back": "assets/products/ladies-cap-pink-back.jpg"
        }
      ],
      "price": 49.99,
      "stock": {
        "Pink": {
          "One size": true
        }
      },
      "desc": "Our Ladies caps feature a clean and understated embroidered MJ logo design and has the versatility for everyday wear without losing the relaxed saltwater feel.",
      "fit": "Ladies'",
      "group": "ladies-cap"
    },
    {
      "id": "ladies-cap-white",
      "name": "MJ Ladies White Cap",
      "cat": "headwear",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/ladies-cap-white-front.jpg",
          "back": "assets/products/ladies-cap-white-back.jpg"
        }
      ],
      "price": 49.99,
      "stock": {
        "White": {
          "One size": true
        }
      },
      "desc": "Our Ladies caps feature a clean and understated embroidered MJ logo design and has the versatility for everyday wear without losing the relaxed saltwater feel.",
      "fit": "Ladies'",
      "group": "ladies-cap"
    },
    {
      "id": "tournament-button-up-ripstop-navy",
      "name": "MJ Tournament Button up - Ripstop",
      "cat": "fishing",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/tournament-button-up-ripstop-navy-front.jpg",
          "back": "assets/products/tournament-button-up-ripstop-navy-back.jpg"
        }
      ],
      "price": 99.99,
      "stock": {
        "Navy": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "Keep cool and well covered with our Tournament-style button up shirts, a classic fishing design with subtle but classy MJ branding. Our Tournament shirts are engineered for performance and style and function.",
      "fabric": "Ripstop Button-up, 100% polyester 120gsm",
      "tag": "New",
      "group": "tournament-button-up-ripstop"
    },
    {
      "id": "tournament-button-up-ripstop-beige",
      "name": "MJ Tournament Button up - Ripstop",
      "cat": "fishing",
      "colours": [
        {
          "name": "Beige",
          "front": "assets/products/tournament-button-up-ripstop-beige-front.jpg",
          "back": "assets/products/tournament-button-up-ripstop-beige-back.jpg"
        }
      ],
      "price": 99.99,
      "stock": {
        "Beige": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "Keep cool and well covered with our Tournament-style button up shirts, a classic fishing design with subtle but classy MJ branding. Our Tournament shirts are engineered for performance and style and function.",
      "fabric": "Ripstop Button-up, 100% polyester 120gsm",
      "tag": "New",
      "group": "tournament-button-up-ripstop"
    },
    {
      "id": "tournament-button-up-cotton-white",
      "name": "MJ Tournament Button up - Cotton",
      "cat": "fishing",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/tournament-button-up-cotton-white-front.jpg",
          "back": "assets/products/tournament-button-up-cotton-white-back.jpg"
        }
      ],
      "price": 99.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "Keep cool and well covered with our Tournament-style button up shirts, a classic fishing design with subtle but classy MJ branding. Our Tournament shirts are engineered for performance and style and function.",
      "fabric": "Cotton Button-up, 100% cotton 120gsm",
      "tag": "New",
      "group": "tournament-button-up-cotton"
    },
    {
      "id": "tournament-button-up-cotton-navy",
      "name": "MJ Tournament Button up - Cotton",
      "cat": "fishing",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/tournament-button-up-cotton-navy-front.jpg",
          "back": "assets/products/tournament-button-up-cotton-navy-back.jpg"
        }
      ],
      "price": 99.99,
      "stock": {
        "Navy": {
          "XS": false,
          "S": false,
          "M": false,
          "L": true,
          "XL": true,
          "2XL": false,
          "3XL": false,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "Keep cool and well covered with our Tournament-style button up shirts, a classic fishing design with subtle but classy MJ branding. Our Tournament shirts are engineered for performance and style and function.",
      "fabric": "Cotton Button-up, 100% cotton 120gsm",
      "tag": "New",
      "group": "tournament-button-up-cotton"
    },
    {
      "id": "gold-outline-ls-sun-shirt",
      "name": "MJ Gold Outline LS Sun Shirt",
      "cat": "fishing",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/gold-outline-ls-sun-shirt-navy-front.jpg",
          "back": "assets/products/gold-outline-ls-sun-shirt-navy-back.jpg"
        }
      ],
      "price": 64.99,
      "stock": {
        "Navy": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "Featuring a bold yet simple MJ outline logo, the understated design of our long-sleeve polo is perfectly suited to any of your on-water activities, whatever they may consist of.",
      "fabric": "Long-sleeve Polo, 100% polyester 150gsm"
    },
    {
      "id": "ruby-outline-ls-sun-shirt",
      "name": "MJ Ruby Outline LS Sun Shirt",
      "cat": "fishing",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/ruby-outline-ls-sun-shirt-white-front.jpg",
          "back": "assets/products/ruby-outline-ls-sun-shirt-white-back.jpg"
        }
      ],
      "price": 64.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "Featuring a bold yet simple MJ outline logo, the understated design of our long-sleeve polo is perfectly suited to any of your on-water activities, whatever they may consist of.",
      "fabric": "Long-sleeve Polo, 100% polyester 150gsm"
    },
    {
      "id": "protect-flex-game-boat-hoodie",
      "name": "MJ Protect Flex Game Boat Hoodie",
      "cat": "fishing",
      "colours": [
        {
          "name": "White",
          "front": "assets/products/protect-flex-game-boat-hoodie-white-front.jpg",
          "back": "assets/products/protect-flex-game-boat-hoodie-white-back.jpg"
        }
      ],
      "price": 99.99,
      "stock": {
        "White": {
          "XS": false,
          "S": true,
          "M": true,
          "L": true,
          "XL": true,
          "2XL": true,
          "3XL": true,
          "4XL": false,
          "5XL": false
        }
      },
      "desc": "This design features a vintage-inspired game fishing boat design that celebrates a classic vessel from a bygone era and evokes a sense of offshore adventure, and that talks directly to the narrative of \"A life well fished\"."
    },
    {
      "id": "kids-crabby-ls-sun-shirt",
      "name": "MJ Kids Crabby LS Sun Shirt",
      "cat": "fishing",
      "colours": [
        {
          "name": "Navy",
          "front": "assets/products/kids-crabby-ls-sun-shirt-navy-front.jpg",
          "back": "assets/products/kids-crabby-ls-sun-shirt-navy-back.jpg"
        }
      ],
      "price": 59.99,
      "sizes": [
        "4Y",
        "6Y",
        "8Y",
        "10Y",
        "12Y",
        "14Y",
        "16Y"
      ],
      "stock": {
        "Navy": {
          "4Y": true,
          "6Y": true,
          "8Y": true,
          "10Y": true,
          "12Y": true,
          "14Y": false,
          "16Y": false
        }
      },
      "desc": "This design features everyone's favourite crustacean, the mighty mud crab, and has been arranged in a playful yet stylish print for kids who are living a life well fished. This sublimated polo is perfect for the active kid needing a durable but stylish shirt to live a life well fished.",
      "fabric": "Youth Long-sleeve Polo, 100% polyester 150gsm",
      "fit": "Kids"
    }
  ];
  // On-body model shots (AI-generated), each tagged with the products and colours it shows
  const LOOKS = [
    { img: 'assets/looks/os-outline-tee-white-beach-arms.jpg', items: [['mj-outline-logo-oversized-tee--white', 'White']] },
    { img: 'assets/looks/kids-crab-tee-driftwood-balance.jpg', items: [['kids-crabby-tee', 'Azure Blue']] },
    { img: 'assets/looks/ladies-navy-cord-riverbank.jpg', items: [['mj-broadwater-ladies-cord-short--navy', 'Navy']] },
    { img: 'assets/looks/dad-cap-sky-blue-riverbank-hug.jpg', items: [['dad-cap-sky-blue', 'Sky Blue']] },
    { img: 'assets/looks/marlin-navy-riverbank-log.jpg', items: [['marlin-compass-oversize-tee-navy', 'Navy']] },
    { img: 'assets/looks/tournament-cotton-white-beach-chair.jpg', items: [['tournament-button-up-cotton-white', 'White']] },
    { img: 'assets/looks/outline-regfit-white-tree.jpg', items: [['outline-logo-regfit-tee-white', 'White']] },
    { img: 'assets/looks/gold-outline-sun-shirt-tree.jpg', items: [['gold-outline-ls-sun-shirt', 'Navy']] },
    { img: 'assets/looks/kids-ruby-rashie-ute-beach.jpg', items: [['kids-ruby-bubble-rashie', 'White']] },
    { img: 'assets/looks/ladies-cap-white-back-hug.jpg', items: [['ladies-cap-white', 'White']] },
    { img: 'assets/looks/tournament-cotton-navy-back-fishing-r2.jpg', items: [['tournament-button-up-ripstop-navy', 'Navy']] },
    { img: 'assets/looks/tournament-cotton-white-beach-fishing-r2.jpg', items: [['tournament-button-up-cotton-white', 'White']] },
    { img: 'assets/looks/tournament-cotton-white-boat-detail-r2.jpg', items: [['tournament-button-up-cotton-white', 'White']] },
    { img: 'assets/looks/tournament-cotton-navy-boat-r2.jpg', items: [['tournament-button-up-cotton-navy', 'Navy']] },
    { img: 'assets/looks/tournament-cotton-navy-back-fishing-r2.jpg', items: [['tournament-button-up-cotton-navy', 'Navy']] },
    { img: 'assets/looks/ruby-sun-shirt-jetty-crabpot-r2.jpg', items: [['ruby-outline-ls-sun-shirt', 'White']] },
    { img: 'assets/looks/game-boat-hoodie-hug-beach-r2.jpg', items: [['protect-flex-game-boat-hoodie', 'White']] },
    { img: 'assets/looks/game-boat-hoodie-sunset-carry-r2.jpg', items: [['protect-flex-game-boat-hoodie', 'White']] },
    { img: 'assets/looks/game-boat-hoodie-shell-kids-r2.jpg', items: [['protect-flex-game-boat-hoodie', 'White']] },
    { img: 'assets/looks/navy-cord-murray-wall.jpg', items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: 'assets/looks/game-boat-hoodie-sunset-carry-r2.jpg', items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: 'assets/looks/sand-whiting-sunset-fishing.jpg', items: [['sand-whiting-tee', 'Beige']] },
    { img: 'assets/looks/mangrove-jack-tee-4wd-door.jpg', items: [['mangrove-jack-tee', 'White']] },
    { img: 'assets/looks/beige-cord-detail-riverbank-r2.jpg', items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: 'assets/looks/mangrove-relaxed-beige-cord.jpg', items: [['mangrove-jack-tee', 'White'], ['broadwater-cord-short-beige', 'Beige']] },
    { img: 'assets/looks/mangrove-salmon-cord.jpg', items: [['mangrove-jack-tee', 'White'], ['broadwater-cord-short-salmon', 'Salmon']] },
    { img: 'assets/looks/marlin-navy-beige-cord-riverbank-r2.jpg', items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: 'assets/looks/offshore-beige-cord.jpg', items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: 'assets/looks/ladies-mangrove-beige-cord.jpg', items: [['mangrove-jack-tee', 'White']] },
    { img: 'assets/looks/navy-cord-wading.jpg', items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: 'assets/looks/marlin-front-navy-cord.jpg', items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: 'assets/looks/marlin-back-navy-cord.jpg', items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: 'assets/looks/coral-trout-salmon-cord.jpg', items: [['broadwater-cord-short-salmon', 'Salmon']] },
    { img: 'assets/looks/dad-cap-beige-driftwood.jpg', items: [['dad-cap-beige', 'Beige']] },
    { img: 'assets/looks/dad-cap-navy-dashboard.jpg', items: [['dad-cap-navy', 'Navy']] },
    { img: 'assets/looks/dad-cap-beige-car-r2.jpg', items: [['dad-cap-beige', 'Beige']] },
    { img: 'assets/looks/striped-trucker-cap-navy-ruby-log.jpg', items: [['mj-striped-trucker-cap-navy-ruby--navy-ruby', 'Navy/Ruby']] },
    { img: 'assets/looks/marlin-navy-beige-cord-walk-r2.jpg', items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: 'assets/looks/murray-cod-laughing-navy-cord.jpg', items: [['murray-cod-fresh-tee', 'White'], ['broadwater-cord-short-navy', 'Navy']] },
    { img: 'assets/looks/murray-cod-tee-line-r2.jpg', items: [['murray-cod-fresh-tee', 'White']] },
    { img: 'assets/looks/sand-whiting-tee-line-r2.jpg', items: [['sand-whiting-tee', 'Beige']] },
    { img: 'assets/looks/salmon-cord-dunes-beach-r2.jpg', items: [['broadwater-cord-short-salmon', 'Salmon']] },
    { img: 'assets/looks/fish-tees-line-r2.jpg', items: [['sand-whiting-tee', 'Beige'], ['murray-cod-fresh-tee', 'White'], ['mangrove-jack-tee', 'White']] },
    { img: 'assets/looks/kids-rashies-clothesline.jpg', items: [['kids-ruby-bubble-rashie', 'White'], ['kids-crabby-rashie', 'Navy'], ['kids-gold-bubble-rashie', 'Navy']] },
    { img: 'assets/looks/kids-crabby-rashie-beach-rainbow.jpg', items: [['kids-crabby-rashie', 'Navy']] },
    { img: 'assets/looks/dad-cap-beige-beach-fishing.jpg', items: [['dad-cap-beige', 'Beige']] }
  ];
  // Looks for a product, matching colour first
  const looksFor = (id, colour) => {
    const has = LOOKS.filter((l) => l.items.some(([pid]) => pid === id));
    return has.filter((l) => l.items.some(([pid, c]) => pid === id && c === colour)).concat(has.filter((l) => !l.items.some(([pid, c]) => pid === id && c === colour)));
  };
  const wearing = (l) => l.items.map(([pid, c]) => { const p = PRODUCTS.find((x) => x.id === pid); return p ? `<a href="product.html#${pid}">${esc(p.name)}</a>` : ''; }).filter(Boolean).join(' · ');
  // Product-only campaign shots (nobody wearing them)
  const STILL = /(mangrove-jack-tee-4wd-door|dad-cap-beige-driftwood|dad-cap-navy-dashboard|murray-cod-tee-line|sand-whiting-tee-line|fish-tees-line|gold-outline-sun-shirt-tree|outline-regfit-white-tree|kids-rashies-clothesline|tournament-cotton-white-beach-chair|striped-trucker-cap-navy-ruby-log)(-r\d+)?\./;
  const lookTile = (l, opts = {}) => `
    <figure class="look">
      <a class="pimg" href="product.html#${l.items[0][0]}"><img src="${l.img}" alt="Model wearing ${esc(l.items.map(([pid]) => (PRODUCTS.find((x) => x.id === pid) || {}).name).join(' and '))}" loading="lazy">${(() => { const p = PRODUCTS.find((x) => x.id === l.items[0][0]); const c = p && (p.colours.find((x) => x.name === l.items[0][1]) || p.colours[0]); return c && opts.flat !== false ? `<img class="alt alt-flat" src="${c.front}" alt="" loading="lazy">` : ''; })()}</a>
      <figcaption><span class="small">${STILL.test(l.img) ? 'In the wild' : 'Wearing'}</span> ${wearing(l)}</figcaption>
    </figure>`;
  const CATS = { tees: 'Shirts', shorts: 'Shorts', fishing: 'Fishing Shirts', headwear: 'Headwear' };
  const CAT_LONG = { tees: 'Shirts', shorts: 'Shorts', fishing: 'Fishing Shirts', headwear: 'Headwear' };
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '$' + n.toFixed(2);
  const priceText = (p) => p.price ? money(p.price) : '[$PRICE]';
  const soldOut = (p) => !!p.stock && Object.values(p.stock).every((c) => Object.values(c).every((v) => !v));
  const SWATCH = { Pink: '#f2b8c6', 'Azure Blue': '#3f7fc4', Beige: '#d8cbb2', Navy: '#1f2a44', Salmon: '#e19a87', 'Sky Blue': '#5b93e2', White: '#f4f1e8' };
  const siblings = (p) => p.group ? PRODUCTS.filter((x) => x.group === p.group) : [p];
  const swatches = (p) => p.group ? `<div class="swatches" role="group" aria-label="Colour">${siblings(p).map((s) => `<button type="button" class="swatch" data-to="${s.id}" aria-pressed="${s.id === p.id}" aria-label="${esc(s.colours[0].name)}" title="${esc(s.colours[0].name)}" style="--sw:${SWATCH[s.colours[0].name] || '#ccc'}"></button>`).join('')}</div>` : '';
  const tile = (p) => {
    const c = p.colours[0];
    return `
    <div class="ptile" data-id="${p.id}">
      <a href="product.html#${p.id}" class="ptile-link">
        <div class="pimg"><img src="${c.front}" alt="${esc(p.name)} in ${esc(c.name)}" loading="lazy">${(() => { const l = looksFor(p.id, c.name)[0]; return l ? `<img class="alt alt-look" src="${l.img}" alt="" loading="lazy">` : `<img class="alt" src="${c.back}" alt="" loading="lazy">`; })()}${p.tag ? `<span class="ptag">${esc(p.tag)}</span>` : ''}</div>
        <div class="pmeta"><span class="pname">${esc(p.name)}</span><span class="pprice">${soldOut(p) ? 'Sold out' : priceText(p)}</span></div>
        <div class="pcols">${p.group ? esc(c.name) : (p.colours.length > 1 ? p.colours.length + ' colours · ' : '') + esc(p.colours.map((x) => x.name).join(' · '))}</div>
      </a>${swatches(p)}
    </div>`;
  };
  // Clicking a colour dot swaps that tile to the sibling listing
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.ptile .swatch'); if (!b) return;
    const next = PRODUCTS.find((x) => x.id === b.dataset.to); const t = b.closest('.ptile');
    if (next && t) { t.outerHTML = tile(next); const nt = document.querySelector(`.ptile[data-id="${next.id}"] .swatch[data-to="${next.id}"]`); if (nt) nt.focus(); }
  });
  const count = (c) => PRODUCTS.filter((p) => p.cat === c).length;
  const indexList = (closeAttr) => ['tees', 'shorts', 'fishing', 'headwear'].map((c) =>
    `<a href="shop.html#${c}"${closeAttr}>${CAT_LONG[c]}<small>${count(c) || 'Soon'}</small></a>`).join('');
  window.MJ = { PRODUCTS, CATS, CAT_LONG, esc, tile, indexList, money, priceText, LOOKS, looksFor, lookTile, siblings, SWATCH };

  const header = `
  <header class="site" id="hdr">
    <div class="hdr">
      <div class="hdr-l">
        <button class="navlink" type="button" id="shopBtn" aria-expanded="false" aria-controls="mega">Shop <span aria-hidden="true">↓</span></button>
        <a class="navlink hide-sm" href="about.html">Our story</a>
      </div>
      <a href="index.html" class="logo" aria-label="Mango Jack home"><img class="lw" src="assets/logo-white.png" alt=""><img class="lc" src="assets/logo-colour.png" alt=""></a>
      <div class="hdr-r">
        <button class="navlink hide-sm" type="button" id="searchBtn" aria-expanded="false" aria-controls="search">Search</button>
        <button class="navlink" type="button" data-open="drawer">Bag (<span id="bagCount">0</span>)</button>
      </div>
    </div>
    <div class="mega" id="mega">
      <div class="mega-inner">
        <div>
          <span class="label">Summer 26 · The launch collection</span>
          <nav class="index" aria-label="Shop categories">${indexList('')}<a href="shop.html">Shop all<small>${PRODUCTS.length}</small></a></nav>
          <p class="only-sm" style="gap:22px;margin-top:18px"><a class="navlink" href="about.html">Our story</a><a class="navlink" href="contact.html">Contact</a><button class="navlink" type="button" id="searchBtn2">Search</button></p>
        </div>
        <a href="shop.html" class="media"><img class="bg" src="assets/shop-all-banner.jpg" alt="" loading="lazy"></a>
      </div>
    </div>
    <div class="search" id="search">
      <form role="search" id="searchForm">
        <label for="q" class="sr">Search products</label>
        <input id="q" type="search" placeholder="Search t-shirts, shorts, headwear" autocomplete="off">
      </form>
      <div class="search-results" id="searchResults"></div>
    </div>
  </header>`;

  const footer = `
  <footer>
    <div class="f1">
      <a href="#top" aria-label="Back to top"><img src="assets/logo-colour.png" alt="Mango Jack" loading="lazy"></a>
      <nav aria-label="Footer"><a href="shop.html">Shop</a><a href="about.html">Our story</a><a href="contact.html">Contact</a><a href="#top">Back to top ↑</a></nav>
    </div>
    <div class="f2">
      <span>1300 734 708 · <a href="https://www.instagram.com/mangojackau/" target="_blank" rel="noopener">Instagram @MangoJack_AU</a></span>
      <span><a href="/policies/privacy-policy">Privacy policy</a> · <a href="/policies/refund-policy">Refund policy</a> · <a href="/policies/terms-of-service">Terms of service</a></span>
      <small>© Mango Jack 2026</small>
    </div>
  </footer>
  <div class="scrim" id="scrim"></div>
  <aside class="panel drawer" id="drawer" aria-label="Shopping bag" aria-hidden="true">
    <div class="drawer-hd"><span class="label" style="margin:0">Bag (<span id="bagCount2">0</span>)</span><button class="navlink" type="button" data-close>Close ✕</button></div>
    <div class="drawer-bd">
      <p class="small">Shipping calculated at checkout</p>
      <div id="bagItems"></div>
      <div><span class="label">Complete the look</span><div class="cl" id="bagCl"></div></div>
    </div>
    <div class="drawer-ft"><div class="row"><span class="label" style="margin:0">Subtotal</span><span id="subtotal">$0.00 AUD</span></div><button class="btn btn-wide" type="button">Checkout <span aria-hidden="true">→</span></button></div>
  </aside>`;

  document.body.id = 'top';
  document.getElementById('site-header').outerHTML = header;
  document.getElementById('site-footer').outerHTML = footer;

  const body = document.body;
  const hdr = document.getElementById('hdr');
  const scrim = document.getElementById('scrim');
  const drawer = document.getElementById('drawer');
  const closeDrawer = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); scrim.classList.remove('open'); };
  const openDrawer = () => { setMega(false); drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('open'); };
  document.querySelectorAll('[data-open="drawer"]').forEach((b) => b.addEventListener('click', openDrawer));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  scrim.addEventListener('click', closeDrawer);

  // Header sits clear over a hero, turns to paper after scrolling
  const overHero = body.dataset.hero === '1';
  const onScroll = () => hdr.classList.toggle('solid', !overHero || window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (!overHero) body.classList.add('pad-top');

  // Shop menu
  const shopBtn = document.getElementById('shopBtn'); let t;
  function setMega(on) { hdr.classList.toggle('menu-open', on); shopBtn.setAttribute('aria-expanded', on); }
  shopBtn.addEventListener('click', () => setMega(!hdr.classList.contains('menu-open')));
  if (matchMedia('(hover:hover)').matches) {
    shopBtn.addEventListener('mouseenter', () => { clearTimeout(t); setMega(true); });
    hdr.addEventListener('mouseleave', () => { t = setTimeout(() => setMega(false), 150); });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); setMega(false); setSearch(false); } });

  // Search
  const s = document.getElementById('search'), q = document.getElementById('q'), sr = document.getElementById('searchResults');
  const sBtns = [document.getElementById('searchBtn'), document.getElementById('searchBtn2')];
  function setSearch(on) { s.classList.toggle('open', on); hdr.classList.toggle('search-open', on); sBtns.forEach((b) => b.setAttribute('aria-expanded', on)); if (on) { setMega(false); q.focus(); } }
  sBtns.forEach((b) => b.addEventListener('click', () => setSearch(!s.classList.contains('open'))));
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    const SYN = { tees: 'tee t-shirt tshirt shirt', shorts: 'short', headwear: 'cap hat', fishing: 'fishing shirt long sleeve' };
    const stem = v.replace(/s$/, '');
    const hits = v ? PRODUCTS.filter((p) => (p.name + ' ' + CATS[p.cat] + ' ' + SYN[p.cat] + ' ' + p.colours.map((x) => x.name).join(' ')).toLowerCase().includes(stem)) : [];
    sr.innerHTML = v ? (hits.length ? hits.map((p) => `<a href="product.html#${p.id}"><span>${esc(p.name)}</span><span class="small">${esc(CATS[p.cat])} · ${esc(p.colours.map((x) => x.name).join(', '))}</span></a>`).join('') : '<p class="small" style="padding:12px 0">No matches yet. Try tee, short or cap.</p>') : '';
  });
  document.getElementById('searchForm').addEventListener('submit', (e) => { e.preventDefault(); const first = sr.querySelector('a'); if (first) location.href = first.getAttribute('href'); });

  // Bag, remembered between pages in this browser
  const load = () => { try { return JSON.parse(localStorage.getItem('mj-bag') || '[]'); } catch (e) { return []; } };
  const save = (b) => { try { localStorage.setItem('mj-bag', JSON.stringify(b)); } catch (e) {} };
  let bag = load().filter((i) => PRODUCTS.some((p) => p.id === i.id));
  const renderBag = () => {
    const n = bag.reduce((a, i) => a + i.qty, 0);
    document.getElementById('bagCount').textContent = n;
    document.getElementById('bagCount2').textContent = n;
    const priced = bag.every((i) => (PRODUCTS.find((p) => p.id === i.id) || {}).price);
    const sum = bag.reduce((a, i) => a + ((PRODUCTS.find((p) => p.id === i.id) || {}).price || 0) * i.qty, 0);
    document.getElementById('subtotal').textContent = !n ? '$0.00 AUD' : (priced ? money(sum) + ' AUD' : money(sum) + ' + [$PRICE] items');
    document.getElementById('bagItems').innerHTML = bag.length ? bag.map((i, ix) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      const c = p.colours.find((x) => x.name === i.colour) || p.colours[0];
      return `<div class="line-item"><a href="product.html#${p.id}" class="pimg"><img src="${c.front}" alt=""></a><div><div>${esc(p.name)}</div><div class="small" style="margin-top:4px">${esc(i.colour)} · ${esc(i.size)}</div><div style="margin-top:4px">${priceText(p)}</div><div class="qty"><button type="button" data-q="${ix}" data-d="-1" aria-label="Remove one">−</button><span>${i.qty}</span><button type="button" data-q="${ix}" data-d="1" aria-label="Add one">+</button></div></div></div>`;
    }).join('') : '<p style="color:var(--ink-2)">Your bag is empty.</p>';
    const inBag = new Set(bag.map((i) => PRODUCTS.find((p) => p.id === i.id).cat));
    const inIds = new Set(bag.map((i) => i.id));
    const order = ['tees', 'shorts', 'headwear'].filter((c) => !inBag.has(c)).concat(['tees', 'shorts', 'headwear']);
    const sugg = [];
    for (const c of order) { const p = PRODUCTS.find((x) => x.cat === c && !inIds.has(x.id) && !sugg.includes(x)); if (p) sugg.push(p); if (sugg.length === 3) break; }
    document.getElementById('bagCl').innerHTML = sugg.map((p) => `<a href="product.html#${p.id}" class="pimg" aria-label="${esc(p.name)}"><img src="${p.colours[0].front}" alt=""></a>`).join('');
  };
  document.getElementById('bagItems').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const i = bag[+b.dataset.q]; i.qty += +b.dataset.d; if (i.qty < 1) bag.splice(+b.dataset.q, 1);
    save(bag); renderBag();
  });
  window.MJ.addToBag = (id, colour, size) => {
    const ex = bag.find((i) => i.id === id && i.colour === colour && i.size === size);
    if (ex) ex.qty++; else bag.push({ id, colour, size, qty: 1 });
    save(bag); renderBag(); openDrawer();
  };
  renderBag();

  // Shared size picker for any [data-buy] block: chips + add button
  window.MJ.sizePicker = (root, getId, getColour) => {
    const btn = root.querySelector('[data-add]');
    let size = (root.querySelector('[data-size][aria-pressed="true"]') || {}).textContent || '';
    root.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-size]');
      if (chip) {
        root.querySelectorAll('[data-size]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
        chip.setAttribute('aria-pressed', 'true'); size = chip.textContent;
        btn.firstChild.textContent = chip.dataset.oos ? 'Notify me when back ' : 'Add to bag ';
        return;
      }
      if (e.target.closest('[data-add]')) {
        const label = btn.firstChild.textContent.trim();
        if (label.startsWith('Notify')) { btn.firstChild.textContent = 'We’ll email you '; return; }
        if (label !== 'Add to bag') return;
        window.MJ.addToBag(getId(), getColour(), size);
      }
    });
    return { reset: () => { size = (root.querySelector('[data-size][aria-pressed="true"]') || {}).textContent || ''; btn.firstChild.textContent = 'Add to bag '; } };
  };

}
