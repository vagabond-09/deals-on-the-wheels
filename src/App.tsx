// DoW x Zman Diecast Garage — Full 203-Listing Storefront (rename to App.tsx inside src/)
import { useEffect, useMemo, useState } from "react";

type Car = {
  id: number;
  name: string;
  brand: string;
  livery: string;
  collection: string;
  detail: string;
  price: string;
  numericPrice: number;
  stock: number;
  sold: number;
  desktopArt: string;
  mobileArt?: string;
  photoUrl?: string;
};

type CartItem = {
  car: Car;
  qty: number;
};

const INITIAL_CARS: Car[] = [{"id":1,"name":"Acura Integra GSR","brand":"Acura","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,559","numericPrice":1559,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":2,"name":"Armored Batmobile","brand":"Batmobile","livery":"Batman","collection":"POP CULTURE","detail":"Batman \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":3,"name":"Aston Martin V12 Speedster","brand":"Aston Martin","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":4,"name":"Aston Martin Vantage GTE","brand":"Aston Martin","livery":"Black","collection":"CAR CULTURE / PREMIUM","detail":"Black \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":5,"name":"Audi R8 Spyder","brand":"Audi","livery":"Silver","collection":"MAINLINE","detail":"Silver \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":3,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":6,"name":"Audi RS6 Avant","brand":"Audi","livery":"Blue","collection":"CAR CULTURE / PREMIUM","detail":"Blue \u00b7 Mint on card","price":"BDT 1,386","numericPrice":1386,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":7,"name":"Audi RS6 Avant","brand":"Audi","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":8,"name":"Audi RS6 Avant","brand":"Audi","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":9,"name":"Audi S4 Quattro & Fleet flyer","brand":"Audi","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":10,"name":"Automobili Pinninfarina Battista","brand":"Other","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":11,"name":"BMW 507","brand":"BMW","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":12,"name":"BMW M3","brand":"BMW","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":13,"name":"BMW M5","brand":"BMW","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":14,"name":"BMW M5","brand":"BMW","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,386","numericPrice":1386,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":15,"name":"BMW M5","brand":"BMW","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":16,"name":"BRZ & RC F GT3","brand":"Other","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":17,"name":"Batman Forever","brand":"Other","livery":"Batman","collection":"POP CULTURE","detail":"Batman \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":18,"name":"Batmobile","brand":"Batmobile","livery":"Batman","collection":"POP CULTURE","detail":"Batman \u00b7 Mint on card","price":"BDT 346","numericPrice":346,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":19,"name":"Bugatti Bolide","brand":"Bugatti","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":20,"name":"Bugatti Bolide","brand":"Bugatti","livery":"Blue","collection":"CAR CULTURE / PREMIUM","detail":"Blue \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":21,"name":"Bugatti Chiron","brand":"Bugatti","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 346","numericPrice":346,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":22,"name":"Bugatti Veyron","brand":"Bugatti","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,039","numericPrice":1039,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":23,"name":"Bugatti Veyron","brand":"Bugatti","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":2,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":24,"name":"C7 Z06 Convertible","brand":"Other","livery":"Orange","collection":"MAINLINE","detail":"Orange \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":25,"name":"Challanger SRT Demon","brand":"Other","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":26,"name":"Chevrolet Corvette","brand":"Chevrolet","livery":"Barbie","collection":"POP CULTURE","detail":"Barbie \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":27,"name":"Countach & Stratos","brand":"Other","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":28,"name":"Dark Knight","brand":"Other","livery":"Batman","collection":"POP CULTURE","detail":"Batman \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":29,"name":"Dark Knight","brand":"Other","livery":"Batman","collection":"POP CULTURE","detail":"Batman \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":30,"name":"Delorean & Hauler","brand":"Other","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":2,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":31,"name":"Dodge Charger","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":32,"name":"Dodge Charger R/T","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":33,"name":"Dodge Hellcat","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":34,"name":"Dodge Viper","brand":"Dodge","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":35,"name":"Fast & Furious","brand":"Other","livery":"Set of 5","collection":"FAST & FURIOUS","detail":"Set of 5 \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":36,"name":"Fast & Furious","brand":"Other","livery":"Set of 5","collection":"FAST & FURIOUS","detail":"Set of 5 \u00b7 Mint on card","price":"BDT 4,330","numericPrice":4330,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":37,"name":"Ferrari","brand":"Ferrari","livery":"Set of 5","collection":"PACKS & SETS","detail":"Set of 5 \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":2,"sold":1,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":38,"name":"Ferrari","brand":"Ferrari","livery":"Set of 5","collection":"PACKS & SETS","detail":"Set of 5 \u00b7 Mint on card","price":"BDT 2,078","numericPrice":2078,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":39,"name":"Ferrari 365 GTB4 Competizone","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":40,"name":"Ferrari Dino 206 GT","brand":"Ferrari","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":41,"name":"Ferrari Dino 206 GT","brand":"Ferrari","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 779","numericPrice":779,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":42,"name":"Ferrari Dino 206 GT","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 779","numericPrice":779,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":43,"name":"Ferrari F12 Cilindri","brand":"Ferrari","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 650","numericPrice":650,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":44,"name":"Ferrari F2004","brand":"Ferrari","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 650","numericPrice":650,"stock":3,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":45,"name":"Ferrari F40 competizone","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 693","numericPrice":693,"stock":2,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":46,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","detail":"Red \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":47,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","detail":"Red \u00b7 Mint on card","price":"BDT 2,252","numericPrice":2252,"stock":7,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":48,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","detail":"Red \u00b7 Mint on card","price":"BDT 3,464","numericPrice":3464,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":49,"name":"Ferrari Laferrari","brand":"Ferrari","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 650","numericPrice":650,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":50,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":51,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 650","numericPrice":650,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":52,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 346","numericPrice":346,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":53,"name":"Ferrari SF90 Stradale","brand":"Ferrari","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 779","numericPrice":779,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":54,"name":"Ferrari Testarossa","brand":"Ferrari","livery":"Red","collection":"CAR CULTURE / PREMIUM","detail":"Red \u00b7 Mint on card","price":"BDT 2,078","numericPrice":2078,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":55,"name":"Ford F150","brand":"Ford","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":56,"name":"Ford TH","brand":"Ford","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 650","numericPrice":650,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":57,"name":"Formula 1","brand":"Other","livery":"McLaren","collection":"CAR CULTURE / PREMIUM","detail":"McLaren \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":58,"name":"Formula 1","brand":"Other","livery":"Mercedes","collection":"CAR CULTURE / PREMIUM","detail":"Mercedes \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":59,"name":"Formula 1","brand":"Other","livery":"Red Bull","collection":"CAR CULTURE / PREMIUM","detail":"Red Bull \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":60,"name":"Gordon Murray Automotive T33","brand":"Other","livery":"Silver","collection":"MAINLINE","detail":"Silver \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":61,"name":"Greenwood Corvette","brand":"Chevrolet","livery":"RLC","collection":"RLC / COLLECTOR","detail":"RLC \u00b7 Mint on card","price":"BDT 6,062","numericPrice":6062,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":62,"name":"Hauler & Batmobile","brand":"Batmobile","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 2,598","numericPrice":2598,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":63,"name":"Honda Civic","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":64,"name":"Honda Civic","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":65,"name":"Honda Civic Type R","brand":"Honda","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":66,"name":"Honda Civic Type R","brand":"Honda","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":67,"name":"Honda Civic Type R","brand":"Honda","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":68,"name":"Honda Civic eg","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 693","numericPrice":693,"stock":2,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":69,"name":"Honda Civic eg","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":70,"name":"Honda Integra GSR","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 693","numericPrice":693,"stock":2,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":71,"name":"Honda Integra GSR","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":72,"name":"Honda Integra Type R","brand":"Honda","livery":"RLC","collection":"RLC / COLLECTOR","detail":"RLC \u00b7 Mint on card","price":"BDT 11,258","numericPrice":11258,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":73,"name":"Honda NS-X","brand":"Honda","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":74,"name":"Honda NS-X","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,559","numericPrice":1559,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":75,"name":"Honda Prelude","brand":"Honda","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":76,"name":"Honda Prelude","brand":"Honda","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":77,"name":"Honda S2000","brand":"Honda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":78,"name":"Hummer H1","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":79,"name":"Humvee","brand":"Other","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":80,"name":"JDM Set","brand":"Other","livery":"6 cars","collection":"PACKS & SETS","detail":"6 cars \u00b7 Mint on card","price":"BDT 2,598","numericPrice":2598,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":81,"name":"Jaguar XE SV Project 8","brand":"Jaguar","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":82,"name":"Jeep Gladiator","brand":"Other","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":83,"name":"KIA Stinger GT","brand":"Other","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":84,"name":"Koenegsegg Gemera","brand":"Koenigsegg","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":85,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Cyan","collection":"MAINLINE","detail":"Cyan \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":3,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":86,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Orange","collection":"MAINLINE","detail":"Orange \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":87,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Purple","collection":"MAINLINE","detail":"Purple \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":2,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":88,"name":"Koenegsegg Jesko","brand":"Koenigsegg","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":89,"name":"Koenegsigg CC850","brand":"Koenigsegg","livery":"Silver","collection":"CAR CULTURE / PREMIUM","detail":"Silver \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":90,"name":"Lamborghini Aventador","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,212","numericPrice":1212,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":91,"name":"Lamborghini Aventador","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":92,"name":"Lamborghini Centenario Roadster","brand":"Lamborghini","livery":"Lime","collection":"MAINLINE","detail":"Lime \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":5,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":93,"name":"Lamborghini Centenario Roadster","brand":"Lamborghini","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":5,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":94,"name":"Lamborghini Diablo SV","brand":"Lamborghini","livery":"Yellow","collection":"CAR CULTURE / PREMIUM","detail":"Yellow \u00b7 Mint on card","price":"BDT 1,039","numericPrice":1039,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":95,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,039","numericPrice":1039,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":96,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":97,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,212","numericPrice":1212,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":98,"name":"Lamborghini Gallardo","brand":"Lamborghini","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":99,"name":"Lamborghini Huracan Sterrato","brand":"Lamborghini","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":100,"name":"Lamborghini Miura SV","brand":"Lamborghini","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":101,"name":"Lamborghini Miura SV","brand":"Lamborghini","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":102,"name":"Lamborghini Miura SV","brand":"Lamborghini","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 779","numericPrice":779,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":103,"name":"Lamborghini Temerario","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,212","numericPrice":1212,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":104,"name":"Lamborghini Temerario","brand":"Lamborghini","livery":"Green","collection":"CAR CULTURE / PREMIUM","detail":"Green \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":105,"name":"Lamborghini Veneno","brand":"Lamborghini","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":3,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":106,"name":"Land Rover Defender","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":107,"name":"Land Rover Defender 90","brand":"Other","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":108,"name":"Land Rover Defender 90","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,559","numericPrice":1559,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":109,"name":"Land Rover Series II","brand":"Other","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":110,"name":"Lykan Hypersport","brand":"Other","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":111,"name":"Maserati MC20","brand":"Maserati","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":112,"name":"Mazda MX5","brand":"Mazda","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":113,"name":"Mazda MX6","brand":"Mazda","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":114,"name":"Mazda RX-7","brand":"Mazda","livery":"RLC","collection":"RLC / COLLECTOR","detail":"RLC \u00b7 Mint on card","price":"BDT 11,258","numericPrice":11258,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":115,"name":"Mazda RX-7","brand":"Mazda","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":116,"name":"Mazda RX7","brand":"Mazda","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":117,"name":"Mazda RX8","brand":"Mazda","livery":"Police","collection":"MAINLINE","detail":"Police \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":118,"name":"Mazda RX9","brand":"Mazda","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":119,"name":"McLaren 720s","brand":"McLaren","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":120,"name":"McLaren F1","brand":"McLaren","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":121,"name":"McLaren P1","brand":"McLaren","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":122,"name":"McLaren Solus GT","brand":"McLaren","livery":"Orange","collection":"CAR CULTURE / PREMIUM","detail":"Orange \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":123,"name":"McLaren W1","brand":"McLaren","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":124,"name":"Mercedes Benz 190E","brand":"Mercedes","livery":"Silver","collection":"CAR CULTURE / PREMIUM","detail":"Silver \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":125,"name":"Mercedes Benz 300 SEL","brand":"Mercedes","livery":"Black","collection":"CAR CULTURE / PREMIUM","detail":"Black \u00b7 Mint on card","price":"BDT 1,039","numericPrice":1039,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":126,"name":"Mercedes Benz 500 E","brand":"Mercedes","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":127,"name":"Mercedes Benz 500 SEL","brand":"Mercedes","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,559","numericPrice":1559,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":128,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":129,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":130,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":2,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":131,"name":"Mercedes Benz 560 SEC AMG","brand":"Mercedes","livery":"Silver","collection":"MAINLINE","detail":"Silver \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":132,"name":"Mercedes Benz A Class","brand":"Mercedes","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":133,"name":"Mercedes Benz A Class","brand":"Mercedes","livery":"Yellow","collection":"MAINLINE","detail":"Yellow \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":134,"name":"Mercedes Benz AMG GT63 Pro","brand":"Mercedes","livery":"Silver","collection":"CAR CULTURE / PREMIUM","detail":"Silver \u00b7 Mint on card","price":"BDT 1,386","numericPrice":1386,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":135,"name":"Mercedes Benz CLK 63","brand":"Mercedes","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":136,"name":"Mercedes Benz CLK 64","brand":"Mercedes","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":137,"name":"Mercedes Benz G Class","brand":"Mercedes","livery":"Blue","collection":"CAR CULTURE / PREMIUM","detail":"Blue \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":138,"name":"Mercedes Benz SLS AMG","brand":"Mercedes","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":139,"name":"Mitsubishi Eclipse","brand":"Mitsubishi","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":140,"name":"Mitsubishi Lancer Evolution IX","brand":"Mitsubishi","livery":"Gray","collection":"CAR CULTURE / PREMIUM","detail":"Gray \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":141,"name":"Mitsubishi Lancer Evolution IX","brand":"Mitsubishi","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,386","numericPrice":1386,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":142,"name":"Mitsubishi Pajero Evolution","brand":"Mitsubishi","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":143,"name":"Mitsubishi Pajero Evolution","brand":"Mitsubishi","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":144,"name":"Nissan 240z","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 693","numericPrice":693,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":145,"name":"Nissan 350z","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":4,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":146,"name":"Nissan 370z","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":147,"name":"Nissan GT-R R32","brand":"Nissan","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 759","numericPrice":759,"stock":4,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":148,"name":"Nissan GT-R R32","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":149,"name":"Nissan GT-R R33","brand":"Nissan","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 759","numericPrice":759,"stock":2,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":150,"name":"Nissan GT-R R34","brand":"Nissan","livery":"RLC","collection":"RLC / COLLECTOR","detail":"RLC \u00b7 Mint on card","price":"BDT 15,588","numericPrice":15588,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":151,"name":"Nissan GT-R R342","brand":"Nissan","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 759","numericPrice":759,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":152,"name":"Nissan GT-R R35","brand":"Nissan","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 759","numericPrice":759,"stock":4,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":153,"name":"Nissan GT-R R35","brand":"Nissan","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 3,810","numericPrice":3810,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":154,"name":"Nissan Silvia S13","brand":"Nissan","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":155,"name":"Nissan Silvia S15","brand":"Nissan","livery":"Mona Lisa","collection":"MAINLINE","detail":"Mona Lisa \u00b7 Mint on card","price":"BDT 693","numericPrice":693,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":156,"name":"Nissan Silvia S15","brand":"Nissan","livery":"Mona Lisa","collection":"CAR CULTURE / PREMIUM","detail":"Mona Lisa \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":157,"name":"Nissan Skyline R30","brand":"Nissan","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":158,"name":"Nissan Skyline R30","brand":"Nissan","livery":"Purple","collection":"MAINLINE","detail":"Purple \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":159,"name":"Optimus Prime","brand":"Other","livery":"Red","collection":"POP CULTURE","detail":"Red \u00b7 Mint on card","price":"BDT 650","numericPrice":650,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":160,"name":"Pagani Utopia","brand":"Pagani","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":161,"name":"Pontiac Firebird","brand":"Pontiac","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":162,"name":"Porsche 904 Careera GTS","brand":"Porsche","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":163,"name":"Porsche 904 Careera GTS","brand":"Porsche","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":164,"name":"Porsche 906 Careera 6 & carry on","brand":"Porsche","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":165,"name":"Porsche 906 Careera S","brand":"Porsche","livery":"Orange","collection":"MAINLINE","detail":"Orange \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":166,"name":"Porsche 911 Careera RS","brand":"Porsche","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,559","numericPrice":1559,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":167,"name":"Porsche 911 Careera T","brand":"Porsche","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 346","numericPrice":346,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":168,"name":"Porsche 911 Careera T","brand":"Porsche","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":3,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":169,"name":"Porsche 911 Careera T","brand":"Porsche","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":2,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":170,"name":"Porsche 911 GT3 RS","brand":"Porsche","livery":"Pink","collection":"MAINLINE","detail":"Pink \u00b7 Mint on card","price":"BDT 779","numericPrice":779,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":171,"name":"Porsche 911 R","brand":"Porsche","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":172,"name":"Porsche 911 Turbo Cabriolet","brand":"Porsche","livery":"Pink","collection":"MAINLINE","detail":"Pink \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":2,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":173,"name":"Porsche 911 Turbo Cabriolet","brand":"Porsche","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":174,"name":"Porsche 935","brand":"Porsche","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 1,732","numericPrice":1732,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":175,"name":"Porsche 993 GT2","brand":"Porsche","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":176,"name":"Porsche Cayman GT4","brand":"Porsche","livery":"Yellow","collection":"CAR CULTURE / PREMIUM","detail":"Yellow \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":177,"name":"Porsche Cayman GT4","brand":"Porsche","livery":"Yellow","collection":"CAR CULTURE / PREMIUM","detail":"Yellow \u00b7 Mint on card","price":"BDT 1,386","numericPrice":1386,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":178,"name":"Porsche Taycan Turbo S","brand":"Porsche","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":179,"name":"Porsche Taycan Turbo S","brand":"Porsche","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":180,"name":"Rig Storm","brand":"Other","livery":"TH","collection":"MAINLINE","detail":"TH \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":181,"name":"Rogue Hog","brand":"Other","livery":"Spiderman","collection":"POP CULTURE","detail":"Spiderman \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/bf8a1.svg","photoUrl":"","mobileArt":"/assets/c0a0a.svg"},{"id":182,"name":"SRT Viper","brand":"Other","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":183,"name":"Shelby GT500","brand":"Shelby","livery":"White","collection":"MAINLINE","detail":"White \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":184,"name":"Subaru BRZ","brand":"Subaru","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":185,"name":"Tesla Cyberquad","brand":"Tesla","livery":"Black","collection":"MAINLINE","detail":"Black \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/8af9a.svg","photoUrl":"","mobileArt":"/assets/b7324.svg"},{"id":186,"name":"Tesla Cybertruck","brand":"Tesla","livery":"Silver","collection":"MAINLINE","detail":"Silver \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":2,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":187,"name":"Tesla Model S","brand":"Tesla","livery":"Blue","collection":"MAINLINE","detail":"Blue \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":188,"name":"Toyota 2000GT & Supra","brand":"Toyota","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 2,598","numericPrice":2598,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":189,"name":"Toyota Chaser & Supra mk3","brand":"Toyota","livery":"Twin pack","collection":"PACKS & SETS","detail":"Twin pack \u00b7 Mint on card","price":"BDT 2,598","numericPrice":2598,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":190,"name":"Toyota LC FJ43","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,559","numericPrice":1559,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":191,"name":"Toyota Supra mk3","brand":"Toyota","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":192,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Green","collection":"MAINLINE","detail":"Green \u00b7 Mint on card","price":"BDT 759","numericPrice":759,"stock":5,"sold":0,"desktopArt":"/assets/bfe59.svg","photoUrl":""},{"id":193,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":194,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":195,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,039","numericPrice":1039,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":196,"name":"Toyota Supra mk4","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,126","numericPrice":1126,"stock":6,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":197,"name":"Toyota Supra mk4 tooned","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":3,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":198,"name":"Toyota Supra mk5","brand":"Toyota","livery":"Gray","collection":"MAINLINE","detail":"Gray \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":199,"name":"Toyota Supra mk5","brand":"Toyota","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 1,299","numericPrice":1299,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"},{"id":200,"name":"Toyota Van","brand":"Toyota","livery":"Red","collection":"MAINLINE","detail":"Red \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/97d25.svg","photoUrl":""},{"id":201,"name":"Viper GTS","brand":"Other","livery":"Purple","collection":"MAINLINE","detail":"Purple \u00b7 Mint on card","price":"BDT 433","numericPrice":433,"stock":1,"sold":0,"desktopArt":"/assets/b2336.svg","photoUrl":"","mobileArt":"/assets/fbbbc.svg"},{"id":202,"name":"Volkswagen Golf mk7","brand":"Volkswagen","livery":"White","collection":"CAR CULTURE / PREMIUM","detail":"White \u00b7 Mint on card","price":"BDT 1,386","numericPrice":1386,"stock":1,"sold":0,"desktopArt":"/assets/d8d8d.svg","photoUrl":"","mobileArt":"/assets/c24d8.svg"},{"id":203,"name":"Volkswagen Jetta mk3","brand":"Volkswagen","livery":"Fast & Furious","collection":"FAST & FURIOUS","detail":"Fast & Furious \u00b7 Mint on card","price":"BDT 866","numericPrice":866,"stock":1,"sold":0,"desktopArt":"/assets/fd015.svg","photoUrl":"","mobileArt":"/assets/ea088.svg"}];

const COLLECTIONS = [
  "All models",
  "Mainline",
  "Fast & Furious",
  "Car Culture / Premium",
  "RLC / Collector",
  "Packs & Sets",
  "Pop Culture",
];

function ProductCard({
  car,
  index,
  inCartQty,
  isAdmin,
  onAdd,
  onPhotoChange,
}: {
  car: Car;
  index: number;
  inCartQty: number;
  isAdmin: boolean;
  onAdd: () => void;
  onPhotoChange: (url: string) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const remaining = Math.max(0, car.stock - inCartQty);
  const showRealPhoto = Boolean(car.photoUrl && car.photoUrl.trim() && !imgError);

  useEffect(() => {
    setImgError(false);
  }, [car.photoUrl]);

  return (
    <article className={`product-card card-${(index % 8) + 1}`}>
      <div className="product-visual">
        <span className="product-index">{String(index + 1).padStart(2, "0")} / 1:64</span>
        {showRealPhoto ? (
          <img
            className="car-art"
            src={car.photoUrl}
            alt={`${car.name} (${car.livery})`}
            style={{ objectFit: "cover", width: "100%", height: "100%", borderRadius: "6px" }}
            onError={() => setImgError(true)}
          />
        ) : (
          <>
            <img className="car-art desktop-art" src={car.desktopArt} alt="" />
            {car.mobileArt && <img className="car-art mobile-art" src={car.mobileArt} alt="" />}
          </>
        )}
        <span className="illustration-label">
          {showRealPhoto ? "ACTUAL PHOTO" : "ILLUSTRATION"}
        </span>
      </div>
      <div className="product-copy">
        <p className="eyebrow product-collection">{car.collection}</p>
        <h3>{car.name}</h3>
        <p className="product-detail">{car.detail}</p>
        <div className="price-row">
          <strong>{car.price}</strong>
          <span className="mobile-stock">
            {remaining > 0 ? `${remaining} left` : "Out of stock"}
          </span>
        </div>
        <span className="desktop-stock">
          {remaining > 0 ? `${remaining} available` : "Sold out"}
        </span>

        {isAdmin && (
          <div style={{ marginTop: "8px", marginBottom: "6px" }}>
            <input
              type="text"
              value={car.photoUrl || ""}
              onChange={(e) => onPhotoChange(e.target.value)}
              placeholder="Paste photo URL or /photos/car.jpg"
              style={{
                width: "100%",
                padding: "6px 8px",
                fontSize: "11px",
                background: "#0d1117",
                color: "#f3f4f6",
                border: "1px solid #2d3748",
                borderRadius: "4px",
              }}
            />
          </div>
        )}

        <button
          className="add-button"
          type="button"
          disabled={remaining <= 0}
          style={remaining <= 0 ? { opacity: 0.45, cursor: "not-allowed" } : undefined}
          onClick={onAdd}
        >
          {remaining > 0 ? "+  Add to cart" : "Sold out"}
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [cars, setCars] = useState<Car[]>(() => {
    try {
      const saved = localStorage.getItem("dow_zman_figma_photos_v1");
      if (saved) {
        const photoMap: Record<number, string> = JSON.parse(saved);
        return INITIAL_CARS.map((c) => ({
          ...c,
          photoUrl: photoMap[c.id] ?? c.photoUrl ?? "",
        }));
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CARS;
  });

  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState<"dhaka" | "outside">("dhaka");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bKash / Nagad");
  const [orderSlip, setOrderSlip] = useState("");

  const [query, setQuery] = useState("");
  const [activeCollection, setActiveCollection] = useState("All models");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedColor, setSelectedColor] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"name-asc" | "price-asc" | "price-desc">("name-asc");
  const [showAll, setShowAll] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const isAdmin = useMemo(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("admin") === "1";
  }, []);

  const brands = useMemo(() => {
    const set = new Set(cars.map((c) => c.brand).filter(Boolean));
    return ["All", ...Array.from(set).sort()];
  }, [cars]);

  const colors = useMemo(() => {
    const set = new Set(cars.map((c) => c.livery).filter(Boolean));
    return ["All", ...Array.from(set).sort()];
  }, [cars]);

  const filteredCars = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const list = cars.filter((car) => {
      const matchesQuery =
        !normalized ||
        `${car.name} ${car.brand} ${car.collection} ${car.detail}`
          .toLowerCase()
          .includes(normalized);
      const matchesCollection =
        activeCollection === "All models" ||
        car.collection.toLowerCase().includes(activeCollection.toLowerCase());
      const matchesBrand = selectedBrand === "All" || car.brand === selectedBrand;
      const matchesColor = selectedColor === "All" || car.livery === selectedColor;
      const matchesStock = !inStockOnly || car.stock > 0;
      return matchesQuery && matchesCollection && matchesBrand && matchesColor && matchesStock;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.numericPrice - b.numericPrice;
      if (sortBy === "price-desc") return b.numericPrice - a.numericPrice;
      return a.name.localeCompare(b.name);
    });
  }, [cars, query, activeCollection, selectedBrand, selectedColor, inStockOnly, sortBy]);

  const isFiltering =
    query.trim() !== "" ||
    activeCollection !== "All models" ||
    selectedBrand !== "All" ||
    selectedColor !== "All" ||
    inStockOnly;

  const displayedCars = showAll || isFiltering ? filteredCars : filteredCars.slice(0, 12);

  const totalUnitsAvailable = useMemo(
    () => cars.reduce((sum, c) => sum + c.stock, 0),
    [cars]
  );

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
    () => cartItems.reduce((sum, item) => sum + item.car.numericPrice * item.qty, 0),
    [cartItems]
  );

  const shippingFee = subtotal === 0 || subtotal >= 3000 ? 0 : deliveryZone === "dhaka" ? 80 : 150;
  const grandTotal = subtotal + shippingFee;

  const handleAddToCart = (car: Car) => {
    setCart((prev) => {
      const current = prev[car.id] || 0;
      if (current >= car.stock) return prev;
      return { ...prev, [car.id]: current + 1 };
    });
  };

  const handleUpdateQty = (carId: number, delta: number) => {
    setCart((prev) => {
      const car = cars.find((c) => c.id === carId);
      if (!car) return prev;
      const next = (prev[carId] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[carId];
        return copy;
      }
      return { ...prev, [carId]: Math.min(car.stock, next) };
    });
  };

  const handlePhotoChange = (carId: number, url: string) => {
    setCars((prev) => {
      const updated = prev.map((c) => (c.id === carId ? { ...c, photoUrl: url } : c));
      const photoMap: Record<number, string> = {};
      updated.forEach((c) => {
        if (c.photoUrl && c.photoUrl.trim()) photoMap[c.id] = c.photoUrl.trim();
      });
      try {
        localStorage.setItem("dow_zman_figma_photos_v1", JSON.stringify(photoMap));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleGenerateOrder = () => {
    if (!cartItems.length) return;
    const lines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.car.name} (${item.car.livery}) x${item.qty} — BDT ${(
          item.car.numericPrice * item.qty
        ).toLocaleString()}`
    );
    const slip = [
      "DoW x Zman Diecast Garage — Order Request",
      "----------------------------------------",
      ...lines,
      "----------------------------------------",
      `Subtotal: BDT ${subtotal.toLocaleString()}`,
      `Delivery (${deliveryZone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}): ${
        shippingFee === 0 ? "FREE" : `BDT ${shippingFee}`
      }`,
      `Total: BDT ${grandTotal.toLocaleString()}`,
      `Payment: ${paymentMethod}`,
      customerName ? `Name: ${customerName}` : "",
      customerPhone ? `Phone: ${customerPhone}` : "",
      customerAddress ? `Address: ${customerAddress}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setOrderSlip(slip);
  };

  const cycleSort = () => {
    setSortBy((prev) =>
      prev === "name-asc" ? "price-asc" : prev === "price-asc" ? "price-desc" : "name-asc"
    );
  };

  const sortLabelDesktop =
    sortBy === "name-asc"
      ? "Sort: Name A–Z  ↓"
      : sortBy === "price-asc"
      ? "Sort: Price Low–High  ↑"
      : "Sort: Price High–Low  ↓";

  const sortLabelMobile =
    sortBy === "name-asc"
      ? "Sort: A–Z  ↓"
      : sortBy === "price-asc"
      ? "Sort: Low–High"
      : "Sort: High–Low";

  return (
    <main id="top" className="site-shell">
      <div className="announcement">
        <span className="desktop-only">
          MINT ON CARD. BOXED WITH CARE. SHIPPED ACROSS BANGLADESH.
        </span>
        <span className="mobile-only">
          BOXED WITH CARE&nbsp;&nbsp;/&nbsp;&nbsp;SHIPPED ACROSS BANGLADESH
        </span>
        <span className="delivery-note">Free delivery on orders BDT 3,000+</span>
      </div>

      <header className="site-header page-pad">
        <div className="brand">
          <strong>DoW x Zman</strong>
          <span>D I E C A S T&nbsp;&nbsp;G A R A G E</span>
        </div>
        <nav aria-label="Primary navigation">
          <a href="#collection">Shop all</a>
          <a href="#care">Our collections</a>
        </nav>
        <label className="search">
          <img src="/assets/4003b.svg" alt="" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search model, automaker or series"
            aria-label="Search catalog"
          />
        </label>
        <button className="cart-button" type="button" onClick={() => setCartOpen(true)}>
          Cart ({cartCount})
        </button>
      </header>

      {isAdmin && (
        <div
          className="page-pad"
          style={{
            background: "#1c1917",
            borderBottom: "1px solid #ea580c",
            paddingTop: "10px",
            paddingBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "12px",
            color: "#fed7aa",
          }}
        >
          <span>
            <strong>Seller Photo Mode Active:</strong> Paste image URLs directly on any car card
            below.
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
              a.download = "updated_cars.json";
              a.click();
            }}
            style={{
              background: "#ea580c",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Export Updated JSON
          </button>
        </div>
      )}

      <section className="hero page-pad">
        <div className="hero-copy">
          <p className="eyebrow">THE 1:64 COLLECTOR’S GARAGE</p>
          <h1>
            SMALL SCALE.
            <br />
            SERIOUS OBSESSION.
          </h1>
          <p className="desktop-only">
            Rare castings, Fast &amp; Furious icons and RLC grails.
            <br />
            Find the next piece of your collection.
          </p>
          <p className="mobile-only">Rare castings. Iconic liveries. Your next grail.</p>
        </div>
        <div className="hero-illustration">
          <strong>1:64</strong>
          <span className="garage-code">THE GARAGE / 001</span>
          <img src="/assets/25ab3.svg" alt="" />
          <span className="scale-label">SCALE / NOT A PRODUCT PHOTO</span>
        </div>
      </section>

      <div className="collection-tabs page-pad" aria-label="Collections">
        {COLLECTIONS.map((collection) => (
          <button
            key={collection}
            className={activeCollection === collection ? "active" : ""}
            type="button"
            onClick={() => setActiveCollection(collection)}
          >
            {collection}
          </button>
        ))}
      </div>

      <section id="collection" className="catalog page-pad">
        <div className="catalog-heading">
          <h2>THE COLLECTION</h2>
          <span>
            {cars.length} listings <i>/</i> {totalUnitsAvailable} available cars
          </span>
        </div>
        <div className="catalog-controls">
          <select
            aria-label="Filter by automaker"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            style={{
              background: "transparent",
              color: "inherit",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: "4px",
              padding: "6px 10px",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            {brands.map((b) => (
              <option key={b} value={b} style={{ background: "#14181f", color: "#fff" }}>
                {b === "All" ? "Automaker: All" : b}
              </option>
            ))}
          </select>

          <select
            className="desktop-only"
            aria-label="Filter by color or livery"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            style={{
              background: "transparent",
              color: "inherit",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: "4px",
              padding: "6px 10px",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            {colors.map((c) => (
              <option key={c} value={c} style={{ background: "#14181f", color: "#fff" }}>
                {c === "All" ? "Color / Livery: All" : c}
              </option>
            ))}
          </select>

          <button
            className="desktop-only"
            type="button"
            onClick={() => setInStockOnly((prev) => !prev)}
            style={
              inStockOnly
                ? { borderColor: "#ea580c", color: "#fb923c" }
                : undefined
            }
          >
            {inStockOnly ? "✓ In stock only" : "In stock only"}
          </button>

          <button
            className="mobile-only"
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
          >
            Filters&nbsp;&nbsp;{mobileFiltersOpen ? "−" : "+"}
          </button>

          <p>Illustrations shown · product photos pending</p>

          <button className="sort" type="button" onClick={cycleSort}>
            <span className="desktop-only">{sortLabelDesktop}</span>
            <span className="mobile-only">{sortLabelMobile}</span>
          </button>
        </div>

        {mobileFiltersOpen && (
          <div
            className="mobile-only"
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "14px",
            }}
          >
            <select
              aria-label="Mobile filter by color"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              style={{
                background: "#14181f",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: "4px",
                padding: "6px 10px",
                fontSize: "12px",
              }}
            >
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "Color: All" : c}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setInStockOnly((prev) => !prev)}
              style={{
                background: inStockOnly ? "#ea580c" : "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: "4px",
                padding: "6px 10px",
                fontSize: "12px",
              }}
            >
              {inStockOnly ? "✓ In stock only" : "In stock only"}
            </button>
          </div>
        )}

        <div className="product-grid">
          {displayedCars.length ? (
            displayedCars.map((car) => (
              <ProductCard
                key={car.id}
                car={car}
                index={cars.findIndex((c) => c.id === car.id)}
                inCartQty={cart[car.id] || 0}
                isAdmin={isAdmin}
                onAdd={() => handleAddToCart(car)}
                onPhotoChange={(url) => handlePhotoChange(car.id, url)}
              />
            ))
          ) : (
            <p className="no-results">No castings found. Try another search or clear filters.</p>
          )}
        </div>

        <div className="catalog-footer">
          <span className="desktop-only">
            Showing {displayedCars.length} of {filteredCars.length} listings
          </span>
          {!isFiltering && filteredCars.length > 12 && (
            <button type="button" onClick={() => setShowAll((prev) => !prev)}>
              {showAll
                ? "Show fewer models  ↑"
                : `View all ${filteredCars.length} models  →`}
            </button>
          )}
          {isFiltering && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCollection("All models");
                setSelectedBrand("All");
                setSelectedColor("All");
                setInStockOnly(false);
              }}
            >
              Reset all filters
            </button>
          )}
        </div>
      </section>

      <section id="care" className="collector-care page-pad">
        <div className="mobile-care">
          <p className="eyebrow">COLLECTOR CARE</p>
          <h2>Small cars. Carefully packed.</h2>
          <p>
            Mint on card · Protector-safe boxed shipping
            <br />
            Nationwide delivery across Bangladesh
            <br />
            Free delivery on orders BDT 3,000+
          </p>
        </div>
        <div className="desktop-care">
          <div>
            <p className="eyebrow">01 / CONDITION</p>
            <h3>Mint on card</h3>
            <p>Collector condition, clearly stated.</p>
          </div>
          <div>
            <p className="eyebrow">02 / PACKAGING</p>
            <h3>Protected for the journey</h3>
            <p>Boxed shipping. Protector-safe packaging.</p>
          </div>
          <div>
            <p className="eyebrow">03 / DELIVERY</p>
            <h3>Across Bangladesh</h3>
            <p>Free delivery on orders BDT 3,000+.</p>
          </div>
        </div>
      </section>

      <footer className="footer page-pad">
        <div>
          <strong>DoW x Zman Diecast Garage</strong>
          <p>1:64 collector vault / Bangladesh</p>
        </div>
        <div className="footer-right">
          <span>{cars.length} listings. One collecting obsession.</span>
          <a href="#top">BACK TO THE GARAGE&nbsp;&nbsp;↑</a>
        </div>
      </footer>

      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            zIndex: 1000,
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              background: "#12161d",
              color: "#f3f4f6",
              height: "100%",
              overflowY: "auto",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: "18px", letterSpacing: "0.04em" }}>
                YOUR GARAGE CART ({cartCount})
              </strong>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Close ✕
              </button>
            </div>

            <div
              style={{
                background: "#1a202c",
                padding: "10px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                color: subtotal >= 3000 ? "#4ade80" : "#fb923c",
              }}
            >
              {subtotal >= 3000
                ? "✓ You unlocked FREE delivery across Bangladesh!"
                : `Add BDT ${(3000 - subtotal).toLocaleString()} more for FREE delivery.`}
            </div>

            {cartItems.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: "14px", marginTop: "20px" }}>
                Your cart is empty. Add some 1:64 castings from the collection!
              </p>
            ) : (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {cartItems.map(({ car, qty }) => (
                    <div
                      key={car.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px",
                        background: "#181d26",
                        borderRadius: "6px",
                        gap: "10px",
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: "13px" }}>{car.name}</div>
                        <div style={{ fontSize: "11px", color: "#9ca3af" }}>
                          {car.livery} · {car.price} each
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(car.id, -1)}
                          style={{
                            width: "26px",
                            height: "26px",
                            background: "#262e3d",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          −
                        </button>
                        <span style={{ minWidth: "18px", textAlign: "center", fontSize: "13px" }}>
                          {qty}
                        </span>
                        <button
                          type="button"
                          disabled={qty >= car.stock}
                          onClick={() => handleUpdateQty(car.id, 1)}
                          style={{
                            width: "26px",
                            height: "26px",
                            background: "#262e3d",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                            cursor: qty >= car.stock ? "not-allowed" : "pointer",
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
                    paddingTop: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontSize: "13px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Delivery Zone:</span>
                    <select
                      value={deliveryZone}
                      onChange={(e) => setDeliveryZone(e.target.value as "dhaka" | "outside")}
                      style={{
                        background: "#1a202c",
                        color: "#fff",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: "4px",
                        padding: "4px 8px",
                      }}
                    >
                      <option value="dhaka">Inside Dhaka (BDT 80)</option>
                      <option value="outside">Outside Dhaka (BDT 150)</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Subtotal</span>
                    <strong>BDT {subtotal.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Delivery</span>
                    <strong>{shippingFee === 0 ? "FREE" : `BDT ${shippingFee}`}</strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "16px",
                      paddingTop: "6px",
                      borderTop: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <span>Total</span>
                    <strong style={{ color: "#fb923c" }}>BDT {grandTotal.toLocaleString()}</strong>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      background: "#1a202c",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontSize: "13px",
                    }}
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number (e.g. 017...)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      background: "#1a202c",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontSize: "13px",
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Full Delivery Address"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      background: "#1a202c",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontSize: "13px",
                    }}
                  />
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      background: "#1a202c",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontSize: "13px",
                    }}
                  >
                    <option value="bKash / Nagad">bKash / Nagad</option>
                    <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                  <button
                    type="button"
                    className="add-button"
                    onClick={handleGenerateOrder}
                    style={{ marginTop: "4px" }}
                  >
                    Generate Order Slip
                  </button>
                </div>

                {orderSlip && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <textarea
                      readOnly
                      rows={8}
                      value={orderSlip}
                      style={{
                        width: "100%",
                        background: "#0b0e14",
                        color: "#4ade80",
                        border: "1px solid #2d3748",
                        borderRadius: "6px",
                        padding: "10px",
                        fontSize: "11px",
                        fontFamily: "monospace",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => navigator.clipboard?.writeText(orderSlip)}
                      style={{
                        background: "#2563eb",
                        color: "#fff",
                        border: "none",
                        padding: "8px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      Copy Order Slip for WhatsApp / Instagram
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
