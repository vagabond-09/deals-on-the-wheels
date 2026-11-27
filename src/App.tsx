import { useEffect, useMemo, useState } from "react";

type Car = {
  id: number;
  name: string;
  brand: string;
  livery: string;
  collection: string;
  price: number;
  stock: number;
  photoUrl?: string;
};

type CartItem = {
  car: Car;
  qty: number;
};

const INITIAL_CARS: Car[] = [{"id":1,"name":"Acura Integra GSR","brand":"Acura","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1559,"stock":1,"photoUrl":""},{"id":2,"name":"Armored Batmobile","brand":"Batmobile","livery":"Batman","collection":"POP CULTURE","price":433,"stock":1,"photoUrl":""},{"id":3,"name":"Aston Martin V12 Speedster","brand":"Aston Martin","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":4,"name":"Aston Martin Vantage GTE","brand":"Aston Martin","livery":"Black","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":5,"name":"Audi R8 Spyder","brand":"Audi","livery":"Silver","collection":"MAINLINE","price":433,"stock":3,"photoUrl":""},{"id":6,"name":"Audi RS6 Avant","brand":"Audi","livery":"Blue","collection":"CAR CULTURE / PREMIUM","price":1386,"stock":1,"photoUrl":""},{"id":7,"name":"Audi RS6 Avant","brand":"Audi","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":8,"name":"Audi RS6 Avant","brand":"Audi","livery":"Yellow","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":9,"name":"Audi S4 Quattro & Fleet flyer","brand":"Audi","livery":"Twin pack","collection":"PACKS & SETS","price":1732,"stock":1,"photoUrl":""},{"id":10,"name":"Automobili Pinninfarina Battista","brand":"Other","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":11,"name":"BMW 507","brand":"BMW","livery":"Black","collection":"MAINLINE","price":866,"stock":1,"photoUrl":""},{"id":12,"name":"BMW M3","brand":"BMW","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":13,"name":"BMW M5","brand":"BMW","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":14,"name":"BMW M5","brand":"BMW","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1386,"stock":1,"photoUrl":""},{"id":15,"name":"BMW M5","brand":"BMW","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":16,"name":"BRZ & RC F GT3","brand":"Other","livery":"Twin pack","collection":"PACKS & SETS","price":1732,"stock":1,"photoUrl":""},{"id":17,"name":"Batman Forever","brand":"Other","livery":"Batman","collection":"POP CULTURE","price":1299,"stock":1,"photoUrl":""},{"id":18,"name":"Batmobile","brand":"Batmobile","livery":"Batman","collection":"POP CULTURE","price":346,"stock":1,"photoUrl":""},{"id":19,"name":"Bugatti Bolide","brand":"Bugatti","livery":"Blue","collection":"MAINLINE","price":866,"stock":1,"photoUrl":""},{"id":20,"name":"Bugatti Bolide","brand":"Bugatti","livery":"Blue","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":21,"name":"Bugatti Chiron","brand":"Bugatti","livery":"Red","collection":"MAINLINE","price":346,"stock":1,"photoUrl":""},{"id":22,"name":"Bugatti Veyron","brand":"Bugatti","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1039,"stock":1,"photoUrl":""},{"id":23,"name":"Bugatti Veyron","brand":"Bugatti","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":2,"photoUrl":""},{"id":24,"name":"C7 Z06 Convertible","brand":"Other","livery":"Orange","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":25,"name":"Challanger SRT Demon","brand":"Other","livery":"Blue","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":26,"name":"Chevrolet Corvette","brand":"Chevrolet","livery":"Barbie","collection":"POP CULTURE","price":1299,"stock":1,"photoUrl":""},{"id":27,"name":"Countach & Stratos","brand":"Other","livery":"Twin pack","collection":"PACKS & SETS","price":1732,"stock":1,"photoUrl":""},{"id":28,"name":"Dark Knight","brand":"Other","livery":"Batman","collection":"POP CULTURE","price":433,"stock":1,"photoUrl":""},{"id":29,"name":"Dark Knight","brand":"Other","livery":"Batman","collection":"POP CULTURE","price":1299,"stock":1,"photoUrl":""},{"id":30,"name":"Delorean & Hauler","brand":"Other","livery":"Twin pack","collection":"PACKS & SETS","price":1732,"stock":2,"photoUrl":""},{"id":31,"name":"Dodge Charger","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":32,"name":"Dodge Charger R/T","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":33,"name":"Dodge Hellcat","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":34,"name":"Dodge Viper","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":35,"name":"Fast & Furious","brand":"Other","livery":"Set of 5","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":36,"name":"Fast & Furious","brand":"Other","livery":"Set of 5","collection":"FAST & FURIOUS","price":4330,"stock":1,"photoUrl":""},{"id":37,"name":"Ferrari","brand":"Ferrari","livery":"Set of 5","collection":"PACKS & SETS","price":1732,"stock":2,"photoUrl":""},{"id":38,"name":"Ferrari","brand":"Ferrari","livery":"Set of 5","collection":"PACKS & SETS","price":2078,"stock":1,"photoUrl":""},{"id":39,"name":"Ferrari 365 GTB4 Competizone","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":40,"name":"Ferrari Dino 206 GT","brand":"Ferrari","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":41,"name":"Ferrari Dino 206 GT","brand":"Ferrari","livery":"Red","collection":"MAINLINE","price":779,"stock":1,"photoUrl":""},{"id":42,"name":"Ferrari Dino 206 GT","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","price":779,"stock":1,"photoUrl":""},{"id":43,"name":"Ferrari F12 Cilindri","brand":"Ferrari","livery":"Blue","collection":"MAINLINE","price":650,"stock":1,"photoUrl":""},{"id":44,"name":"Ferrari F2004","brand":"Ferrari","livery":"Red","collection":"MAINLINE","price":650,"stock":3,"photoUrl":""},{"id":45,"name":"Ferrari F40 competizone","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","price":693,"stock":2,"photoUrl":""},{"id":46,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":47,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","price":2252,"stock":7,"photoUrl":""},{"id":48,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","price":3464,"stock":1,"photoUrl":""},{"id":49,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","price":650,"stock":1,"photoUrl":""},{"id":50,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":51,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Blue","collection":"MAINLINE","price":650,"stock":1,"photoUrl":""},{"id":52,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Gray","collection":"MAINLINE","price":346,"stock":1,"photoUrl":""},{"id":53,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Gray","collection":"MAINLINE","price":779,"stock":1,"photoUrl":""},{"id":54,"name":"Ferrari Testarossa","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","price":2078,"stock":1,"photoUrl":""},{"id":55,"name":"Ford F150","brand":"Ford","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":56,"name":"Ford TH","brand":"Ford","livery":"Blue","collection":"MAINLINE","price":650,"stock":1,"photoUrl":""},{"id":57,"name":"Formula 1","brand":"Other","livery":"McLaren","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":58,"name":"Formula 1","brand":"Other","livery":"Mercedes","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":59,"name":"Formula 1","brand":"Other","livery":"Red Bull","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":60,"name":"Gordon Murray Automotive T33","brand":"Other","livery":"Silver","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":61,"name":"Greenwood Corvette","brand":"Chevrolet","livery":"RLC","collection":"RLC / COLLECTOR","price":6062,"stock":1,"photoUrl":""},{"id":62,"name":"Hauler & Batmobile","brand":"Batmobile","livery":"Twin pack","collection":"PACKS & SETS","price":2598,"stock":1,"photoUrl":""},{"id":63,"name":"Honda Civic","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":64,"name":"Honda Civic","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":65,"name":"Honda Civic Type R","brand":"Honda","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":66,"name":"Honda Civic Type R","brand":"Honda","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":67,"name":"Honda Civic Type R","brand":"Honda","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":68,"name":"Honda Civic eg","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":693,"stock":2,"photoUrl":""},{"id":69,"name":"Honda Civic eg","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":70,"name":"Honda Integra GSR","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":693,"stock":2,"photoUrl":""},{"id":71,"name":"Honda Integra GSR","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":72,"name":"Honda Integra Type R","brand":"Honda","livery":"RLC","collection":"RLC / COLLECTOR","price":11258,"stock":1,"photoUrl":""},{"id":73,"name":"Honda NS-X","brand":"Honda","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":74,"name":"Honda NS-X","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1559,"stock":1,"photoUrl":""},{"id":75,"name":"Honda Prelude","brand":"Honda","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":76,"name":"Honda Prelude","brand":"Honda","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":77,"name":"Honda S2000","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":78,"name":"Hummer H1","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":79,"name":"Humvee","brand":"Other","livery":"Gray","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":80,"name":"JDM Set","brand":"Other","livery":"6 cars","collection":"PACKS & SETS","price":2598,"stock":1,"photoUrl":""},{"id":81,"name":"Jaguar XE SV Project 8","brand":"Jaguar","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":82,"name":"Jeep Gladiator","brand":"Other","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":83,"name":"KIA Stinger GT","brand":"Other","livery":"Gray","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":84,"name":"Koenegsegg Gemera","brand":"Koenigsegg","livery":"Gray","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":85,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Cyan","collection":"MAINLINE","price":433,"stock":3,"photoUrl":""},{"id":86,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Orange","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":87,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Purple","collection":"MAINLINE","price":433,"stock":2,"photoUrl":""},{"id":88,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Yellow","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":89,"name":"Koenegsigg CC850","brand":"Koenigsegg","livery":"Silver","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":90,"name":"Lamborghini Aventador","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1212,"stock":1,"photoUrl":""},{"id":91,"name":"Lamborghini Aventador","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":92,"name":"Lamborghini Centenario Roadster","brand":"Lamborghini","livery":"Lime","collection":"MAINLINE","price":433,"stock":5,"photoUrl":""},{"id":93,"name":"Lamborghini Centenario Roadster","brand":"Lamborghini","livery":"Yellow","collection":"MAINLINE","price":433,"stock":5,"photoUrl":""},{"id":94,"name":"Lamborghini Diablo SV","brand":"Lamborghini","livery":"Yellow","collection":"CAR CULTURE / PREMIUM","price":1039,"stock":1,"photoUrl":""},{"id":95,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1039,"stock":1,"photoUrl":""},{"id":96,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":97,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1212,"stock":1,"photoUrl":""},{"id":98,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":99,"name":"Lamborghini Huracan Sterrato","brand":"Lamborghini","livery":"Yellow","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":100,"name":"Lamborghini Miura SV","brand":"Lamborghini","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":101,"name":"Lamborghini Miura SV","brand":"Lamborghini","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":102,"name":"Lamborghini Miura SV","brand":"Lamborghini","livery":"Red","collection":"MAINLINE","price":779,"stock":1,"photoUrl":""},{"id":103,"name":"Lamborghini Temerario","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1212,"stock":1,"photoUrl":""},{"id":104,"name":"Lamborghini Temerario","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":105,"name":"Lamborghini Veneno","brand":"Lamborghini","livery":"Black","collection":"MAINLINE","price":866,"stock":3,"photoUrl":""},{"id":106,"name":"Land Rover Defender","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":107,"name":"Land Rover Defender 90","brand":"Other","livery":"Yellow","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":108,"name":"Land Rover Defender 90","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1559,"stock":1,"photoUrl":""},{"id":109,"name":"Land Rover Series II","brand":"Other","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":110,"name":"Lykan Hypersport","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":111,"name":"Maserati MC20","brand":"Maserati","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":112,"name":"Mazda MX5","brand":"Mazda","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":113,"name":"Mazda MX6","brand":"Mazda","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":114,"name":"Mazda RX-7","brand":"Mazda","livery":"RLC","collection":"RLC / COLLECTOR","price":11258,"stock":1,"photoUrl":""},{"id":115,"name":"Mazda RX-7","brand":"Mazda","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":116,"name":"Mazda RX7","brand":"Mazda","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":117,"name":"Mazda RX8","brand":"Mazda","livery":"Police","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":118,"name":"Mazda RX9","brand":"Mazda","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":119,"name":"McLaren 720s","brand":"McLaren","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":120,"name":"McLaren F1","brand":"McLaren","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":121,"name":"McLaren P1","brand":"McLaren","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":122,"name":"McLaren Solus GT","brand":"McLaren","livery":"Orange","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":123,"name":"McLaren W1","brand":"McLaren","livery":"Gray","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":124,"name":"Mercedes Benz 190E","brand":"Mercedes","livery":"Silver","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":125,"name":"Mercedes Benz 300 SEL","brand":"Mercedes","livery":"Black","collection":"CAR CULTURE / PREMIUM","price":1039,"stock":1,"photoUrl":""},{"id":126,"name":"Mercedes Benz 500 E","brand":"Mercedes","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":127,"name":"Mercedes Benz 500 SEL","brand":"Mercedes","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1559,"stock":1,"photoUrl":""},{"id":128,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":129,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Blue","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":130,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Gray","collection":"MAINLINE","price":433,"stock":2,"photoUrl":""},{"id":131,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Silver","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":132,"name":"Mercedes Benz A Class","brand":"Mercedes","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":133,"name":"Mercedes Benz A Class","brand":"Mercedes","livery":"Yellow","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":134,"name":"Mercedes Benz AMG GT63 Pro","brand":"Mercedes","livery":"Silver","collection":"CAR CULTURE / PREMIUM","price":1386,"stock":1,"photoUrl":""},{"id":135,"name":"Mercedes Benz CLK 63","brand":"Mercedes","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":136,"name":"Mercedes Benz CLK 64","brand":"Mercedes","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":137,"name":"Mercedes Benz G Class","brand":"Mercedes","livery":"Blue","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":138,"name":"Mercedes Benz SLS AMG","brand":"Mercedes","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":139,"name":"Mitsubishi Eclipse","brand":"Mitsubishi","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":140,"name":"Mitsubishi Lancer Evolution IX","brand":"Mitsubishi","livery":"Gray","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":141,"name":"Mitsubishi Lancer Evolution IX","brand":"Mitsubishi","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1386,"stock":1,"photoUrl":""},{"id":142,"name":"Mitsubishi Pajero Evolution","brand":"Mitsubishi","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":143,"name":"Mitsubishi Pajero Evolution","brand":"Mitsubishi","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":144,"name":"Nissan 240z","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":693,"stock":1,"photoUrl":""},{"id":145,"name":"Nissan 350z","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":4,"photoUrl":""},{"id":146,"name":"Nissan 370z","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":147,"name":"Nissan GT-R R32","brand":"Nissan","livery":"Black","collection":"MAINLINE","price":759,"stock":4,"photoUrl":""},{"id":148,"name":"Nissan GT-R R32","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":433,"stock":1,"photoUrl":""},{"id":149,"name":"Nissan GT-R R33","brand":"Nissan","livery":"Black","collection":"MAINLINE","price":759,"stock":2,"photoUrl":""},{"id":150,"name":"Nissan GT-R R34","brand":"Nissan","livery":"RLC","collection":"RLC / COLLECTOR","price":15588,"stock":1,"photoUrl":""},{"id":151,"name":"Nissan GT-R R342","brand":"Nissan","livery":"Black","collection":"MAINLINE","price":759,"stock":1,"photoUrl":""},{"id":152,"name":"Nissan GT-R R35","brand":"Nissan","livery":"Gray","collection":"MAINLINE","price":759,"stock":4,"photoUrl":""},{"id":153,"name":"Nissan GT-R R35","brand":"Nissan","livery":"Twin pack","collection":"PACKS & SETS","price":3810,"stock":1,"photoUrl":""},{"id":154,"name":"Nissan Silvia S13","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":155,"name":"Nissan Silvia S15","brand":"Nissan","livery":"Mona Lisa","collection":"MAINLINE","price":693,"stock":1,"photoUrl":""},{"id":156,"name":"Nissan Silvia S15","brand":"Nissan","livery":"Mona Lisa","collection":"CAR CULTURE / PREMIUM","price":1732,"stock":1,"photoUrl":""},{"id":157,"name":"Nissan Skyline R30","brand":"Nissan","livery":"Green","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":158,"name":"Nissan Skyline R30","brand":"Nissan","livery":"Purple","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":159,"name":"Optimus Prime","brand":"Other","livery":"Red","collection":"POP CULTURE","price":650,"stock":1,"photoUrl":""},{"id":160,"name":"Pagani Utopia","brand":"Pagani","livery":"Blue","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":161,"name":"Pontiac Firebird","brand":"Pontiac","livery":"Gray","collection":"MAINLINE","price":866,"stock":1,"photoUrl":""},{"id":162,"name":"Porsche 904 Careera GTS","brand":"Porsche","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":163,"name":"Porsche 904 Careera GTS","brand":"Porsche","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":164,"name":"Porsche 906 Careera 6 & carry on","brand":"Porsche","livery":"Twin pack","collection":"PACKS & SETS","price":1732,"stock":1,"photoUrl":""},{"id":165,"name":"Porsche 906 Careera S","brand":"Porsche","livery":"Orange","collection":"MAINLINE","price":866,"stock":1,"photoUrl":""},{"id":166,"name":"Porsche 911 Careera RS","brand":"Porsche","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1559,"stock":1,"photoUrl":""},{"id":167,"name":"Porsche 911 Careera T","brand":"Porsche","livery":"Black","collection":"MAINLINE","price":346,"stock":1,"photoUrl":""},{"id":168,"name":"Porsche 911 Careera T","brand":"Porsche","livery":"Black","collection":"MAINLINE","price":433,"stock":3,"photoUrl":""},{"id":169,"name":"Porsche 911 Careera T","brand":"Porsche","livery":"Gray","collection":"MAINLINE","price":433,"stock":2,"photoUrl":""},{"id":170,"name":"Porsche 911 GT3 RS","brand":"Porsche","livery":"Pink","collection":"MAINLINE","price":779,"stock":1,"photoUrl":""},{"id":171,"name":"Porsche 911 R","brand":"Porsche","livery":"Red","collection":"MAINLINE","price":866,"stock":1,"photoUrl":""},{"id":172,"name":"Porsche 911 Turbo Cabriolet","brand":"Porsche","livery":"Pink","collection":"MAINLINE","price":433,"stock":2,"photoUrl":""},{"id":173,"name":"Porsche 911 Turbo Cabriolet","brand":"Porsche","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":174,"name":"Porsche 935","brand":"Porsche","livery":"Twin pack","collection":"PACKS & SETS","price":1732,"stock":1,"photoUrl":""},{"id":175,"name":"Porsche 993 GT2","brand":"Porsche","livery":"Black","collection":"MAINLINE","price":866,"stock":1,"photoUrl":""},{"id":176,"name":"Porsche Cayman GT4","brand":"Porsche","livery":"Yellow","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":177,"name":"Porsche Cayman GT4","brand":"Porsche","livery":"Yellow","collection":"CAR CULTURE / PREMIUM","price":1386,"stock":1,"photoUrl":""},{"id":178,"name":"Porsche Taycan Turbo S","brand":"Porsche","livery":"Blue","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":179,"name":"Porsche Taycan Turbo S","brand":"Porsche","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":180,"name":"Rig Storm","brand":"Other","livery":"TH","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":181,"name":"Rogue Hog","brand":"Other","livery":"Spiderman","collection":"POP CULTURE","price":866,"stock":1,"photoUrl":""},{"id":182,"name":"SRT Viper","brand":"Other","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":183,"name":"Shelby GT500","brand":"Shelby","livery":"White","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":184,"name":"Subaru BRZ","brand":"Subaru","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1299,"stock":1,"photoUrl":""},{"id":185,"name":"Tesla Cyberquad","brand":"Tesla","livery":"Black","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":186,"name":"Tesla Cybertruck","brand":"Tesla","livery":"Silver","collection":"MAINLINE","price":433,"stock":2,"photoUrl":""},{"id":187,"name":"Tesla Model S","brand":"Tesla","livery":"Blue","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":188,"name":"Toyota 2000GT & Supra","brand":"Toyota","livery":"Twin pack","collection":"PACKS & SETS","price":2598,"stock":1,"photoUrl":""},{"id":189,"name":"Toyota Chaser & Supra mk3","brand":"Toyota","livery":"Twin pack","collection":"PACKS & SETS","price":2598,"stock":1,"photoUrl":""},{"id":190,"name":"Toyota LC FJ43","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1559,"stock":1,"photoUrl":""},{"id":191,"name":"Toyota Supra mk3","brand":"Toyota","livery":"Gray","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":192,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Green","collection":"MAINLINE","price":759,"stock":5,"photoUrl":""},{"id":193,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":433,"stock":1,"photoUrl":""},{"id":194,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""},{"id":195,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1039,"stock":1,"photoUrl":""},{"id":196,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1126,"stock":6,"photoUrl":""},{"id":197,"name":"Toyota Supra mk4 tooned","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":433,"stock":3,"photoUrl":""},{"id":198,"name":"Toyota Supra mk5","brand":"Toyota","livery":"Gray","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":199,"name":"Toyota Supra mk5","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":1299,"stock":1,"photoUrl":""},{"id":200,"name":"Toyota Van","brand":"Toyota","livery":"Red","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":201,"name":"Viper GTS","brand":"Other","livery":"Purple","collection":"MAINLINE","price":433,"stock":1,"photoUrl":""},{"id":202,"name":"Volkswagen Golf mk7","brand":"Volkswagen","livery":"White","collection":"CAR CULTURE / PREMIUM","price":1386,"stock":1,"photoUrl":""},{"id":203,"name":"Volkswagen Jetta mk3","brand":"Volkswagen","livery":"Fast & Furious","collection":"FAST & FURIOUS","price":866,"stock":1,"photoUrl":""}];

const SERIES_TABS = [
  { label: "All Models", match: "ALL" },
  { label: "Fast & Furious", match: "FAST & FURIOUS" },
  { label: "Premium", match: "CAR CULTURE / PREMIUM" },
  { label: "RLC Grails", match: "RLC / COLLECTOR" },
  { label: "Mainline", match: "MAINLINE" },
  { label: "Packs & Sets", match: "PACKS & SETS" },
  { label: "Pop Culture", match: "POP CULTURE" },
];

const LIVERY_COLORS: Record<string, { body: string; accent: string; dark?: boolean }> = {
  red: { body: "#dc2626", accent: "#fca5a5" },
  yellow: { body: "#eab308", accent: "#fef08a" },
  blue: { body: "#2563eb", accent: "#93c5fd" },
  cyan: { body: "#06b6d4", accent: "#a5f3fc" },
  green: { body: "#16a34a", accent: "#86efac" },
  lime: { body: "#84cc16", accent: "#d9f99d" },
  orange: { body: "#ea580c", accent: "#fdba74" },
  purple: { body: "#9333ea", accent: "#d8b4fe" },
  pink: { body: "#ec4899", accent: "#fbcfe8" },
  black: { body: "#18181b", accent: "#eda966", dark: true },
  white: { body: "#e4e4e7", accent: "#ef4444" },
  silver: { body: "#94a3b8", accent: "#f8fafc" },
  gray: { body: "#64748b", accent: "#cbd5e1" },
  "fast & furious": { body: "#f97316", accent: "#111827" },
  rlc: { body: "#b91c1c", accent: "#fbbf24" },
  batman: { body: "#1e293b", accent: "#facc15", dark: true },
  "twin pack": { body: "#0f766e", accent: "#eda966" },
  "set of 5": { body: "#b45309", accent: "#fde68a" },
  "mona lisa": { body: "#1d4ed8", accent: "#f97316" },
  barbie: { body: "#f472b6", accent: "#ffffff" },
  spiderman: { body: "#dc2626", accent: "#2563eb" },
};

function getPalette(livery: string) {
  const key = livery.trim().toLowerCase();
  return LIVERY_COLORS[key] || { body: "#eda966", accent: "#18181b" };
}

function DiecastSvg({
  car,
  compact = false,
}: {
  car: Car;
  compact?: boolean;
}) {
  const palette = getPalette(car.livery);
  const gradId = `car-grad-${car.id}-${compact ? "c" : "l"}`;
  return (
    <svg
      viewBox="0 0 360 180"
      className="stage-svg-art"
      style={compact ? { maxWidth: "155px" } : undefined}
      role="img"
      aria-label={`${car.name} 1:64 scale illustration`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.95" />
          <stop offset="42%" stopColor={palette.body} />
          <stop offset="100%" stopColor="#090c14" />
        </linearGradient>
      </defs>
      {/* Floor shadow */}
      <ellipse cx="180" cy="144" rx="134" ry="12" fill="rgba(2,7,16,0.22)" />
      {/* Lower body silhouette */}
      <path
        d="M36 116 L54 88 L112 74 L172 52 L248 54 L298 84 L328 96 C334 99 336 108 332 117 L322 126 L44 126 Z"
        fill={`url(#${gradId})`}
        stroke="#090c14"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Cabin glass */}
      <path
        d="M124 77 L172 58 L236 60 L274 83 L122 83 Z"
        fill="#0f172a"
        opacity="0.9"
      />
      {/* Racing stripe accent */}
      <path
        d="M52 106 L325 103 L322 111 L48 113 Z"
        fill={palette.accent}
        opacity="0.72"
      />
      {/* Rear wing for sports/premium look */}
      <path
        d="M46 86 L30 74 L58 76 L64 87 Z"
        fill="#111827"
      />
      {/* Headlight glow */}
      <path d="M306 94 L328 98 L322 104 L302 100 Z" fill="#fef08a" />
      {/* Tail light */}
      <rect x="40" y="96" width="12" height="7" rx="2" fill="#ef4444" />
      {/* Rear wheel */}
      <circle cx="96" cy="126" r="24" fill="#090c14" />
      <circle cx="96" cy="126" r="15" fill="#d4d4d8" />
      <circle cx="96" cy="126" r="6" fill="#eda966" />
      {/* Front wheel */}
      <circle cx="268" cy="126" r="24" fill="#090c14" />
      <circle cx="268" cy="126" r="15" fill="#d4d4d8" />
      <circle cx="268" cy="126" r="6" fill="#eda966" />
      {!compact && (
        <text
          x="180"
          y="28"
          textAnchor="middle"
          fill="#52525b"
          fontSize="11"
          fontWeight="700"
          letterSpacing="3"
        >
          1:64 DIECAST · {car.livery.toUpperCase()}
        </text>
      )}
    </svg>
  );
}

function formatBDT(amount: number) {
  return `BDT ${amount.toLocaleString()}`;
}

export default function App() {
  const [cars, setCars] = useState<Car[]>(() => {
    try {
      const saved = localStorage.getItem("dow_zman_garage_photos_v2");
      if (saved) {
        const photoMap: Record<number, string> = JSON.parse(saved);
        return INITIAL_CARS.map((c) => ({
          ...c,
          photoUrl: photoMap[c.id] ?? c.photoUrl ?? "",
        }));
      }
    } catch {
      // ignore localStorage errors
    }
    return INITIAL_CARS;
  });

  // Start spotlight on Aston Martin Vantage GTE (id 4) or first car
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [spotlightId, setSpotlightId] = useState<number>(4);
  const [menuOpen, setMenuOpen] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertEmail, setAlertEmail] = useState("");
  const [alertGrail, setAlertGrail] = useState("");
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  // Vault filter states
  const [query, setQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedLivery, setSelectedLivery] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"name-asc" | "price-asc" | "price-desc">("name-asc");
  const [showAll, setShowAll] = useState(false);

  // Cart & checkout states
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState<"dhaka" | "outside">("dhaka");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bKash / Nagad");
  const [orderSlip, setOrderSlip] = useState("");
  const [copiedSlip, setCopiedSlip] = useState(false);

  // Track broken photo URLs cleanly
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const isAdmin = useMemo(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("admin") === "1";
  }, []);

  const brands = useMemo(() => {
    const s = new Set(cars.map((c) => c.brand).filter(Boolean));
    return ["All", ...Array.from(s).sort()];
  }, [cars]);

  const liveries = useMemo(() => {
    const s = new Set(cars.map((c) => c.livery).filter(Boolean));
    return ["All", ...Array.from(s).sort()];
  }, [cars]);

  // Cars matching active collection tab (used for the Interactive Garage spotlight stage)
  const stageCars = useMemo(() => {
    if (activeTab === "ALL") return cars;
    return cars.filter((c) => c.collection === activeTab);
  }, [cars, activeTab]);

  // Ensure spotlight car is always valid for current stageCars
  const spotlightIndex = useMemo(() => {
    const idx = stageCars.findIndex((c) => c.id === spotlightId);
    return idx >= 0 ? idx : 0;
  }, [stageCars, spotlightId]);

  const currentCar = stageCars[spotlightIndex] || cars[0];
  const prevCar =
    stageCars[(spotlightIndex - 1 + stageCars.length) % stageCars.length] || currentCar;
  const nextCar = stageCars[(spotlightIndex + 1) % stageCars.length] || currentCar;

  const startingSeriesPrice = useMemo(() => {
    if (!stageCars.length) return 433;
    return Math.min(...stageCars.map((c) => c.price));
  }, [stageCars]);

  // Vault filtered list
  const filteredVault = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = cars.filter((car) => {
      const matchesTab = activeTab === "ALL" || car.collection === activeTab;
      const matchesBrand = selectedBrand === "All" || car.brand === selectedBrand;
      const matchesLivery = selectedLivery === "All" || car.livery === selectedLivery;
      const matchesStock = !inStockOnly || car.stock - (cart[car.id] || 0) > 0;
      const matchesQuery =
        !q ||
        `${car.name} ${car.brand} ${car.livery} ${car.collection}`
          .toLowerCase()
          .includes(q);
      return matchesTab && matchesBrand && matchesLivery && matchesStock && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.name.localeCompare(b.name);
    });
  }, [cars, activeTab, selectedBrand, selectedLivery, inStockOnly, query, sortBy, cart]);

  const isFiltering =
    query.trim() !== "" ||
    activeTab !== "ALL" ||
    selectedBrand !== "All" ||
    selectedLivery !== "All" ||
    inStockOnly;

  const visibleVault = showAll || isFiltering ? filteredVault : filteredVault.slice(0, 16);

  const totalUnits = useMemo(() => cars.reduce((sum, c) => sum + c.stock, 0), [cars]);

  // Cart math
  const cartItems: CartItem[] = useMemo(() => {
    return Object.entries(cart)
      .map(([idStr, qty]) => {
        const car = cars.find((c) => c.id === Number(idStr));
        return car && qty > 0 ? { car, qty } : null;
      })
      .filter((x): x is CartItem => x !== null);
  }, [cart, cars]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.car.price * item.qty, 0),
    [cartItems]
  );

  const shippingFee = subtotal === 0 || subtotal >= 3000 ? 0 : deliveryZone === "dhaka" ? 80 : 150;
  const grandTotal = subtotal + shippingFee;

  useEffect(() => {
    if (stageCars.length > 0 && !stageCars.some((c) => c.id === spotlightId)) {
      setSpotlightId(stageCars[0].id);
    }
  }, [stageCars, spotlightId]);

  const handleAddToCart = (car: Car) => {
    setCart((prev) => {
      const current = prev[car.id] || 0;
      if (current >= car.stock) return prev;
      return { ...prev, [car.id]: current + 1 };
    });
  };

  const handleUpdateQty = (carId: number, delta: number) => {
    setCart((prev) => {
      const target = cars.find((c) => c.id === carId);
      if (!target) return prev;
      const next = (prev[carId] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[carId];
        return copy;
      }
      return { ...prev, [carId]: Math.min(target.stock, next) };
    });
  };

  const handlePhotoUpdate = (carId: number, url: string) => {
    setBrokenImages((prev) => ({ ...prev, [carId]: false }));
    setCars((prev) => {
      const nextCars = prev.map((c) => (c.id === carId ? { ...c, photoUrl: url } : c));
      const photoMap: Record<number, string> = {};
      nextCars.forEach((c) => {
        if (c.photoUrl && c.photoUrl.trim()) photoMap[c.id] = c.photoUrl.trim();
      });
      try {
        localStorage.setItem("dow_zman_garage_photos_v2", JSON.stringify(photoMap));
      } catch {
        // ignore quota errors
      }
      return nextCars;
    });
  };

  const handleUploadFile = (carId: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSide = 600;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
          handlePhotoUpdate(carId, dataUrl);
        }
      };
      if (typeof reader.result === "string") img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateOrder = () => {
    if (!cartItems.length) return;
    const lines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.car.name} (${item.car.livery}) x${item.qty} — ${formatBDT(
          item.car.price * item.qty
        )}`
    );
    const slip = [
      "DoW x Zman Interactive Garage — Order Slip",
      "------------------------------------------",
      ...lines,
      "------------------------------------------",
      `Subtotal: ${formatBDT(subtotal)}`,
      `Delivery (${deliveryZone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}): ${
        shippingFee === 0 ? "FREE" : formatBDT(shippingFee)
      }`,
      `Total: ${formatBDT(grandTotal)}`,
      `Payment: ${paymentMethod}`,
      customerName ? `Name: ${customerName}` : "",
      customerPhone ? `Phone: ${customerPhone}` : "",
      customerAddress ? `Address: ${customerAddress}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setOrderSlip(slip);
    setCopiedSlip(false);
  };

  const currentRemaining = Math.max(0, currentCar.stock - (cart[currentCar.id] || 0));
  const hasCurrentRealPhoto = Boolean(
    currentCar.photoUrl && currentCar.photoUrl.trim() && !brokenImages[currentCar.id]
  );

  const activeTabLabel =
    SERIES_TABS.find((t) => t.match === activeTab)?.label || "All Models";

  return (
    <main className="site-shell" id="top">
      <div className="top-left-badge">1:64 DIECAST COLLECTOR VAULT · BANGLADESH</div>
      <a className="credit-link" href="#vault">
        <span className="credit-dot" />
        Free Delivery BDT 3,000+
      </a>

      {/* ================================================================
          INTERACTIVE GARAGE HERO STAGE
         ================================================================ */}
      <section className="garage" aria-label="Interactive Diecast Garage">
        <div className="texture" />
        <div className="garage-wordmark">DOW X ZMAN</div>

        <header className="garage-header">
          <div className="brand-wrap">
            <div className="brand">DoW x Zman · Interactive Garage</div>
            <span className="brand-sub">Mint on Card · Boxed With Care</span>
          </div>

          <div className="header-actions">
            <button className="signup" type="button" onClick={() => setCartOpen(true)}>
              Cart ({cartCount})
            </button>
            <button
              className="menu-button"
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>

            {menuOpen && (
              <nav className="menu-popover" aria-label="Main navigation">
                <a href="#spotlight" onClick={() => setMenuOpen(false)}>
                  Spotlight Stage
                </a>
                <a href="#vault" onClick={() => setMenuOpen(false)}>
                  Full {cars.length}-Car Vault
                </a>
                <a href="#care" onClick={() => setMenuOpen(false)}>
                  Collector Care &amp; Shipping
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setAlertSubmitted(false);
                    setAlertModalOpen(true);
                  }}
                >
                  Request a Grail / Drop Alert
                </button>
              </nav>
            )}
          </div>
        </header>

        {isAdmin && (
          <div className="admin-bar">
            <span>
              <strong>Seller Photo Mode (?admin=1):</strong> Paste photo URLs or upload photos on
              any car in the vault below, then export JSON.
            </span>
            <button
              type="button"
              onClick={() => {
                const blob = new Blob([JSON.stringify(cars, null, 2)], {
                  type: "application/json",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "dow_x_zman_cars_with_photos.json";
                a.click();
              }}
              style={{
                background: "#eda966",
                color: "#111",
                padding: "0.45rem 0.9rem",
                borderRadius: "999px",
                fontWeight: 700,
              }}
            >
              Export Updated JSON
            </button>
          </div>
        )}

        <div className="hero-meta-row" id="spotlight">
          <div className="identity">
            <h1>{currentCar.brand === "Other" ? "Hot Wheels" : currentCar.brand}</h1>
            <div className="model">
              <div className="wing-badge">1:64 SCALE</div>
              <span>{currentCar.name}</span>
            </div>
          </div>

          <aside className="summary" id="summary">
            <strong className="total">{formatBDT(currentCar.price)}</strong>
            <dl>
              <div>
                <dt>Series</dt>
                <dd>{currentCar.collection}</dd>
              </div>
              <div>
                <dt>Livery</dt>
                <dd>{currentCar.livery}</dd>
              </div>
              <div>
                <dt>Condition</dt>
                <dd>Mint on Card</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{currentRemaining > 0 ? `${currentRemaining} in stock` : "Sold out"}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <section className="customizer" id="customize">
          {/* Left Panel: Crisp White Showcase Stage */}
          <div className="car-panel">
            <div className="view-controls" aria-label="Quick stage controls">
              <button
                type="button"
                className="active"
                title="Inspect current casting"
                onClick={() => {
                  const el = document.getElementById("vault");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                ◒
              </button>
              <button
                type="button"
                title={`Filter vault by ${currentCar.brand}`}
                onClick={() => {
                  setSelectedBrand(currentCar.brand);
                  document.getElementById("vault")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                ★
              </button>
              <button
                type="button"
                title="Request a Grail / Drop Alert"
                onClick={() => {
                  setAlertSubmitted(false);
                  setAlertModalOpen(true);
                }}
              >
                ⚡
              </button>
            </div>

            <div className="stage-visual-wrap">
              {hasCurrentRealPhoto ? (
                <img
                  className="stage-real-photo"
                  src={currentCar.photoUrl}
                  alt={`${currentCar.name} (${currentCar.livery})`}
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [currentCar.id]: true }))
                  }
                />
              ) : (
                <DiecastSvg car={currentCar} />
              )}
              <span className="stage-photo-tag">
                {hasCurrentRealPhoto ? "Actual Photo" : "1:64 Illustration"}
              </span>
            </div>

            <div className="carousel-track">
              <span className="carousel-counter">
                {String(spotlightIndex + 1).padStart(2, "0")} /{" "}
                {String(stageCars.length).padStart(2, "0")}
              </span>
              <div className="carousel-arrows">
                <button
                  type="button"
                  aria-label="Previous casting"
                  onClick={() => setSpotlightId(prevCar.id)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next casting"
                  onClick={() => setSpotlightId(nextCar.id)}
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* Center Panel: Series Options & Sunlit Spotlight Card */}
          <div className="options-panel">
            <div className="options-heading">
              <h2>{activeTabLabel}</h2>
              <p>
                Starting <strong>{formatBDT(startingSeriesPrice)}</strong>
              </p>
            </div>

            <div className="product-card">
              <div className="spotlight-trio">
                <button
                  type="button"
                  className="light-side"
                  onClick={() => setSpotlightId(prevCar.id)}
                  title={`Switch to ${prevCar.name}`}
                >
                  <DiecastSvg car={prevCar} compact />
                  <span>{prevCar.name}</span>
                  <small>{prevCar.livery}</small>
                </button>

                <div className="spotlight-center">
                  {hasCurrentRealPhoto ? (
                    <img
                      src={currentCar.photoUrl}
                      alt={currentCar.name}
                      style={{
                        width: "100%",
                        maxHeight: "120px",
                        objectFit: "cover",
                        borderRadius: "1rem",
                      }}
                    />
                  ) : (
                    <DiecastSvg car={currentCar} compact />
                  )}
                </div>

                <button
                  type="button"
                  className="light-side"
                  onClick={() => setSpotlightId(nextCar.id)}
                  title={`Switch to ${nextCar.name}`}
                >
                  <DiecastSvg car={nextCar} compact />
                  <span>{nextCar.name}</span>
                  <small>{nextCar.livery}</small>
                </button>
              </div>

              <div className="product-caption">
                <strong>{currentCar.name}</strong>
                <span>
                  {currentCar.livery} · {currentCar.collection}
                </span>
                <button
                  type="button"
                  disabled={currentRemaining <= 0}
                  onClick={() => handleAddToCart(currentCar)}
                >
                  {currentRemaining > 0
                    ? `+ ADD TO CART · ${formatBDT(currentCar.price)}`
                    : "SOLD OUT"}
                </button>
              </div>
            </div>

            <div className="category-tabs" role="tablist" aria-label="Series collections">
              {SERIES_TABS.map((tab) => (
                <button
                  key={tab.match}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.match}
                  className={activeTab === tab.match ? "active" : ""}
                  onClick={() => setActiveTab(tab.match)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Rail: Vault Stats & Quick Jump */}
          <div className="interior-panel" aria-label="Collector vault summary">
            <div className="vault-rail-stat">
              <strong>{cars.length}</strong>
              <span>Castings</span>
            </div>

            <button
              type="button"
              className="vault-rail-cta"
              aria-label="Scroll to full 203-car vault"
              onClick={() =>
                document.getElementById("vault")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              ↓
            </button>

            <div className="vault-rail-note">
              <strong style={{ color: "#fff", display: "block", marginBottom: "0.2rem" }}>
                {totalUnits} units ready
              </strong>
              Protector-safe boxed shipping across Bangladesh.
            </div>
          </div>
        </section>
      </section>

      {/* ================================================================
          FULL 203-CAR COLLECTOR VAULT GRID
         ================================================================ */}
      <section className="vault-section" id="vault" aria-label="Full Diecast Catalog">
        <div className="vault-heading">
          <div>
            <h2>THE FULL VAULT</h2>
            <p>
              Showing {visibleVault.length} of {filteredVault.length} castings · Click any car to
              load it into the Interactive Garage above
            </p>
          </div>
          <button
            type="button"
            className="vault-toggle"
            onClick={() => {
              setAlertSubmitted(false);
              setAlertModalOpen(true);
            }}
          >
            ⚡ Request a Grail
          </button>
        </div>

        <div className="vault-toolbar">
          <input
            type="search"
            className="vault-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Supra, R34, Ferrari, Porsche, Fast & Furious..."
            aria-label="Search full catalog"
          />

          <select
            className="vault-select"
            aria-label="Filter by automaker"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            {brands.map((b) => (
              <option key={b} value={b}>
                {b === "All" ? "Automaker: All" : b}
              </option>
            ))}
          </select>

          <select
            className="vault-select"
            aria-label="Filter by livery"
            value={selectedLivery}
            onChange={(e) => setSelectedLivery(e.target.value)}
          >
            {liveries.map((l) => (
              <option key={l} value={l}>
                {l === "All" ? "Livery: All" : l}
              </option>
            ))}
          </select>

          <select
            className="vault-select"
            aria-label="Sort catalog"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "name-asc" | "price-asc" | "price-desc")
            }
          >
            <option value="name-asc">Sort: Name A–Z</option>
            <option value="price-asc">Sort: Price Low–High</option>
            <option value="price-desc">Sort: Price High–Low</option>
          </select>

          <button
            type="button"
            className={`vault-toggle ${inStockOnly ? "active" : ""}`}
            onClick={() => setInStockOnly((v) => !v)}
          >
            {inStockOnly ? "✓ In Stock Only" : "In Stock Only"}
          </button>
        </div>

        {visibleVault.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "3rem 1rem",
              color: "#a1a1aa",
              background: "#14171f",
              borderRadius: "1.5rem",
            }}
          >
            <p style={{ marginBottom: "1rem" }}>No castings match your current filters.</p>
            <button
              type="button"
              className="btn-show-all"
              onClick={() => {
                setQuery("");
                setActiveTab("ALL");
                setSelectedBrand("All");
                setSelectedLivery("All");
                setInStockOnly(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="vault-grid">
            {visibleVault.map((car) => {
              const rem = Math.max(0, car.stock - (cart[car.id] || 0));
              const hasPhoto = Boolean(
                car.photoUrl && car.photoUrl.trim() && !brokenImages[car.id]
              );
              const isSelected = car.id === currentCar.id;
              return (
                <article
                  key={car.id}
                  className={`vault-card ${isSelected ? "selected" : ""}`}
                >
                  <div
                    className="vault-card-visual"
                    onClick={() => {
                      setSpotlightId(car.id);
                      document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span className="vault-card-idx">
                      #{String(car.id).padStart(3, "0")}
                    </span>
                    {hasPhoto ? (
                      <img
                        className="real-thumb"
                        src={car.photoUrl}
                        alt={`${car.name} (${car.livery})`}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [car.id]: true }))
                        }
                      />
                    ) : (
                      <DiecastSvg car={car} compact />
                    )}
                    <span className="vault-card-badge">
                      {hasPhoto ? "Photo" : "1:64"}
                    </span>
                  </div>

                  <div className="vault-card-body">
                    <span className="vault-card-series">{car.collection}</span>
                    <h3 className="vault-card-title">{car.name}</h3>
                    <p className="vault-card-meta">
                      {car.livery} · Mint on card
                    </p>

                    <div className="vault-card-price-row">
                      <span className="vault-card-price">{formatBDT(car.price)}</span>
                      <span className={`vault-card-stock ${rem <= 0 ? "out" : ""}`}>
                        {rem > 0 ? `${rem} left` : "Sold out"}
                      </span>
                    </div>

                    {isAdmin && (
                      <div className="admin-input-wrap">
                        <input
                          type="text"
                          className="admin-input"
                          value={car.photoUrl || ""}
                          onChange={(e) => handlePhotoUpdate(car.id, e.target.value)}
                          placeholder="Paste image URL..."
                        />
                        <label className="admin-upload-btn" style={{ cursor: "pointer" }}>
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleUploadFile(car.id, f);
                            }}
                          />
                        </label>
                      </div>
                    )}

                    <div className="vault-card-actions">
                      <button
                        type="button"
                        className="btn-vault-add"
                        disabled={rem <= 0}
                        onClick={() => handleAddToCart(car)}
                      >
                        {rem > 0 ? "+ Add to Cart" : "Sold Out"}
                      </button>
                      <button
                        type="button"
                        className="btn-vault-inspect"
                        onClick={() => {
                          setSpotlightId(car.id);
                          document
                            .getElementById("top")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        Stage ↑
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="vault-footer-bar">
          <span style={{ fontSize: "0.78rem", color: "#a1a1aa" }}>
            DoW x Zman Diecast Garage · {cars.length} Listings ({totalUnits} Units)
          </span>
          {!isFiltering && filteredVault.length > 16 && (
            <button
              type="button"
              className="btn-show-all"
              onClick={() => setShowAll((s) => !s)}
            >
              {showAll
                ? "Collapse Vault ↑"
                : `View All ${filteredVault.length} Castings →`}
            </button>
          )}
          {isFiltering && (
            <button
              type="button"
              className="btn-show-all"
              onClick={() => {
                setQuery("");
                setActiveTab("ALL");
                setSelectedBrand("All");
                setSelectedLivery("All");
                setInStockOnly(false);
              }}
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Collector Care Strip */}
        <div className="care-grid" id="care">
          <div className="care-tile">
            <span>01 / CONDITION</span>
            <h3>Mint on Card</h3>
            <p>Every casting is inspected before shipping. Blister &amp; card corners protected.</p>
          </div>
          <div className="care-tile">
            <span>02 / PACKAGING</span>
            <h3>Boxed With Care</h3>
            <p>Never shipped in soft poly mailers—always bubble-wrapped in rigid boxes.</p>
          </div>
          <div className="care-tile">
            <span>03 / BANGLADESH DELIVERY</span>
            <h3>Dhaka &amp; Nationwide</h3>
            <p>BDT 80 Inside Dhaka · BDT 150 Outside Dhaka · Free delivery on orders BDT 3,000+.</p>
          </div>
        </div>
      </section>

      {/* ================================================================
          REQUEST A GRAIL / DROP ALERT MODAL
         ================================================================ */}
      {alertModalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setAlertModalOpen(false)}
        >
          <div
            className="signup-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="signup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setAlertModalOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            <p>DoW x Zman · Interactive Garage</p>
            <h2 id="signup-title">Join the drive.</h2>
            {alertSubmitted ? (
              <div style={{ fontSize: "0.88rem", color: "#15803d", fontWeight: 600 }}>
                Got it! We have noted your grail request and will notify you on the next drop.
              </div>
            ) : (
              <>
                <label>
                  WhatsApp or Email
                  <input
                    type="text"
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="017... or you@example.com"
                  />
                </label>
                <label>
                  Looking for a specific casting? (optional)
                  <input
                    type="text"
                    value={alertGrail}
                    onChange={(e) => setAlertGrail(e.target.value)}
                    placeholder="e.g. Nissan Skyline R34 RLC, Ferrari F40"
                  />
                </label>
                <button
                  type="button"
                  className="modal-submit"
                  onClick={() => setAlertSubmitted(true)}
                >
                  Get Drop Alerts
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ================================================================
          SLIDE-OVER BANGLADESH CART & ORDER SLIP DRAWER
         ================================================================ */}
      {cartOpen && (
        <div
          className="cart-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Garage Cart"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div className="cart-drawer">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong
                style={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  fontStyle: "italic",
                  fontSize: "1.4rem",
                  letterSpacing: "0.04em",
                }}
              >
                GARAGE CART ({cartCount})
              </strong>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                style={{
                  background: "#252628",
                  color: "#fff",
                  padding: "0.4rem 0.85rem",
                  borderRadius: "999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                }}
              >
                Close ✕
              </button>
            </div>

            <div
              style={{
                background: "#14171f",
                border: "1px solid rgba(255,255,255,0.09)",
                padding: "0.75rem 0.9rem",
                borderRadius: "1rem",
                fontSize: "0.76rem",
                color: subtotal >= 3000 ? "#4ade80" : "#eda966",
                fontWeight: 600,
              }}
            >
              {subtotal >= 3000
                ? "✓ Free delivery across Bangladesh unlocked!"
                : `Add ${formatBDT(3000 - subtotal)} more to unlock FREE delivery.`}
            </div>

            {cartItems.length === 0 ? (
              <p style={{ color: "#a1a1aa", fontSize: "0.84rem", marginTop: "1rem" }}>
                Your garage cart is empty. Pick a casting from the Interactive Stage or the Full
                Vault to get started.
              </p>
            ) : (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  {cartItems.map(({ car, qty }) => (
                    <div
                      key={car.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "0.75rem",
                        padding: "0.75rem 0.9rem",
                        borderRadius: "1rem",
                        background: "#14171f",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: "0.82rem" }}>{car.name}</div>
                        <div style={{ fontSize: "0.7rem", color: "#a1a1aa" }}>
                          {car.livery} · {formatBDT(car.price)}
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(car.id, -1)}
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            background: "#252628",
                            color: "#fff",
                            fontWeight: 700,
                          }}
                        >
                          −
                        </button>
                        <span style={{ minWidth: "18px", textAlign: "center", fontSize: "0.8rem" }}>
                          {qty}
                        </span>
                        <button
                          type="button"
                          disabled={qty >= car.stock}
                          onClick={() => handleUpdateQty(car.id, 1)}
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            background: "#eda966",
                            color: "#111",
                            fontWeight: 700,
                            opacity: qty >= car.stock ? 0.4 : 1,
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    paddingTop: "0.9rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.55rem",
                    fontSize: "0.8rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#a1a1aa" }}>Delivery Zone</span>
                    <select
                      value={deliveryZone}
                      onChange={(e) => setDeliveryZone(e.target.value as "dhaka" | "outside")}
                      className="vault-select"
                    >
                      <option value="dhaka">Inside Dhaka (BDT 80)</option>
                      <option value="outside">Outside Dhaka (BDT 150)</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#a1a1aa" }}>Subtotal</span>
                    <strong>{formatBDT(subtotal)}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#a1a1aa" }}>Delivery</span>
                    <strong>{shippingFee === 0 ? "FREE" : formatBDT(shippingFee)}</strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "1.05rem",
                      paddingTop: "0.5rem",
                      borderTop: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <span>Total</span>
                    <strong style={{ color: "#eda966" }}>{formatBDT(grandTotal)}</strong>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                  <input
                    type="text"
                    className="vault-search"
                    placeholder="Your Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                  <input
                    type="tel"
                    className="vault-search"
                    placeholder="Phone Number (e.g. 017...)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                  <input
                    type="text"
                    className="vault-search"
                    placeholder="Full Delivery Address"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                  />
                  <select
                    className="vault-select"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="bKash / Nagad">bKash / Nagad</option>
                    <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                  <button
                    type="button"
                    className="btn-vault-add"
                    style={{ padding: "0.85rem", fontSize: "0.85rem", marginTop: "0.25rem" }}
                    onClick={handleGenerateOrder}
                  >
                    Generate Order Slip
                  </button>
                </div>

                {orderSlip && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <textarea
                      readOnly
                      rows={8}
                      value={orderSlip}
                      style={{
                        width: "100%",
                        background: "#020710",
                        color: "#4ade80",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: "0.85rem",
                        padding: "0.75rem",
                        fontSize: "0.7rem",
                        fontFamily: "monospace",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(orderSlip);
                        setCopiedSlip(true);
                      }}
                      style={{
                        background: "#fff",
                        color: "#111",
                        padding: "0.7rem",
                        borderRadius: "999px",
                        fontWeight: 700,
                        fontSize: "0.78rem",
                      }}
                    >
                      {copiedSlip
                        ? "✓ Copied! Paste in WhatsApp / Instagram DM"
                        : "Copy Order Slip for WhatsApp / Instagram"}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
