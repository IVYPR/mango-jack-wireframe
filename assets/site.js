/* Mango Jack theme (ported from the approved staging site) · shared header, footer, bag and product data */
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
          "front": (MJ_A+"p-murray-cod-fresh-tee-beige-front-v5.jpg"),
          "back": (MJ_A+"p-murray-cod-fresh-tee-beige-back-v5.jpg")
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
          "front": (MJ_A+"p-sand-whiting-tee-beige-front-v5.jpg"),
          "back": (MJ_A+"p-sand-whiting-tee-beige-back-v5.jpg")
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
          "front": (MJ_A+"p-mangrove-jack-tee-white-front-v5.jpg"),
          "back": (MJ_A+"p-mangrove-jack-tee-white-back-v5.jpg")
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
          "front": (MJ_A+"p-outline-logo-regfit-tee-white-front-v2-v5.jpg"),
          "back": (MJ_A+"p-outline-logo-regfit-tee-white-back-v2-v5.jpg")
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
          "front": (MJ_A+"p-outline-logo-regfit-tee-navy-front-v2-v5.jpg"),
          "back": (MJ_A+"p-outline-logo-regfit-tee-navy-back-v2-v5.jpg")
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
          "front": (MJ_A+"p-marlin-compass-oversize-tee-white-front-v3-v5.jpg"),
          "back": (MJ_A+"p-marlin-compass-oversize-tee-white-back-v3-v5.jpg")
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
          "front": (MJ_A+"p-marlin-compass-oversize-tee-navy-front-v3-v5.jpg"),
          "back": (MJ_A+"p-marlin-compass-oversize-tee-navy-back-v3-v5.jpg")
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
          "front": (MJ_A+"p-kids-crabby-tee-azure-front-v5.jpg"),
          "back": (MJ_A+"p-kids-crabby-tee-azure-back-v5.jpg")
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
          "front": (MJ_A+"p-kids-gold-outline-tee-navy-front-v5.jpg"),
          "back": (MJ_A+"p-kids-gold-outline-tee-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-kids-ruby-bubble-tee-white-front-v5.jpg"),
          "back": (MJ_A+"p-kids-ruby-bubble-tee-white-back-v5.jpg")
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
          "front": (MJ_A+"p-kids-ruby-bubble-rashie-white-front-v5.jpg"),
          "back": (MJ_A+"p-kids-ruby-bubble-rashie-white-back-v5.jpg")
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
          "front": (MJ_A+"p-kids-crabby-rashie-navy-front-v5.jpg"),
          "back": (MJ_A+"p-kids-crabby-rashie-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-broadwater-cord-short-beige-front-v5.jpg"),
          "back": (MJ_A+"p-broadwater-cord-short-beige-back-v5.jpg")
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
          "front": (MJ_A+"p-broadwater-cord-short-navy-front-v5.jpg"),
          "back": (MJ_A+"p-broadwater-cord-short-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-broadwater-cord-short-salmon-front-v5.jpg"),
          "back": (MJ_A+"p-broadwater-cord-short-salmon-back-v5.jpg")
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
          "front": (MJ_A+"p-dad-cap-beige-front-v5.jpg"),
          "back": (MJ_A+"p-dad-cap-beige-back-v5.jpg")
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
          "front": (MJ_A+"p-dad-cap-sky-blue-front-v5.jpg"),
          "back": (MJ_A+"p-dad-cap-sky-blue-back-v5.jpg")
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
          "front": (MJ_A+"p-dad-cap-navy-front-v5.jpg"),
          "back": (MJ_A+"p-dad-cap-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-ladies-cap-pink-front-v5.jpg"),
          "back": (MJ_A+"p-ladies-cap-pink-back-v5.jpg")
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
          "front": (MJ_A+"p-ladies-cap-white-front-v5.jpg"),
          "back": (MJ_A+"p-ladies-cap-white-back-v5.jpg")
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
          "front": (MJ_A+"p-tournament-button-up-ripstop-navy-front-v5.jpg"),
          "back": (MJ_A+"p-tournament-button-up-ripstop-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-tournament-button-up-ripstop-beige-front-v5.jpg"),
          "back": (MJ_A+"p-tournament-button-up-ripstop-beige-back-v5.jpg")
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
          "front": (MJ_A+"p-tournament-button-up-cotton-white-front-v5.jpg"),
          "back": (MJ_A+"p-tournament-button-up-cotton-white-back-v5.jpg")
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
          "front": (MJ_A+"p-tournament-button-up-cotton-navy-front-v5.jpg"),
          "back": (MJ_A+"p-tournament-button-up-cotton-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-gold-outline-ls-sun-shirt-navy-front-v5.jpg"),
          "back": (MJ_A+"p-gold-outline-ls-sun-shirt-navy-back-v5.jpg")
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
          "front": (MJ_A+"p-ruby-outline-ls-sun-shirt-white-front-v5.jpg"),
          "back": (MJ_A+"p-ruby-outline-ls-sun-shirt-white-back-v5.jpg")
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
          "front": (MJ_A+"p-protect-flex-game-boat-hoodie-white-front-v5.jpg"),
          "back": (MJ_A+"p-protect-flex-game-boat-hoodie-white-back-v5.jpg")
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
          "front": (MJ_A+"p-kids-crabby-ls-sun-shirt-navy-front-v5.jpg"),
          "back": (MJ_A+"p-kids-crabby-ls-sun-shirt-navy-back-v5.jpg")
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
  // ---- Catalogue comes straight from Shopify; our photography and copy overlay it ----
  const MJ_HANDLE = {"murray-cod-fresh-tee": "murray-cod-fresh-tee", "sand-whiting-tee": "sand-whiting-ghost-tee-1", "mangrove-jack-tee": "mangrove-jack-assassin-tee", "broadwater-cord-short-beige": "mj-broadwater-cord-short", "broadwater-cord-short-navy": "mj-broadwater-cord-short", "broadwater-cord-short-salmon": "mj-broadwater-cord-short", "dad-cap-beige": "mj-beige-dad-cap", "dad-cap-sky-blue": "mj-sky-blue-dad-cap", "dad-cap-navy": "mj-navy-dad-cap", "tournament-button-up-ripstop-navy": "mj-tournament-button-up-ripstop", "tournament-button-up-ripstop-beige": "mj-tournament-button-up-ripstop", "tournament-button-up-cotton-white": "mj-tournament-button-up-cotton", "tournament-button-up-cotton-navy": "mj-tournament-button-up-cotton", "gold-outline-ls-sun-shirt": "mj-gold-outline-ls-sun-shirt", "ruby-outline-ls-sun-shirt": "mj-ruby-outline-ls-sun-shirt", "outline-logo-regfit-tee-white": "mj-outline-logo-regfit-tee", "outline-logo-regfit-tee-navy": "mj-outline-logo-regfit-tee", "marlin-compass-oversize-tee-white": "marlin-compass-oversize-tee", "marlin-compass-oversize-tee-navy": "marlin-compass-oversize-tee", "ladies-cap-pink": "mj-ladies-pink-cap", "ladies-cap-white": "mj-ladies-white-cap", "kids-crabby-tee": "mj-crabby-kids-tee", "kids-gold-outline-tee": "mj-kids-gold-outline-tee", "kids-ruby-bubble-tee": "mj-kids-ruby-bubble-tee", "kids-ruby-bubble-rashie": "mj-kids-ruby-bubble-rashie", "kids-crabby-rashie": "mj-crabby-kids-rashie", "protect-flex-game-boat-hoodie": "mj-protect-flex-game-boat-hoodie", "kids-crabby-ls-sun-shirt": "mj-kids-crabby-ls-sun-shirt"};
  const MJ_EXTRA = {"mj-ls-button-up-nbp-cotton": {"white": "ls-button-up-nbp-cotton-white"}, "mj-broadwater-ladies-cord-short": {"beige": "ladies-broadwater-cord-short-beige", "navy": "ladies-broadwater-cord-short-navy", "salmon": "ladies-broadwater-cord-short-salmon"}, "mj-striped-trucker-cap-navy-ruby": {"navy/ruby": "striped-trucker-cap-navy-ruby", "navy-ruby": "striped-trucker-cap-navy-ruby", "one colour": "striped-trucker-cap-navy-ruby"}, "mj-striped-trucker-cap-navy-ruby-copy": {"orange/grey": "striped-trucker-cap-orange-grey", "orange-grey": "striped-trucker-cap-orange-grey", "one colour": "striped-trucker-cap-orange-grey"}, "land-rover-beach-oversize-tee-1": {"white": "land-rover-beach-oversize-tee-white-r2"}, "coral-trout-tournament-tee": {"white": "coral-trout-tournament-tee-white-r2"}, "mango-jack-assassin-tee-youth": {"white": "mangrove-jack-assassin-tee-youth-white"}, "mj-terry-towel-short": {"navy": "terry-towel-short-navy"}, "noosa-north-reef-tee-1": {"white": "noosa-north-reef-tee-white-r2"}, "mj-offshore-fishing-club-tee": {"navy": "offshore-fishing-club-tee-navy-r2"}, "mj-large-outline-regfit-tee": {"white": "large-outline-regfit-tee-white-r2"}, "sand-whiting-ghost-tee-youth": {"beige": "kids-sand-whiting-tee-cream"}, "mj-ladies-fitted-tee": {"white": "ladies-fitted-tee-white"}, "mj-outline-logo-oversized-tee": {"white": "outline-logo-oversized-tee-white-r2", "navy": "outline-logo-oversized-tee-navy-r2"}, "mj-tournament-button-up-ripstop": {"white": "tournament-button-up-ripstop-white"}, "mj-sky-blue-dad-cap": {"sky blue": "dad-cap-sky-blue"}, "mj-navy-dad-cap": {"navy": "dad-cap-navy"}};
  const SIZE_NORM = { Small: 'S', Medium: 'M', Large: 'L', 'Extra Large': 'XL' };
  const CAT_OF = { shirts: 'tees', shorts: 'shorts', 'fishing-shirts': 'fishing', headwear: 'headwear' };
  const SHOP = window.MJ_SHOP || {};
  // Colours kept off the site until there is a photo
  const MJ_HIDE = [];
  const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const shopColourImgs = (s, vs, col, singleColour) => {
    const colLow = col.toLowerCase();
    const colSlug = slug(col);
    const re = colSlug ? new RegExp('(^|[^a-z0-9])' + colSlug.replace(/-/g, '[-_]?') + '([^a-z0-9]|$)') : null;
    const matchesCol = (im) => {
      const alt = String((im && im.a) || '').toLowerCase();
      const file = (String((im && im.u) || '').toLowerCase().split('?')[0].split('/').pop() || '');
      return !!(alt && alt.includes(colLow)) || !!(re && re.test(file));
    };
    const vImgs = vs.map((v) => v.img).filter(Boolean);
    const gImgs = (s.imgs || []).filter(matchesCol).map((im) => im.u).filter(Boolean);
    const out = [...new Set(vImgs.concat(gImgs))];
    if (out.length) return out;
    return singleColour ? [...new Set((s.imgs || []).map((im) => im.u).filter(Boolean))] : [];
  };
  const ph = (title, colour) => {
    const t = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="#f2f0eb"/><text x="500" y="470" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="34" fill="#1f2a44">${t(title)}</text><text x="500" y="520" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="26" fill="#6e6e6e">${t(colour)} · Photo coming soon</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  // Overlay from the approved staging catalogue, keyed by Shopify handle and colour
  const OVER = {}; const TRANS = {}; const ORDER = [];
  for (const p of PRODUCTS) {
    const h = MJ_HANDLE[p.id]; if (!h) continue;
    for (const c of p.colours) {
      const k = h + '|' + c.name.toLowerCase();
      OVER[k] = { front: c.front, back: c.back, desc: p.desc, fabric: p.fabric, fit: p.fit, tag: p.tag, group: p.group };
      if (!ORDER.includes(h)) ORDER.push(h);
    }
    TRANS[p.id] = h + '--' + slug(p.colours[0].name);
  }
  for (const [h, cols] of Object.entries(MJ_EXTRA)) for (const [c, file] of Object.entries(cols)) {
    const k = h + '|' + c; if (!OVER[k]) OVER[k] = { front: MJ_A + 'p-' + file + '-front-v5.jpg', back: MJ_A + 'p-' + file + '-back-v5.jpg' };
  }
  PRODUCTS.splice(0);
  const VARIANTS = {};
  const handles = ORDER.filter((h) => SHOP[h]).concat(Object.keys(SHOP).filter((h) => !ORDER.includes(h)));
  for (const h of handles) {
    const s = SHOP[h];
    const ci = s.options.findIndex((o) => /colou?r/i.test(o)); const si = s.options.findIndex((o) => /size/i.test(o));
    const cats = (s.cols || []).map((c) => CAT_OF[c]).filter(Boolean);
    const guess = /short/i.test(s.type) ? 'shorts' : /cap|hat/i.test(s.type + ' ' + s.title) ? 'headwear' : /button|polo|hoodie|sun shirt/i.test(s.type + ' ' + s.title) ? 'fishing' : 'tees';
    const cat = ['fishing', 'shorts', 'headwear', 'tees'].find((c) => cats.includes(c)) || guess;
    const colourNames = ci > -1 ? [...new Set(s.variants.map((v) => v.o[ci]))] : [(s.title.split(' - ')[1] || 'One colour').trim()];
    for (const col of colourNames) {
      if (MJ_HIDE.includes(h + '|' + col.toLowerCase())) continue;
      const o = OVER[h + '|' + col.toLowerCase()] || {};
      const vs = s.variants.filter((v) => ci < 0 || v.o[ci] === col);
      const stock = {}; const vid = {};
      for (const v of vs) { const size = si > -1 ? (SIZE_NORM[v.o[si]] || v.o[si]) : 'One size'; stock[size] = !!v.a; vid[size] = v.id; VARIANTS[v.id] = { id: h + '--' + slug(col), colour: col, size }; }
      const sizes = Object.keys(vid);
      const shopImgs = shopColourImgs(s, vs, col, colourNames.length === 1);
      const front = o.front || shopImgs[0] || ph(s.title, col);
      const back = o.back || shopImgs[1] || shopImgs[0] || ph(s.title, col);
      PRODUCTS.push({
        id: h + '--' + slug(col), handle: h, name: s.title.replace(/\s+/g, ' ').trim(), cat, cats,
        colours: [{ name: col, front, back }],
        price: s.price / 100, sizes, stock: { [col]: stock }, vid: { [col]: vid },
        desc: o.desc || s.desc || '', fabric: o.fabric,
        fit: o.fit || (sizes.some((z) => /\dY$/.test(z)) ? 'Kids' : /ladies/i.test(s.title) ? "Ladies'" : undefined),
        tag: o.tag, tags: s.tags || [], group: colourNames.length > 1 ? h : o.group,
      });
    }
  }
  const MJ_IN = (p, c) => (p.cats && p.cats.length ? p.cats : []).includes(c);
  window.MJ_IN = MJ_IN;
  const purl = (id) => { const p = PRODUCTS.find((x) => x.id === id); if (!p) return '/collections/all'; const twins = PRODUCTS.filter((x) => x.handle === p.handle).length > 1; return '/products/' + p.handle + (twins ? '?colour=' + encodeURIComponent(p.colours[0].name) : ''); };
  const pdpId = () => { const h = window.MJ_PDP; const col = new URLSearchParams(location.search).get('colour'); const c = PRODUCTS.filter((x) => x.handle === h); return ((col && c.find((x) => x.colours.some((k) => k.name === col))) || c[0] || {}).id; };

  // On-body model shots (AI-generated), each tagged with the products and colours it shows
  const LOOKS = [
    { img: (MJ_A+'l-os-outline-tee-white-beach-arms.jpg'), items: [['mj-outline-logo-oversized-tee--white', 'White']] },
    { img: (MJ_A+'l-kids-crab-tee-driftwood-balance.jpg'), items: [['kids-crabby-tee', 'Azure Blue']] },
    { img: (MJ_A+'l-ladies-navy-cord-riverbank.jpg'), items: [['mj-broadwater-ladies-cord-short--navy', 'Navy']] },
    { img: (MJ_A+'l-dad-cap-sky-blue-riverbank-hug.jpg'), items: [['dad-cap-sky-blue', 'Sky Blue']] },
    { img: (MJ_A+'l-marlin-navy-riverbank-log.jpg'), items: [['marlin-compass-oversize-tee-navy', 'Navy']] },
    { img: (MJ_A+'l-tournament-cotton-white-beach-chair.jpg'), items: [['tournament-button-up-cotton-white', 'White']] },
    { img: (MJ_A+'l-outline-regfit-white-tree.jpg'), items: [['outline-logo-regfit-tee-white', 'White']] },
    { img: (MJ_A+'l-gold-outline-sun-shirt-tree.jpg'), items: [['gold-outline-ls-sun-shirt', 'Navy']] },
    { img: (MJ_A+'l-kids-ruby-rashie-ute-beach.jpg'), items: [['kids-ruby-bubble-rashie', 'White']] },
    { img: (MJ_A+'l-ladies-cap-white-back-hug.jpg'), items: [['ladies-cap-white', 'White']] },
    { img: (MJ_A+'l-tournament-cotton-navy-back-fishing-r2.jpg'), items: [['tournament-button-up-ripstop-navy', 'Navy']] },
    { img: (MJ_A+'l-tournament-cotton-white-beach-fishing-r2.jpg'), items: [['tournament-button-up-cotton-white', 'White']] },
    { img: (MJ_A+'l-tournament-cotton-white-boat-detail-r2.jpg'), items: [['tournament-button-up-cotton-white', 'White']] },
    { img: (MJ_A+'l-tournament-cotton-navy-boat-r2.jpg'), items: [['tournament-button-up-cotton-navy', 'Navy']] },
    { img: (MJ_A+'l-tournament-cotton-navy-back-fishing-r2.jpg'), items: [['tournament-button-up-cotton-navy', 'Navy']] },
    { img: (MJ_A+'l-ruby-sun-shirt-jetty-crabpot-r2.jpg'), items: [['ruby-outline-ls-sun-shirt', 'White']] },
    { img: (MJ_A+'l-game-boat-hoodie-hug-beach-r2.jpg'), items: [['protect-flex-game-boat-hoodie', 'White']] },
    { img: (MJ_A+'l-game-boat-hoodie-sunset-carry-r2.jpg'), items: [['protect-flex-game-boat-hoodie', 'White']] },
    { img: (MJ_A+'l-game-boat-hoodie-shell-kids-r2.jpg'), items: [['protect-flex-game-boat-hoodie', 'White']] },
    { img: (MJ_A+'l-navy-cord-murray-wall.jpg'), items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: (MJ_A+'l-game-boat-hoodie-sunset-carry-r2.jpg'), items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: (MJ_A+'l-sand-whiting-sunset-fishing.jpg'), items: [['sand-whiting-tee', 'Beige']] },
    { img: (MJ_A+'l-mangrove-jack-tee-4wd-door.jpg'), items: [['mangrove-jack-tee', 'White']] },
    { img: (MJ_A+'l-beige-cord-detail-riverbank-r2.jpg'), items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: (MJ_A+'l-mangrove-relaxed-beige-cord.jpg'), items: [['mangrove-jack-tee', 'White'], ['broadwater-cord-short-beige', 'Beige']] },
    { img: (MJ_A+'l-mangrove-salmon-cord.jpg'), items: [['mangrove-jack-tee', 'White'], ['broadwater-cord-short-salmon', 'Salmon']] },
    { img: (MJ_A+'l-marlin-navy-beige-cord-riverbank-r2.jpg'), items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: (MJ_A+'l-offshore-beige-cord.jpg'), items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: (MJ_A+'l-ladies-mangrove-beige-cord.jpg'), items: [['mangrove-jack-tee', 'White']] },
    { img: (MJ_A+'l-navy-cord-wading.jpg'), items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: (MJ_A+'l-marlin-front-navy-cord.jpg'), items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: (MJ_A+'l-marlin-back-navy-cord.jpg'), items: [['broadwater-cord-short-navy', 'Navy']] },
    { img: (MJ_A+'l-coral-trout-salmon-cord.jpg'), items: [['broadwater-cord-short-salmon', 'Salmon']] },
    { img: (MJ_A+'l-dad-cap-beige-driftwood.jpg'), items: [['dad-cap-beige', 'Beige']] },
    { img: (MJ_A+'l-dad-cap-navy-dashboard.jpg'), items: [['dad-cap-navy', 'Navy']] },
    { img: (MJ_A+'l-dad-cap-beige-car-r2.jpg'), items: [['dad-cap-beige', 'Beige']] },
    { img: (MJ_A+'l-striped-trucker-cap-navy-ruby-log.jpg'), items: [['mj-striped-trucker-cap-navy-ruby--navy-ruby', 'Navy/Ruby']] },
    { img: (MJ_A+'l-marlin-navy-beige-cord-walk-r2.jpg'), items: [['broadwater-cord-short-beige', 'Beige']] },
    { img: (MJ_A+'l-murray-cod-laughing-navy-cord.jpg'), items: [['murray-cod-fresh-tee', 'White'], ['broadwater-cord-short-navy', 'Navy']] },
    { img: (MJ_A+'l-murray-cod-tee-line-r2.jpg'), items: [['murray-cod-fresh-tee', 'White']] },
    { img: (MJ_A+'l-sand-whiting-tee-line-r2.jpg'), items: [['sand-whiting-tee', 'Beige']] },
    { img: (MJ_A+'l-salmon-cord-dunes-beach-r2.jpg'), items: [['broadwater-cord-short-salmon', 'Salmon']] },
    { img: (MJ_A+'l-fish-tees-line-r2.jpg'), items: [['sand-whiting-tee', 'Beige'], ['murray-cod-fresh-tee', 'White'], ['mangrove-jack-tee', 'White']] },
    { img: (MJ_A+'l-kids-rashies-clothesline.jpg'), items: [['kids-ruby-bubble-rashie', 'White'], ['kids-crabby-rashie', 'Navy'], ['kids-gold-bubble-rashie', 'Navy']] },
    { img: (MJ_A+'l-kids-crabby-rashie-beach-rainbow.jpg'), items: [['kids-crabby-rashie', 'Navy']] },
    { img: (MJ_A+'l-dad-cap-beige-beach-fishing.jpg'), items: [['dad-cap-beige', 'Beige']] }
  ];
  for (let i = LOOKS.length - 1; i >= 0; i--) { const l = LOOKS[i]; l.items = l.items.map(([id, c]) => [TRANS[id] || id, c]).filter(([id]) => PRODUCTS.some((p) => p.id === id)); if (!l.items.length) LOOKS.splice(i, 1); }

  // Looks for a product, matching colour first
  const looksFor = (id, colour) => {
    const has = LOOKS.filter((l) => l.items.some(([pid]) => pid === id));
    return has.filter((l) => l.items.some(([pid, c]) => pid === id && c === colour)).concat(has.filter((l) => !l.items.some(([pid, c]) => pid === id && c === colour)));
  };
  const wearing = (l) => l.items.map(([pid, c]) => { const p = PRODUCTS.find((x) => x.id === pid); return p ? `<a href="${purl(pid)}">${esc(p.name)}</a>` : ''; }).filter(Boolean).join(' · ');
  // Product-only campaign shots (nobody wearing them)
  const STILL = /(mangrove-jack-tee-4wd-door|dad-cap-beige-driftwood|dad-cap-navy-dashboard|murray-cod-tee-line|sand-whiting-tee-line|fish-tees-line|gold-outline-sun-shirt-tree|outline-regfit-white-tree|kids-rashies-clothesline|tournament-cotton-white-beach-chair|striped-trucker-cap-navy-ruby-log)(-r\d+)?\./;
  const lookTile = (l, opts = {}) => `
    <figure class="look">
      <a class="pimg" href="${purl(l.items[0][0])}"><img src="${l.img}" alt="Model wearing ${esc(l.items.map(([pid]) => (PRODUCTS.find((x) => x.id === pid) || {}).name).join(' and '))}" loading="lazy">${(() => { const p = PRODUCTS.find((x) => x.id === l.items[0][0]); const c = p && (p.colours.find((x) => x.name === l.items[0][1]) || p.colours[0]); return c && opts.flat !== false ? `<img class="alt alt-flat" src="${c.front}" alt="" loading="lazy">` : ''; })()}</a>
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
      <a href="${purl(p.id)}" class="ptile-link">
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
  const count = (c) => PRODUCTS.filter((p) => MJ_IN(p, c)).length;
  const indexList = (closeAttr) => ['tees', 'shorts', 'fishing', 'headwear'].map((c) =>
    `<a href="/collections/all#${c}"${closeAttr}>${CAT_LONG[c]}<small>${count(c) || 'Soon'}</small></a>`).join('');
  window.MJ = { IN: MJ_IN, TRANS, purl, pdpId, VARIANTS, PRODUCTS, CATS, CAT_LONG, esc, tile, indexList, money, priceText, LOOKS, looksFor, lookTile, siblings, SWATCH };

  let header = `
  <header class="site" id="hdr">
    <div class="hdr">
      <div class="hdr-l">
        <button class="navlink" type="button" id="shopBtn" aria-expanded="false" aria-controls="mega">Shop <span aria-hidden="true">↓</span></button>
        <a class="navlink hide-sm" href="/pages/our-story">Our story</a>
      </div>
      <a href="/" class="logo" aria-label="Mango Jack home"><img class="lw" src="${MJ_A}logo-white.png" alt=""><img class="lc" src="${MJ_A}logo-colour.png" alt=""></a>
      <div class="hdr-r">
        <button class="navlink hide-sm" type="button" id="searchBtn" aria-expanded="false" aria-controls="search">Search</button>
        <button class="navlink" type="button" data-open="drawer">Bag (<span id="bagCount">0</span>)</button>
      </div>
    </div>
    <div class="mega" id="mega">
      <div class="mega-inner">
        <div>
          <span class="label">Summer 26 · The launch collection</span>
          <nav class="index" aria-label="Shop categories">${indexList('')}<a href="/collections/all">Shop all<small>${PRODUCTS.length}</small></a></nav>
          <p class="only-sm" style="gap:22px;margin-top:18px"><a class="navlink" href="/pages/our-story">Our story</a><a class="navlink" href="/pages/contact">Contact</a><button class="navlink" type="button" id="searchBtn2">Search</button></p>
        </div>
        <a href="/collections/all" class="media"><img class="bg" src="${MJ_A}shop-all-banner.jpg" alt="" loading="lazy"></a>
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

  let footer = `
  <footer>
    <div class="f1">
      <a href="#top" aria-label="Back to top"><img src="${MJ_A}logo-colour.png" alt="Mango Jack" loading="lazy"></a>
      <nav aria-label="Footer"><a href="/collections/all">Shop</a><a href="/pages/our-story">Our story</a><a href="/pages/contact">Contact</a><a href="#top">Back to top ↑</a></nav>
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
  if (!window.MJ_STORY) { header = header.replace(/<a[^>]*href="\/pages\/our-story"[^>]*>Our story<\/a>/g, ''); footer = footer.replace(/<a[^>]*href="\/pages\/our-story"[^>]*>Our story<\/a>/g, ''); }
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
    sr.innerHTML = v ? (hits.length ? hits.map((p) => `<a href="${purl(p.id)}"><span>${esc(p.name)}</span><span class="small">${esc(CATS[p.cat])} · ${esc(p.colours.map((x) => x.name).join(', '))}</span></a>`).join('') : '<p class="small" style="padding:12px 0">No matches yet. Try tee, short or cap.</p>') : '';
  });
  document.getElementById('searchForm').addEventListener('submit', (e) => { e.preventDefault(); const first = sr.querySelector('a'); if (first) location.href = first.getAttribute('href'); });

  // Bag: the real Shopify cart
  let cart = { items: [], item_count: 0, total_price: 0 };
  const lineImg = (it) => { const m = VARIANTS[it.variant_id]; if (m) { const p = PRODUCTS.find((x) => x.id === m.id); const c = p && p.colours.find((x) => x.name === m.colour); if (c) return c.front; } return it.image || ''; };
  const renderBag = () => {
    const n = cart.item_count;
    document.getElementById('bagCount').textContent = n;
    document.getElementById('bagCount2').textContent = n;
    document.getElementById('subtotal').textContent = money(cart.total_price / 100) + ' AUD';
    document.getElementById('bagItems').innerHTML = cart.items.length ? cart.items.map((it, ix) => {
      const m = VARIANTS[it.variant_id]; const p = m && PRODUCTS.find((x) => x.id === m.id);
      const opts = m ? `${esc(m.colour)} · ${esc(m.size)}` : esc((it.options_with_values || []).map((o) => o.value).join(' · '));
      return `<div class="line-item"><a href="${it.url}" class="pimg"><img src="${lineImg(it)}" alt=""></a><div><div>${esc(p ? p.name : it.product_title)}</div><div class="small" style="margin-top:4px">${opts}</div><div style="margin-top:4px">${money(it.final_price / 100)}</div><div class="qty"><button type="button" data-q="${ix + 1}" data-n="${it.quantity - 1}" aria-label="Remove one">−</button><span>${it.quantity}</span><button type="button" data-q="${ix + 1}" data-n="${it.quantity + 1}" aria-label="Add one">+</button></div></div></div>`;
    }).join('') : '<p style="color:var(--ink-2)">Your bag is empty.</p>';
    const inIds = new Set(cart.items.map((it) => (VARIANTS[it.variant_id] || {}).id));
    const inBag = new Set([...inIds].map((id) => (PRODUCTS.find((p) => p.id === id) || {}).cat));
    const order = ['tees', 'shorts', 'headwear', 'fishing'].filter((c) => !inBag.has(c)).concat(['tees', 'shorts', 'headwear', 'fishing']);
    const sugg = [];
    for (const c of order) { const p = PRODUCTS.find((x) => x.cat === c && !inIds.has(x.id) && !sugg.includes(x)); if (p) sugg.push(p); if (sugg.length === 3) break; }
    document.getElementById('bagCl').innerHTML = sugg.map((p) => `<a href="${purl(p.id)}" class="pimg" aria-label="${esc(p.name)}"><img src="${p.colours[0].front}" alt=""></a>`).join('');
  };
  const refresh = () => fetch('/cart.js', { headers: { Accept: 'application/json' } }).then((r) => r.json()).then((c) => { cart = c; renderBag(); }).catch(() => {});
  document.getElementById('bagItems').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    fetch('/cart/change.js', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ line: +b.dataset.q, quantity: +b.dataset.n }) }).then((r) => r.json()).then((c) => { cart = c; renderBag(); });
  });
  document.querySelector('.drawer-ft .btn').addEventListener('click', () => { if (cart.item_count) location.href = '/checkout'; });
  window.MJ.addToBag = (id, colour, size) => {
    const p = PRODUCTS.find((x) => x.id === id); const vid = p && p.vid[colour] && p.vid[colour][size];
    if (!vid) return;
    fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ items: [{ id: vid, quantity: 1 }] }) })
      .then((r) => r.json()).then((res) => { if (res.status) alertLine(res.description || 'Could not add to bag'); return refresh(); }).then(openDrawer);
  };
  const alertLine = (msg) => { const el = document.getElementById('bagItems'); el.insertAdjacentHTML('beforebegin', `<p class="small" style="color:#b42318">${esc(msg)}</p>`); };
  renderBag(); refresh();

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
