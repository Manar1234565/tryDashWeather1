const COUNTRY_CITIES = {

  "Ireland": {
    cities: [
      { name: "Dublin",    photo: "https://images.unsplash.com/photo-1590309235448-b998fde3f49c?w=600&q=80", desc: "Ireland's vibrant capital on the River Liffey — home to Trinity College, Temple Bar, and iconic Georgian architecture.", population: "1.4M", tags: ["Capital","Culture","History"], lat: 53.349, lon: -6.260 },
      { name: "Cork",      photo: "https://images.unsplash.com/photo-1597591949649-3fe193ad4fef?w=600&q=80", desc: "Ireland's rebel city — a foodie paradise on the Lee River with the bustling English Market.", population: "215K", tags: ["Food","Culture","Port"], lat: 51.898, lon: -8.470 },
      { name: "Galway",    photo: "https://images.unsplash.com/photo-1563347560-b4406e0e4e71?w=600&q=80", desc: "The bohemian capital of the West — a UNESCO City of Film packed with street performers and wild Atlantic scenery.", population: "82K",  tags: ["Arts","Festival","West Coast"], lat: 53.274, lon: -9.049 },
      { name: "Killarney", photo: "https://images.unsplash.com/photo-1564415315949-7a0c4c073d3a?w=600&q=80", desc: "Gateway to the Ring of Kerry — nestled between stunning lakes and the MacGillycuddy's Reeks mountains.", population: "14K",  tags: ["Nature","Lakes","Mountains"], lat: 52.058, lon: -9.504 },
      { name: "Limerick",  photo: "https://images.unsplash.com/photo-1628348070889-cb656235b4eb?w=600&q=80", desc: "City of culture on the River Shannon — King John's Castle and a thriving arts scene.", population: "94K",  tags: ["History","Shannon","Culture"], lat: 52.668, lon: -8.630 },
    ],
    webcams: [
      { title: "Dublin City Centre", img: "https://images.unsplash.com/photo-1590309235448-b998fde3f49c?w=640&q=80", location: "O'Connell Street, Dublin", link: "https://www.windy.com/webcams/ireland" },
      { title: "Cliffs of Moher",    img: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=640&q=80", location: "County Clare",            link: "https://www.cliffsofmoher.ie/visit/webcam/" },
      { title: "Galway Bay",         img: "https://images.unsplash.com/photo-1563347560-b4406e0e4e71?w=640&q=80", location: "Galway City",             link: "https://www.windy.com/webcams/ireland" },
      { title: "Ring of Kerry",      img: "https://images.unsplash.com/photo-1564415315949-7a0c4c073d3a?w=640&q=80", location: "County Kerry",            link: "https://www.discoverireland.ie" },
    ]
  },

  "United Kingdom": {
    cities: [
      { name: "London",     photo: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=80", desc: "Global capital of culture, finance, and history — spanning the Thames with landmarks from Tower Bridge to Big Ben.", population: "9.6M", tags: ["Capital","Culture","Finance"], lat: 51.507, lon: -0.127 },
      { name: "Edinburgh",  photo: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=600&q=80", desc: "Scotland's dramatic capital — medieval Old Town, a volcanic castle, and world-famous Fringe festival.", population: "530K", tags: ["Castle","Festival","History"], lat: 55.952, lon: -3.196 },
      { name: "Manchester", photo: "https://images.unsplash.com/photo-1564502808028-7d0b6dac9c4b?w=600&q=80", desc: "The beating heart of Northern England — birthplace of the Industrial Revolution and two legendary football clubs.", population: "557K", tags: ["Football","Music","Industry"], lat: 53.480, lon: -2.242 },
      { name: "Bath",       photo: "https://images.unsplash.com/photo-1608116772651-ff5e96e86e8e?w=600&q=80", desc: "Roman elegance meets Georgian grandeur — UNESCO World Heritage city famous for thermal spas.", population: "94K", tags: ["Roman","Heritage","Spa"], lat: 51.381, lon: -2.360 },
    ],
    webcams: [
      { title: "Big Ben & Westminster", img: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=640&q=80", location: "Westminster, London",  link: "https://www.windy.com/webcams/united-kingdom" },
      { title: "Edinburgh Castle",      img: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=640&q=80", location: "Edinburgh, Scotland", link: "https://www.windy.com/webcams/united-kingdom" },
      { title: "Tower Bridge",          img: "https://images.unsplash.com/photo-1501952476817-d7ae22e8ee4e?w=640&q=80", location: "Southwark, London",   link: "https://www.windy.com/webcams/united-kingdom" },
    ]
  },

  "France": {
    cities: [
      { name: "Paris",    photo: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80", desc: "La Ville Lumière — the city of love, art, and gastronomy. From the Eiffel Tower to the Louvre.", population: "11M",  tags: ["Capital","Art","Romance"],       lat: 48.856, lon:  2.352 },
      { name: "Nice",     photo: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80", desc: "The jewel of the French Riviera — azure blue seas and belle époque architecture.",              population: "340K", tags: ["Riviera","Beach","Mediterranean"], lat: 43.710, lon:  7.262 },
      { name: "Lyon",     photo: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&q=80", desc: "France's gastronomic capital — renowned for bouchon restaurants and silk history.",               population: "518K", tags: ["Food","Silk","History"],           lat: 45.764, lon:  4.835 },
      { name: "Bordeaux", photo: "https://images.unsplash.com/photo-1589632049227-0f72b5e00ab5?w=600&q=80", desc: "The world's wine capital — elegant 18th-century architecture along the Garonne river.",          population: "257K", tags: ["Wine","Heritage","Architecture"],  lat: 44.837, lon: -0.579 },
    ],
    webcams: [
      { title: "Eiffel Tower",          img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=640&q=80", location: "Champ de Mars, Paris", link: "https://www.windy.com/webcams/france" },
      { title: "Promenade des Anglais", img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=640&q=80", location: "Nice, Côte d'Azur",    link: "https://www.windy.com/webcams/france" },
    ]
  },

  "Germany": {
    cities: [
      { name: "Berlin",  photo: "https://images.unsplash.com/photo-1587330979470-3595ac045ab0?w=600&q=80", desc: "Germany's raw, creative capital — world-class museums, street art, and legendary nightlife.", population: "3.7M", tags: ["Capital","Art","History"], lat: 52.520, lon: 13.405 },
      { name: "Munich",  photo: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&q=80", desc: "Bavaria at its best — baroque palaces, English Garden, Marienplatz, and Oktoberfest.",       population: "1.5M", tags: ["Beer","Bavaria","Culture"],  lat: 48.137, lon: 11.576 },
      { name: "Hamburg", photo: "https://images.unsplash.com/photo-1570284613060-766c33850e00?w=600&q=80", desc: "Germany's gateway to the world — a vibrant port city with Speicherstadt warehouse district.",  population: "1.9M", tags: ["Port","Music","Maritime"],   lat: 53.550, lon:  9.993 },
    ],
    webcams: [
      { title: "Brandenburg Gate", img: "https://images.unsplash.com/photo-1587330979470-3595ac045ab0?w=640&q=80", location: "Mitte, Berlin",      link: "https://www.windy.com/webcams/germany" },
      { title: "Marienplatz",      img: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=640&q=80", location: "Munich City Centre", link: "https://www.windy.com/webcams/germany" },
    ]
  },

  "Italy": {
    cities: [
      { name: "Rome",     photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80", desc: "The Eternal City — 3000 years of art. From the Colosseum to the Trevi Fountain.",              population: "2.9M", tags: ["Capital","Ancient","Art"],     lat: 41.902, lon: 12.496 },
      { name: "Venice",   photo: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600&q=80", desc: "A floating masterpiece — 118 islands connected by 400 bridges and timeless canals.",        population: "255K", tags: ["Canals","Gondola","Unique"],   lat: 45.440, lon: 12.315 },
      { name: "Florence", photo: "https://images.unsplash.com/photo-1543429776-2782fc8e3c5e?w=600&q=80", desc: "The cradle of the Renaissance — Uffizi Gallery and Brunelleschi's iconic dome.",              population: "372K", tags: ["Renaissance","Art","Tuscany"], lat: 43.769, lon: 11.255 },
      { name: "Amalfi",   photo: "https://images.unsplash.com/photo-1633321088355-4a8c13b38cce?w=600&q=80", desc: "Cliffside villages tumbling into the turquoise Tyrrhenian Sea — Italy's most dramatic coast.", population: "5K",   tags: ["Coastal","Cliffs","UNESCO"],   lat: 40.634, lon: 14.602 },
    ],
    webcams: [
      { title: "Colosseum",   img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=640&q=80", location: "Rome City Centre", link: "https://www.windy.com/webcams/italy" },
      { title: "Grand Canal", img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=640&q=80", location: "Venice",           link: "https://www.windy.com/webcams/italy" },
    ]
  },

  "Spain": {
    cities: [
      { name: "Barcelona", photo: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80", desc: "Gaudí's magical city on the Mediterranean — Sagrada Família and the most vibrant nightlife in Europe.", population: "1.6M", tags: ["Gaudí","Beach","Architecture"], lat: 41.385, lon:  2.173 },
      { name: "Madrid",    photo: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&q=80", desc: "Spain's passionate capital — Prado Museum, Retiro Park, and world-class tapas.",                     population: "3.3M", tags: ["Capital","Art","Football"],     lat: 40.416, lon: -3.703 },
      { name: "Seville",   photo: "https://images.unsplash.com/photo-1559662780-c3bab6f7e00b?w=600&q=80", desc: "The flamenco soul of Andalusia — gothic cathedral and Moorish Alcázar palace.",                     population: "690K", tags: ["Flamenco","Moorish","Culture"],  lat: 37.389, lon: -5.984 },
    ],
    webcams: [
      { title: "Sagrada Família", img: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=640&q=80", location: "Barcelona",         link: "https://www.windy.com/webcams/spain" },
      { title: "Puerta del Sol",  img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=640&q=80", location: "Madrid City Centre", link: "https://www.windy.com/webcams/spain" },
    ]
  },

  "Portugal": {
    cities: [
      { name: "Lisbon",    photo: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=600&q=80", desc: "City of seven hills — pastel trams, Moorish castles, and melancholic fado music.",              population: "545K", tags: ["Capital","Trams","Fado"],  lat: 38.717, lon: -9.139 },
      { name: "Porto",     photo: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80", desc: "Birthplace of port wine — azulejo-tiled churches and a medieval riverside.",                    population: "240K", tags: ["Wine","Azulejos","River"], lat: 41.157, lon: -8.629 },
      { name: "Algarve",   photo: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80", desc: "Portugal's golden coastline — dramatic sea stacks, golden cliffs, and pristine beaches.",     population: "451K", tags: ["Cliffs","Beach","Surf"],   lat: 37.017, lon: -7.930 },
    ],
    webcams: [
      { title: "Lisbon Waterfront", img: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=640&q=80", location: "Ribeira, Lisbon", link: "https://www.windy.com/webcams/portugal" },
      { title: "Porto Ribeira",     img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=640&q=80", location: "Porto",           link: "https://www.windy.com/webcams/portugal" },
    ]
  },

  "Netherlands": {
    cities: [
      { name: "Amsterdam", photo: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=600&q=80", desc: "City of canals — the Anne Frank House, Van Gogh Museum, and endless cycling routes.", population: "921K", tags: ["Canals","Bikes","Museums"],     lat: 52.370, lon: 4.895 },
      { name: "Rotterdam", photo: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=600&q=80", desc: "Europe's largest port — bold modern architecture and the iconic Erasmus Bridge.",      population: "651K", tags: ["Port","Architecture","Modern"], lat: 51.924, lon: 4.477 },
      { name: "The Hague", photo: "https://images.unsplash.com/photo-1559181567-c3190ca9d5db?w=600&q=80", desc: "Seat of Dutch government — the International Court of Justice and royal palaces.",        population: "548K", tags: ["Government","Royal","Justice"], lat: 52.076, lon: 4.300 },
    ],
    webcams: [
      { title: "Amsterdam Canals", img: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=640&q=80", location: "Prinsengracht, Amsterdam", link: "https://www.windy.com/webcams/netherlands" },
      { title: "Erasmus Bridge",   img: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=640&q=80", location: "Rotterdam",               link: "https://www.windy.com/webcams/netherlands" },
    ]
  },

  "Greece": {
    cities: [
      { name: "Athens",       photo: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=600&q=80", desc: "Birthplace of democracy — the Acropolis, Parthenon, and ancient agora above a vibrant modern city.", population: "3.1M", tags: ["Acropolis","Ancient","Democracy"], lat: 37.983, lon: 23.727 },
      { name: "Santorini",    photo: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80", desc: "The most iconic Greek island — whitewashed villages, blue-domed churches, and volcanic sunsets.",    population: "15K",  tags: ["Sunset","Volcanic","Romantic"],   lat: 36.393, lon: 25.461 },
      { name: "Thessaloniki", photo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc: "Greece's second city — Byzantine walls, bustling markets, and a legendary food scene.",              population: "325K", tags: ["Byzantine","Food","Culture"],     lat: 40.640, lon: 22.944 },
    ],
    webcams: [
      { title: "The Acropolis", img: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=640&q=80", location: "Athens",    link: "https://www.windy.com/webcams/greece" },
      { title: "Oia Santorini", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=640&q=80", location: "Santorini", link: "https://www.windy.com/webcams/greece" },
    ]
  },

  "Switzerland": {
    cities: [
      { name: "Zurich",   photo: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80", desc: "Switzerland's financial hub — the pristine Limmat river, lakeside promenades, and world-class museums.", population: "434K", tags: ["Finance","Lake","Museums"],     lat: 47.376, lon: 8.541 },
      { name: "Geneva",   photo: "https://images.unsplash.com/photo-1565007046560-f5e7b2de3c47?w=600&q=80", desc: "City of diplomacy — home to the UN, Red Cross, and the iconic Jet d'Eau on Lake Geneva.",              population: "203K", tags: ["UN","Diplomacy","Lake"],        lat: 46.204, lon: 6.143 },
      { name: "Lucerne",  photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", desc: "Fairytale Swiss city — the Chapel Bridge, Lion Monument, and Alpine panoramas.",                       population: "82K",  tags: ["Chapel Bridge","Alps","Medieval"], lat: 47.050, lon: 8.309 },
    ],
    webcams: [
      { title: "Chapel Bridge Lucerne", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=640&q=80", location: "Lucerne", link: "https://www.windy.com/webcams/switzerland" },
      { title: "Lake Geneva",           img: "https://images.unsplash.com/photo-1565007046560-f5e7b2de3c47?w=640&q=80", location: "Geneva",  link: "https://www.windy.com/webcams/switzerland" },
    ]
  },

  "Austria": {
    cities: [
      { name: "Vienna",    photo: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=600&q=80", desc: "Imperial splendour — the Hofburg Palace, Spanish Riding School, and birthplace of Mozart.", population: "1.9M", tags: ["Imperial","Music","Museums"],  lat: 48.208, lon: 16.373 },
      { name: "Salzburg",  photo: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80", desc: "Mozart's birthplace — baroque old town, hilltop fortress, and Sound of Music landscapes.",    population: "156K", tags: ["Mozart","Baroque","Fortress"], lat: 47.809, lon: 13.055 },
      { name: "Innsbruck", photo: "https://images.unsplash.com/photo-1603200096898-87bfdb22e7ac?w=600&q=80", desc: "Alps at your doorstep — twice an Olympic host city with a stunning mountain backdrop.",       population: "132K", tags: ["Alps","Olympics","Skiing"],    lat: 47.269, lon: 11.404 },
    ],
    webcams: [
      { title: "Vienna Ringstrasse", img: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=640&q=80", location: "Vienna",   link: "https://www.windy.com/webcams/austria" },
      { title: "Salzburg Fortress",  img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=640&q=80", location: "Salzburg", link: "https://www.windy.com/webcams/austria" },
    ]
  },

  "Sweden": {
    cities: [
      { name: "Stockholm",  photo: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=600&q=80", desc: "Venice of the North — 14 islands, colourful Gamla Stan, and the ABBA Museum.", population: "975K", tags: ["Islands","Design","ABBA"],   lat: 59.333, lon: 18.065 },
      { name: "Gothenburg", photo: "https://images.unsplash.com/photo-1600699595704-0cef3ed63b13?w=600&q=80", desc: "Sweden's second city — canals, fresh seafood, and the famous Liseberg park.",  population: "590K", tags: ["Seafood","Canals","Design"], lat: 57.708, lon: 11.974 },
    ],
    webcams: [
      { title: "Gamla Stan Stockholm", img: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=640&q=80", location: "Stockholm", link: "https://www.windy.com/webcams/sweden" },
    ]
  },

  "Norway": {
    cities: [
      { name: "Oslo",   photo: "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?w=600&q=80", desc: "Norway's vibrant capital — the opera house, Viking Ship Museum, and Vigeland sculpture park.", population: "698K", tags: ["Capital","Fjords","Vikings"], lat: 59.913, lon: 10.752 },
      { name: "Bergen", photo: "https://images.unsplash.com/photo-1591285870890-b2e5e8d68a2c?w=600&q=80", desc: "Gateway to the fjords — the colourful Bryggen Wharf, a UNESCO World Heritage site.",            population: "285K", tags: ["Fjords","Wharf","UNESCO"],    lat: 60.391, lon:  5.322 },
    ],
    webcams: [
      { title: "Bergen Bryggen Wharf", img: "https://images.unsplash.com/photo-1591285870890-b2e5e8d68a2c?w=640&q=80", location: "Bergen", link: "https://www.windy.com/webcams/norway" },
    ]
  },

  "Denmark": {
    cities: [
      { name: "Copenhagen", photo: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=600&q=80", desc: "The world's happiest city — Nyhavn harbour, Tivoli Gardens, and world-leading food scene.", population: "794K", tags: ["Nyhavn","Design","Hygge"],  lat: 55.676, lon: 12.568 },
      { name: "Aarhus",     photo: "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?w=600&q=80", desc: "Denmark's second city — the ARoS art museum and vibrant student atmosphere.",                  population: "285K", tags: ["Art","Students","Culture"], lat: 56.162, lon: 10.203 },
    ],
    webcams: [
      { title: "Nyhavn Copenhagen", img: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=640&q=80", location: "Nyhavn, Copenhagen", link: "https://www.windy.com/webcams/denmark" },
    ]
  },

  "Finland": {
    cities: [
      { name: "Helsinki",  photo: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=600&q=80", desc: "Design capital of the world — Helsinki Cathedral, sauna culture, and the Northern Lights.",          population: "655K", tags: ["Design","Sauna","Aurora"], lat: 60.192, lon: 24.945 },
      { name: "Rovaniemi", photo: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80", desc: "Official hometown of Santa Claus — on the Arctic Circle with stunning Northern Lights displays.", population: "63K",  tags: ["Arctic","Aurora","Santa"], lat: 66.503, lon: 25.729 },
    ],
    webcams: [
      { title: "Helsinki Cathedral", img: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=640&q=80", location: "Senate Square, Helsinki", link: "https://www.windy.com/webcams/finland" },
    ]
  },

  "Poland": {
    cities: [
      { name: "Warsaw", photo: "https://images.unsplash.com/photo-1562883676-8c7feb83f09b?w=600&q=80", desc: "Poland's resilient capital — a completely rebuilt Old Town, vibrant culture, and remarkable history.", population: "1.8M", tags: ["Capital","History","Rebuilt"], lat: 52.229, lon: 21.012 },
      { name: "Krakow",  photo: "https://images.unsplash.com/photo-1578001624957-d7d5c23e2a3b?w=600&q=80", desc: "Poland's royal city — Wawel Castle, Cloth Hall, and the haunting Auschwitz memorial nearby.",           population: "780K", tags: ["Royal","Castle","History"],  lat: 50.061, lon: 19.937 },
    ],
    webcams: [
      { title: "Warsaw Old Town", img: "https://images.unsplash.com/photo-1562883676-8c7feb83f09b?w=640&q=80", location: "Stare Miasto, Warsaw",  link: "https://www.windy.com/webcams/poland" },
      { title: "Krakow Market",   img: "https://images.unsplash.com/photo-1578001624957-d7d5c23e2a3b?w=640&q=80", location: "Rynek Główny, Krakow", link: "https://www.windy.com/webcams/poland" },
    ]
  },

  "United States": {
    cities: [
      { name: "New York",      photo: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=600&q=80", desc: "The city that never sleeps — Manhattan skyline, Central Park, Times Square.", population: "8.3M", tags: ["Skyline","Culture","Finance"],  lat: 40.712, lon:  -74.005 },
      { name: "Los Angeles",   photo: "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=600&q=80", desc: "City of Angels — Hollywood Hills, Venice Beach, and the entertainment capital.", population: "3.9M", tags: ["Hollywood","Beach","Film"],      lat: 34.052, lon: -118.243 },
      { name: "Chicago",       photo: "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=600&q=80", desc: "The Windy City — breathtaking architecture, deep-dish pizza, Lake Michigan.",   population: "2.7M", tags: ["Architecture","Jazz","Food"],    lat: 41.878, lon:  -87.629 },
      { name: "San Francisco", photo: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=80", desc: "Fog-wrapped hills, Golden Gate Bridge, and Silicon Valley dreams.",              population: "873K", tags: ["Golden Gate","Tech","Hills"],    lat: 37.774, lon: -122.419 },
    ],
    webcams: [
      { title: "Times Square",       img: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=640&q=80", location: "Manhattan, New York", link: "https://www.windy.com/webcams/usa" },
      { title: "Golden Gate Bridge", img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=640&q=80", location: "San Francisco, CA",   link: "https://www.windy.com/webcams/usa" },
    ]
  },

  "Canada": {
    cities: [
      { name: "Toronto",   photo: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=600&q=80", desc: "Canada's multicultural megacity — the CN Tower, Niagara Falls nearby, and diverse neighbourhoods.", population: "2.9M", tags: ["CN Tower","Multicultural","Finance"], lat: 43.651, lon: -79.347 },
      { name: "Vancouver", photo: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=600&q=80", desc: "Mountains meet ocean — Stanley Park, ski hills an hour away, and stunning Pacific views.",             population: "675K", tags: ["Mountains","Ocean","Film"],           lat: 49.282, lon: -123.120 },
      { name: "Montreal",  photo: "https://images.unsplash.com/photo-1586196612878-4ab709b6b1fa?w=600&q=80", desc: "North America's French heart — festivals, underground city, and world-class food.",                   population: "1.8M", tags: ["French","Festivals","Food"],          lat: 45.501, lon: -73.567 },
    ],
    webcams: [
      { title: "CN Tower Toronto",  img: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=640&q=80", location: "Toronto",   link: "https://www.windy.com/webcams/canada" },
      { title: "Vancouver Harbour", img: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=640&q=80", location: "Vancouver", link: "https://www.windy.com/webcams/canada" },
    ]
  },

  "Mexico": {
    cities: [
      { name: "Mexico City", photo: "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?w=600&q=80", desc: "One of the world's largest cities — Aztec ruins, world-class museums, and incredible street food.", population: "21M",  tags: ["Aztec","Museums","Street Food"], lat: 19.432, lon: -99.133 },
      { name: "Cancún",      photo: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=600&q=80", desc: "Caribbean paradise — turquoise waters, ancient Mayan ruins, and luxury resorts.",                     population: "888K", tags: ["Beach","Mayan","Resorts"],       lat: 21.161, lon: -86.851 },
    ],
    webcams: [
      { title: "Mexico City Zocalo", img: "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?w=640&q=80", location: "Centro Histórico, CDMX", link: "https://www.windy.com/webcams/mexico" },
    ]
  },

  "Brazil": {
    cities: [
      { name: "Rio de Janeiro", photo: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&q=80", desc: "Cidade Maravilhosa — Christ the Redeemer, Copacabana beach, and carnival spirit.", population: "6.7M", tags: ["Beach","Carnival","Christ"], lat: -22.906, lon: -43.172 },
      { name: "São Paulo",      photo: "https://images.unsplash.com/photo-1578002171197-8b49a0f0e5d5?w=600&q=80", desc: "South America's megacity — business, cuisine, arts, and nightlife.",              population: "12M",  tags: ["Megacity","Business","Arts"], lat: -23.549, lon: -46.633 },
      { name: "Florianópolis",  photo: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=600&q=80", desc: "The Magic Island — 42 beaches, lagoons, sand dunes, and surf culture.",          population: "500K", tags: ["Island","Surf","Beaches"],    lat: -27.597, lon: -48.549 },
    ],
    webcams: [
      { title: "Copacabana Beach", img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=640&q=80", location: "Rio de Janeiro", link: "https://www.windy.com/webcams/brazil" },
    ]
  },

  "Argentina": {
    cities: [
      { name: "Buenos Aires", photo: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=600&q=80", desc: "Paris of South America — tango, steakhouses, and beautiful Belle Époque architecture.", population: "3.1M", tags: ["Tango","Steak","Culture"], lat: -34.603, lon: -58.381 },
      { name: "Mendoza",      photo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc: "Argentina's wine country — Malbec vineyards at the foot of the Andes.",                    population: "115K", tags: ["Wine","Andes","Malbec"],  lat: -32.889, lon: -68.845 },
    ],
    webcams: [
      { title: "Buenos Aires Obelisk", img: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=640&q=80", location: "Buenos Aires", link: "https://www.windy.com/webcams/argentina" },
    ]
  },

  "Japan": {
    cities: [
      { name: "Tokyo",     photo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80", desc: "The neon metropolis — ancient temples stand next to towering skyscrapers in every neighbourhood.", population: "13.9M", tags: ["Capital","Neon","Tech"],      lat: 35.689, lon: 139.692 },
      { name: "Kyoto",     photo: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80", desc: "Japan's spiritual heart — 1600 Buddhist temples, golden pavilions, geisha districts.",            population: "1.5M",  tags: ["Temples","Geisha","Zen"],     lat: 35.011, lon: 135.768 },
      { name: "Osaka",     photo: "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=600&q=80", desc: "Japan's kitchen — Dotonbori neon river and world-famous street food.",                            population: "2.7M",  tags: ["Food","Nightlife","Castle"],  lat: 34.693, lon: 135.502 },
      { name: "Hiroshima", photo: "https://images.unsplash.com/photo-1601976584729-49c42e97b0d3?w=600&q=80", desc: "A city reborn — the Peace Memorial Park stands as a powerful reminder of resilience.",             population: "1.2M",  tags: ["Peace","History","Memorial"], lat: 34.385, lon: 132.455 },
    ],
    webcams: [
      { title: "Shibuya Crossing",  img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=640&q=80", location: "Shibuya, Tokyo", link: "https://www.windy.com/webcams/japan" },
      { title: "Kinkaku-ji Temple", img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=640&q=80", location: "Kyoto",          link: "https://www.windy.com/webcams/japan" },
    ]
  },

  "China": {
    cities: [
      { name: "Beijing",   photo: "https://images.unsplash.com/photo-1508804052814-cd3ba865a116?w=600&q=80", desc: "5000 years of civilisation — Forbidden City, Great Wall, Temple of Heaven.",                  population: "21M",  tags: ["Capital","Ancient","Great Wall"], lat: 39.904, lon: 116.407 },
      { name: "Shanghai",  photo: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=600&q=80", desc: "China's dazzling skyline — the Bund's colonial waterfront facing Pudong's towers.",             population: "26M",  tags: ["Skyline","Finance","Bund"],       lat: 31.230, lon: 121.473 },
      { name: "Hong Kong", photo: "https://images.unsplash.com/photo-1536599018102-9f803c440fe1?w=600&q=80", desc: "Where East meets West — Victoria Harbour and one of the world's most dramatic skylines.", population: "7.5M", tags: ["Harbour","Finance","Dim Sum"],    lat: 22.319, lon: 114.169 },
    ],
    webcams: [
      { title: "The Bund",      img: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=640&q=80", location: "Shanghai",  link: "https://www.windy.com/webcams/china" },
      { title: "Victoria Peak", img: "https://images.unsplash.com/photo-1536599018102-9f803c440fe1?w=640&q=80", location: "Hong Kong", link: "https://www.windy.com/webcams/china" },
    ]
  },

  "India": {
    cities: [
      { name: "New Delhi", photo: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80", desc: "India's sprawling capital — Red Fort, Qutb Minar, Humayun's Tomb.", population: "32M",  tags: ["Capital","History","Mughal"],    lat: 28.613, lon:  77.209 },
      { name: "Mumbai",    photo: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80", desc: "The City of Dreams — Bollywood, Marine Drive, Gateway of India.",    population: "20M",  tags: ["Bollywood","Finance","Colonial"], lat: 19.076, lon:  72.877 },
      { name: "Jaipur",    photo: "https://images.unsplash.com/photo-1477587458883-47145ed6979e?w=600&q=80", desc: "The Pink City — Amber Fort, Hawa Mahal, most photogenic in Asia.",    population: "3.1M", tags: ["Pink City","Forts","Rajasthan"],  lat: 26.912, lon:  75.787 },
    ],
    webcams: [
      { title: "India Gate",   img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=640&q=80", location: "New Delhi", link: "https://www.windy.com/webcams/india" },
      { title: "Marine Drive", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=640&q=80", location: "Mumbai",    link: "https://www.windy.com/webcams/india" },
    ]
  },

  "Australia": {
    cities: [
      { name: "Sydney",    photo: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80", desc: "Opera House, Harbour Bridge, Bondi Beach — year-round outdoor lifestyle.",    population: "5.3M", tags: ["Harbour","Beach","Opera"],    lat: -33.868, lon: 151.209 },
      { name: "Melbourne", photo: "https://images.unsplash.com/photo-1545044848-b950e1b5e8c5?w=600&q=80", desc: "Australia's cultural capital — world-class coffee, street art, and AFL football.", population: "5.1M", tags: ["Coffee","Culture","Sport"],  lat: -37.813, lon: 144.963 },
      { name: "Brisbane",  photo: "https://images.unsplash.com/photo-1566734904496-9309bb1798ae?w=600&q=80", desc: "Sunny Queensland's riverside capital — gateway to the Great Barrier Reef.",      population: "2.5M", tags: ["Sunshine","River","Gateway"], lat: -27.468, lon: 153.028 },
    ],
    webcams: [
      { title: "Sydney Harbour", img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=640&q=80", location: "Sydney Harbour, NSW", link: "https://www.windy.com/webcams/australia" },
      { title: "Bondi Beach",    img: "https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=640&q=80", location: "Bondi, Sydney",        link: "https://www.windy.com/webcams/australia" },
    ]
  },

  "UAE": {
    cities: [
      { name: "Dubai",     photo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80", desc: "City of superlatives — the Burj Khalifa, Palm Jumeirah, and endless luxury.", population: "3.3M", tags: ["Burj Khalifa","Luxury","Desert"], lat: 25.204, lon: 55.270 },
      { name: "Abu Dhabi", photo: "https://images.unsplash.com/photo-1583483791530-c2cdce1a9b89?w=600&q=80", desc: "UAE's capital — the stunning Sheikh Zayed Grand Mosque and F1 Grand Prix.",      population: "1.5M", tags: ["Mosque","F1","Capital"],         lat: 24.453, lon: 54.377 },
    ],
    webcams: [
      { title: "Burj Khalifa Dubai", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=640&q=80", location: "Downtown Dubai", link: "https://www.windy.com/webcams/uae" },
    ]
  },

  "South Africa": {
    cities: [
      { name: "Cape Town",    photo: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80", desc: "The Mother City — Table Mountain, Cape of Good Hope, and world-class wine estates.", population: "4.6M", tags: ["Table Mountain","Wine","Penguins"], lat: -33.924, lon: 18.424 },
      { name: "Johannesburg", photo: "https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=600&q=80", desc: "Joburg — Africa's economic powerhouse, Apartheid Museum, and thriving arts scene.",    population: "5.6M", tags: ["Finance","History","Arts"],         lat: -26.204, lon: 28.045 },
    ],
    webcams: [
      { title: "Table Mountain", img: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=640&q=80", location: "Cape Town", link: "https://www.windy.com/webcams/south-africa" },
    ]
  },

  "Thailand": {
    cities: [
      { name: "Bangkok",    photo: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600&q=80", desc: "City of Angels — gilded temples, floating markets, and the world's best street food.", population: "10.5M", tags: ["Temples","Street Food","Chaos"],  lat: 13.756, lon: 100.501 },
      { name: "Chiang Mai", photo: "https://images.unsplash.com/photo-1598935898639-81586f7d2129?w=600&q=80", desc: "Rose of the North — ancient walled city, elephant sanctuaries, and night bazaars.",    population: "133K",  tags: ["Temples","Elephants","Bazaar"],   lat: 18.788, lon:  98.993 },
      { name: "Phuket",     photo: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&q=80", desc: "Thailand's island gem — stunning beaches, turquoise waters, and vibrant nightlife.",     population: "83K",   tags: ["Beach","Island","Nightlife"],     lat:  7.878, lon:  98.398 },
    ],
    webcams: [
      { title: "Wat Arun Bangkok", img: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=640&q=80", location: "Bangkok", link: "https://www.windy.com/webcams/thailand" },
      { title: "Phuket Beach",     img: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=640&q=80", location: "Phuket",  link: "https://www.windy.com/webcams/thailand" },
    ]
  },

  "Singapore": {
    cities: [
      { name: "Singapore", photo: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80", desc: "The Lion City — Marina Bay Sands, Gardens by the Bay, and the world's best airport.", population: "5.9M", tags: ["Marina Bay","Gardens","Changi"], lat: 1.352, lon: 103.820 },
    ],
    webcams: [
      { title: "Marina Bay Sands", img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=640&q=80", location: "Marina Bay, Singapore", link: "https://www.windy.com/webcams/singapore" },
    ]
  },

  "South Korea": {
    cities: [
      { name: "Seoul", photo: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=600&q=80", desc: "K-Pop capital of the world — ancient palaces beside futuristic skyscrapers and fried chicken.", population: "9.7M", tags: ["K-Pop","Palaces","Tech"],   lat: 37.566, lon: 126.977 },
      { name: "Busan", photo: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=600&q=80", desc: "South Korea's beach city — the Gamcheon Culture Village and fresh seafood at Jagalchi Market.", population: "3.4M", tags: ["Beach","Seafood","Culture"], lat: 35.179, lon: 129.075 },
    ],
    webcams: [
      { title: "Gyeongbokgung Palace", img: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=640&q=80", location: "Seoul", link: "https://www.windy.com/webcams/south-korea" },
      { title: "Busan Haeundae",       img: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=640&q=80", location: "Busan", link: "https://www.windy.com/webcams/south-korea" },
    ]
  },

  "Turkey": {
    cities: [
      { name: "Istanbul",    photo: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&q=80", desc: "City on two continents — Hagia Sophia, Grand Bazaar, and the Bosphorus strait.", population: "15.4M", tags: ["Hagia Sophia","Bazaar","Bosphorus"], lat: 41.008, lon: 28.978 },
      { name: "Cappadocia",  photo: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?w=600&q=80", desc: "Fairy chimneys and hot air balloons — one of the most surreal landscapes on Earth.",  population: "90K",   tags: ["Balloons","Cave","Landscape"],      lat: 38.643, lon: 34.828 },
    ],
    webcams: [
      { title: "Hagia Sophia Istanbul", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=640&q=80", location: "Sultanahmet, Istanbul", link: "https://www.windy.com/webcams/turkey" },
      { title: "Cappadocia Balloons",   img: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?w=640&q=80", location: "Göreme, Cappadocia",    link: "https://www.windy.com/webcams/turkey" },
    ]
  },

  "Egypt": {
    cities: [
      { name: "Cairo", photo: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=600&q=80", desc: "City of a thousand minarets — the Pyramids of Giza, Egyptian Museum, and the mighty Nile.",          population: "21M",  tags: ["Pyramids","Nile","Ancient"],  lat: 30.044, lon: 31.235 },
      { name: "Luxor", photo: "https://images.unsplash.com/photo-1562679299-f06c8e4cf5c1?w=600&q=80", desc: "World's greatest open-air museum — Karnak Temple, Valley of the Kings, and hot air balloon rides.", population: "506K", tags: ["Karnak","Tombs","Balloons"], lat: 25.687, lon: 32.639 },
    ],
    webcams: [
      { title: "Pyramids of Giza", img: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=640&q=80", location: "Giza, Cairo", link: "https://www.windy.com/webcams/egypt" },
    ]
  },

  "Morocco": {
    cities: [
      { name: "Marrakech",    photo: "https://images.unsplash.com/photo-1597211684565-dca64d72bdfe?w=600&q=80", desc: "The Red City — Djemaa el-Fna square, labyrinthine souks, and stunning riads.",                    population: "928K", tags: ["Medina","Souks","Riads"],          lat: 31.628, lon: -7.993 },
      { name: "Fez",          photo: "https://images.unsplash.com/photo-1548019979-e3bc76fce77f?w=600&q=80", desc: "The world's oldest university city — Chouara tannery and a medieval medina unchanged for 1000 years.", population: "1.1M", tags: ["Medina","Tannery","Ancient"],      lat: 34.020, lon: -5.000 },
      { name: "Chefchaouen",  photo: "https://images.unsplash.com/photo-1553532434-5ab5b6b84993?w=600&q=80", desc: "The Blue Pearl — a mountain village painted entirely in shades of blue and white.",               population: "45K",  tags: ["Blue City","Mountains","Photography"], lat: 35.168, lon: -5.270 },
    ],
    webcams: [
      { title: "Djemaa el-Fna", img: "https://images.unsplash.com/photo-1597211684565-dca64d72bdfe?w=640&q=80", location: "Marrakech Medina", link: "https://www.windy.com/webcams/morocco" },
      { title: "Chefchaouen",   img: "https://images.unsplash.com/photo-1553532434-5ab5b6b84993?w=640&q=80", location: "Chefchaouen",      link: "https://www.windy.com/webcams/morocco" },
    ]
  },

  "Malaysia": {
    cities: [
      { name: "Kuala Lumpur", photo: "https://images.unsplash.com/photo-1596422846543-75c6fc197f11?w=600&q=80", desc: "City of the twin towers — Petronas Towers, street food paradise, and cultural melting pot.", population: "1.8M", tags: ["Petronas","Street Food","Culture"], lat: 3.139, lon: 101.686 },
      { name: "Penang",       photo: "https://images.unsplash.com/photo-1570868782069-41c64c9bb9cc?w=600&q=80", desc: "Pearl of the Orient — UNESCO George Town, street art, and Asia's best hawker food.",           population: "740K", tags: ["Street Art","Food","Heritage"],    lat: 5.414, lon: 100.329 },
    ],
    webcams: [
      { title: "Petronas Twin Towers", img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f11?w=640&q=80", location: "KLCC, Kuala Lumpur", link: "https://www.windy.com/webcams/malaysia" },
    ]
  },

  "Indonesia": {
    cities: [
      { name: "Bali",    photo: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", desc: "Island of the Gods — terraced rice paddies, Hindu temples, surf beaches, and spiritual retreats.", population: "4.2M",  tags: ["Temples","Rice Fields","Surf"], lat: -8.409, lon: 115.188 },
      { name: "Jakarta", photo: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=600&q=80", desc: "Southeast Asia's largest city — National Monument, old colonial Kota district, and incredible food.", population: "10.6M", tags: ["Capital","Colonial","Megacity"], lat: -6.208, lon: 106.845 },
    ],
    webcams: [
      { title: "Tanah Lot Bali", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=640&q=80", location: "Bali", link: "https://www.windy.com/webcams/indonesia" },
    ]
  },

  "New Zealand": {
    cities: [
      { name: "Auckland",     photo: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=600&q=80", desc: "City of Sails — volcanic harbour, Sky Tower, and gateway to pristine nature.",                   population: "1.6M", tags: ["Harbour","Sky Tower","Volcanoes"], lat: -36.848, lon: 174.763 },
      { name: "Queenstown",   photo: "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&q=80", desc: "Adventure capital of the world — bungee jumping, skiing, and jaw-dropping Remarkables scenery.", population: "15K",  tags: ["Adventure","Skiing","Bungee"],     lat: -45.031, lon: 168.662 },
      { name: "Christchurch", photo: "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?w=600&q=80", desc: "The Garden City — rebuilt with innovation after the 2011 earthquake.",                          population: "381K", tags: ["Garden","Rebuild","Innovation"],   lat: -43.532, lon: 172.636 },
    ],
    webcams: [
      { title: "Auckland Waterfront", img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=640&q=80", location: "Viaduct Harbour, Auckland", link: "https://www.windy.com/webcams/new-zealand" },
      { title: "Queenstown Lake",     img: "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=640&q=80", location: "Lake Wakatipu",            link: "https://www.windy.com/webcams/new-zealand" },
    ]
  },

  "Russia": {
    cities: [
      { name: "Moscow",         photo: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=600&q=80", desc: "Russia's imperial capital — the Kremlin, Red Square, and onion-domed St Basil's Cathedral.", population: "12.5M", tags: ["Kremlin","Red Square","Imperial"], lat: 55.755, lon: 37.617 },
      { name: "St. Petersburg", photo: "https://images.unsplash.com/photo-1556610961-2febc35de7d4?w=600&q=80", desc: "Venice of the North — the Hermitage Museum, canals, and the Peter and Paul Fortress.",           population: "5.4M",  tags: ["Hermitage","Canals","Baroque"],    lat: 59.939, lon: 30.315 },
    ],
    webcams: [
      { title: "Red Square Moscow",      img: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=640&q=80", location: "Red Square, Moscow",        link: "https://www.windy.com/webcams/russia" },
      { title: "Palace Square St. Pete", img: "https://images.unsplash.com/photo-1556610961-2febc35de7d4?w=640&q=80", location: "St. Petersburg City Centre", link: "https://www.windy.com/webcams/russia" },
    ]
  },

};

function getCountryData(countryName) {
  return COUNTRY_CITIES[countryName] || null;
}
