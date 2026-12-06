"use strict";

const practice = [
  ["Dzień dobry", "Wchodzisz rano do szkoły. Przywitaj nauczyciela.", "Dobry wieczór", "Do widzenia"],
  ["Dziękuję", "Znajoma pokazuje Ci drogę. Podziękuj jej.", "Proszę wolniej", "Mam na imię…"],
  ["Proszę", "Ćwicz uprzejmy zwrot, którym możesz uzupełnić prośbę.", "Dziękuję", "Dzień dobry"],
  ["Przepraszam", "Chcesz zwrócić czyjąś uwagę w uprzejmy sposób.", "Dobranoc", "Jestem z Polski"],
  ["Mam na imię…", "Przedstaw się imieniem fikcyjnej postaci.", "Ile to kosztuje?", "Lubię muzykę"],
  ["Ile to kosztuje?", "Wskaż produkt na targu i zapytaj o cenę.", "Gdzie jest stacja?", "Czy możesz mi pomóc?"],
  ["Poproszę wodę", "Przy stole poproś o wodę.", "Smacznego", "Do zobaczenia"],
  ["Gdzie jest stacja?", "Na spacerze zgubiliście drogę do stacji. Zapytaj przechodnia.", "Ile to kosztuje?", "Gdzie jest toaleta?"],
  ["Proszę wolniej", "Ktoś mówi za szybko. Poproś o wolniejsze tempo.", "Dziękuję", "Dobry wieczór"],
  ["Nie rozumiem", "Nie rozumiesz instrukcji w muzeum. Powiedz o tym.", "Dzień dobry", "Lubię muzykę"],
  ["Czy możesz mi pomóc?", "Potrzebujesz pomocy z mapą. Zwróć się do znajomego.", "Jestem z Polski", "Poproszę wodę"],
  ["Gdzie jest toaleta?", "W nowej szkole zapytaj o toaletę.", "Gdzie jest stacja?", "Ile to kosztuje?"],
  ["Lubię muzykę", "Opowiedz klasie partnerskiej o zainteresowaniu bohatera.", "Proszę wolniej", "Nie rozumiem"],
  ["Miło Cię poznać", "Spotykasz osobę z klasy partnerskiej po raz pierwszy.", "Poproszę wodę", "Do zobaczenia"],
  ["Do zobaczenia", "Po miesiącu żegnasz znajomych. Powiedz im, że się jeszcze zobaczycie.", "Dzień dobry", "Mam na imię…"]
];

const countries = {
pl: {
  name:"Polska", flag:"🇵🇱", person:"Kuba", role:"Polak z Krakowa", city:"Kraków", lang:"pl-PL",
  intro:"Interesuję się muzyką i lubię pokazywać przyjaciołom miasto znad Wisły.",
  dish:"Pierogi z cebulką", menu:["Twarożek ze szczypiorkiem i chlebem","Żurek i pierogi","Kanapki z warzywami"],
  sources:[["UNESCO — historyczne centrum Krakowa","https://whc.unesco.org/en/list/29"],["Polska Organizacja Turystyczna — miejsca w Polsce","https://www.poland.travel/en/visit-poland/"]],
  words:"Dzień dobry|Dziękuję|Proszę|Przepraszam|Mam na imię…|Ile to kosztuje?|Poproszę wodę|Gdzie jest stacja?|Proszę wolniej.|Nie rozumiem.|Czy możesz mi pomóc?|Gdzie jest toaleta?|Lubię muzykę.|Miło Cię poznać.|Do zobaczenia!",
  facts:`
Miasto nad Wisłą|Kraków leży nad Wisłą. To najdłuższa rzeka Polski i przepływa też przez Warszawę.|Nad którą rzeką leży Kraków?|Wisłą|Odrą|Wartą
Wawel|Na Wawelu w Krakowie znajduje się dawny zamek królewski. W pobliskiej katedrze odbywały się koronacje.|W jakim mieście znajduje się Wawel?|W Krakowie|W Gdańsku|W Toruniu
Rynek i Sukiennice|Budynek Sukiennic stoi na Rynku Głównym w Krakowie. Jego nazwa przypomina o handlu suknem, czyli tkaniną.|Czym historycznie handlowano w Sukiennicach?|Tkaniną|Solą|Książkami
Niepodległość|11 listopada 1918 roku to symboliczna data odzyskania przez Polskę niepodległości po okresie zaborów.|W którym roku Polska odzyskała niepodległość po zaborach?|1918|1939|1989
Mikołaj Kopernik|Kopernik urodził się w Toruniu. Opisał model, w którym Ziemia i inne planety krążą wokół Słońca.|W jakim mieście urodził się Kopernik?|W Toruniu|W Lublinie|W Poznaniu
Gdańskie wybrzeże|Gdańsk leży nad Zatoką Gdańską, która należy do Morza Bałtyckiego. Żuraw nad Motławą służył dawniej jako dźwig portowy.|Z którym morzem związany jest Gdańsk?|Z Bałtykiem|Z Adriatykiem|Z Morzem Czarnym
Pierogi|Pierogi powstają z kawałków ciasta sklejonych wokół nadzienia. Nadzienie bywa słone, na przykład ziemniaczano-twarogowe, albo słodkie, na przykład jagodowe.|Co decyduje o smaku pierogów?|Nadzienie|Kolor talerza|Rodzaj kubka
Sól w Wieliczce|Wieliczka jest znana z kopalni soli. Pod ziemią zobaczysz komory i rzeźby wykonane z soli kamiennej.|Co wydobywano w Wieliczce?|Sól|Węgiel|Ropę
Warszawskie Stare Miasto|Duża część Starego Miasta w Warszawie została zniszczona w czasie II wojny światowej i później odbudowana.|Co wydarzyło się po zniszczeniu warszawskiej Starówki?|Odbudowano ją|Przeniesiono ją do innego miasta|Zamieniono ją w port
Tatry|Tatry leżą na granicy Polski i Słowacji. Zakopane może być punktem wyjścia do poznawania polskiej części tych gór.|Z którym państwem Polska dzieli Tatry?|Ze Słowacją|Z Litwą|Ze Szwecją
Maria Skłodowska-Curie|Urodziła się w Warszawie. Otrzymała Nagrody Nobla w dwóch dziedzinach: fizyce i chemii.|W jakich dziedzinach zdobyła Nagrody Nobla?|Fizyka i chemia|Literatura i pokój|Medycyna i ekonomia
Puszcza Białowieska|Puszcza Białowieska leży po obu stronach granicy polsko-białoruskiej i jest ostoją żubrów.|Które zwierzę kojarzy się z Puszczą Białowieską?|Żubr|Renifer|Wielbłąd
Żurek|Kwaśny smak żurku pochodzi od zakwasu. Tradycyjnie robi się go z mąki żytniej.|Co nadaje żurkowi kwaśny smak?|Zakwas|Czekolada|Olej
Fryderyk Chopin|Chopin urodził się w Żelazowej Woli. Komponował przede wszystkim na fortepian, a część jego utworów nawiązuje do polskich tańców.|Na jaki instrument komponował przede wszystkim Chopin?|Fortepian|Trąbkę|Akordeon
Solidarność|Strajki w Stoczni Gdańskiej w 1980 roku doprowadziły do porozumień, po których powstał niezależny związek zawodowy Solidarność.|Które miasto było miejscem kluczowych strajków stoczniowych w 1980 roku?|Gdańsk|Kraków|Białystok
`
},
tr: {
  name:"Turcja", flag:"🇹🇷", person:"Deniz", role:"Turek ze Stambułu", city:"Stambuł", lang:"tr-TR",
  intro:"Najchętniej oglądam miasto z pokładu promu i odkrywam nowe miejsca z przyjaciółmi.",
  dish:"Mercimek çorbası z cytryną", menu:["Simit, ser i herbata","Zupa z soczewicy i pieczywo","Pide z dodatkami i sałatka"],
  sources:[["UNESCO — historyczne dzielnice Stambułu","https://whc.unesco.org/en/list/356/"],["UNESCO — Göreme i Kapadocja","https://whc.unesco.org/en/list/357/"],["GoTürkiye — przewodnik po kraju","https://goturkiye.com/"]],
  words:"Günaydın|Teşekkür ederim|Lütfen|Affedersiniz|Benim adım…|Bu ne kadar?|Su alabilir miyim?|İstasyon nerede?|Daha yavaş, lütfen.|Anlamıyorum.|Bana yardım edebilir misin?|Tuvalet nerede?|Müziği seviyorum.|Tanıştığımıza memnun oldum.|Görüşürüz!",
  facts:`
Dwa brzegi Stambułu|Stambuł rozciąga się po obu stronach Bosforu. Promem można przepłynąć między europejską a azjatycką częścią miasta.|Jaka cieśnina dzieli Stambuł?|Bosfor|Gibraltar|La Manche
Stolica|Stambuł to wielkie miasto, ale stolicą Turcji jest Ankara. To w Ankarze mieści się parlament.|Jaka jest stolica Turcji?|Ankara|Stambuł|Izmir
Hagia Sophia|Hagia Sophia w Stambule powstała jako kościół w Cesarstwie Bizantyjskim. Jej wielka kopuła jest charakterystyczna dla panoramy miasta.|W jakim państwie powstała Hagia Sophia?|W Cesarstwie Bizantyjskim|W Cesarstwie Austriackim|W Królestwie Anglii
Rok 1923|W 1923 roku proklamowano Republikę Turcji. Jej pierwszym prezydentem był Mustafa Kemal Atatürk.|W którym roku proklamowano Republikę Turcji?|1923|1945|1989
Mustafa Kemal Atatürk|Atatürk stoi u początków nowoczesnej Republiki Turcji. W Ankarze znajduje się jego mauzoleum Anıtkabir.|Gdzie znajduje się Anıtkabir?|W Ankarze|W Rzymie|W Atenach
Kapadocja|W Kapadocji znajdziesz stożkowe formacje skalne i wnętrza wykute w miękkiej skale. Jednym z najbardziej znanych miejsc jest Göreme.|Co wyróżnia krajobraz Kapadocji?|Formacje ze skał|Lodowce|Rafy koralowe
Zupa z soczewicy|Mercimek çorbası to zupa z soczewicy. Do podania pasuje cząstka cytryny, którą można wycisnąć nad miską.|Co stanowi podstawę mercimek çorbası?|Soczewica|Oliwki|Ziemniaki
Pałac Topkapı|Pałac Topkapı w Stambule był przez stulecia rezydencją osmańskich sułtanów. Jego kompleks składa się z kolejnych dziedzińców.|Kto mieszkał w pałacu Topkapı?|Osmańscy sułtani|Rzymscy konsulowie|Polscy królowie
Efez|Na obszarze dzisiejszej Turcji leżą ruiny Efezu. W starożytnej Bibliotece Celsusa gromadzono teksty na zwojach.|Jaką funkcję miała Biblioteka Celsusa?|Przechowywanie tekstów|Naprawa statków|Produkcja chleba
Pamukkale|W Pamukkale osady z wody bogatej w minerały utworzyły białe tarasy trawertynowe.|Z czego słynie Pamukkale?|Z białych tarasów|Z czarnych wydm|Z ruchomych lodowców
Orhan Pamuk|Orhan Pamuk jest pisarzem ze Stambułu. W 2006 roku otrzymał literacką Nagrodę Nobla.|Z czego jest znany Orhan Pamuk?|Z literatury|Z lotów kosmicznych|Z piłki nożnej
Herbata|Turecką herbatę często podaje się w małych szklankach, które zwężają się pośrodku.|W czym często podaje się turecką herbatę?|W małej szklance|W wazonie|W talerzu
Simit|Simit to pieczywo w kształcie pierścienia, zwykle posypane sezamem. Można je kupić w piekarniach i na ulicy.|Jaką posypkę często ma simit?|Sezam|Kakao|Ryż
Alfabet|W 1928 roku w Turcji przyjęto alfabet oparty na łacińskim. Zobacz, jak wyróżniają go znaki takie jak ş i ı.|Na którym alfabecie opiera się współczesny alfabet turecki?|Łacińskim|Greckim|Cyrylicy
Wielki Bazar|Kryty Wielki Bazar w Stambule tworzy sieć uliczek pełnych sklepów. Spacer po nim łatwiej zaplanować, zapisując nazwę wejścia.|Jaką funkcję pełni Wielki Bazar?|Handlową|Lotniczą|Szkolną
`
},
it: {
  name:"Włochy", flag:"🇮🇹", person:"Giulia", role:"Włoszka z Neapolu", city:"Neapol", lang:"it-IT",
  intro:"Rysuję budynki i chętnie zabiorę Cię na spacer po ulicach Neapolu.",
  dish:"Pizza margherita", menu:["Cornetto i mleko","Pizza margherita i sałata","Makaron z warzywami"],
  sources:[["Italia.it — pizza neapolitańska","https://www.italia.it/en/campania/naples/things-to-do/pizza"],["UNESCO — Pompeje i Herkulanum","https://whc.unesco.org/en/list/829/"],["UNESCO — historyczne centrum Rzymu","https://whc.unesco.org/en/list/91/"]],
  words:"Buongiorno|Grazie|Per favore|Mi scusi|Mi chiamo…|Quanto costa?|Vorrei dell’acqua.|Dov’è la stazione?|Più lentamente, per favore.|Non capisco.|Mi puoi aiutare?|Dov’è il bagno?|Mi piace la musica.|Piacere di conoscerti.|A presto!",
  facts:`
Neapol|Neapol leży nad Zatoką Neapolitańską. Po drugiej stronie zatoki i na jej obrzeżach można rozpoznać sylwetkę Wezuwiusza.|Jaki wulkan widać w okolicach Neapolu?|Wezuwiusz|Etna|Stromboli
Koloseum|Koloseum w Rzymie to starożytny amfiteatr, czyli budowla z miejscami dla widzów wokół areny.|Czym było Koloseum?|Amfiteatrem|Portem|Biblioteką
Wenecja|Zabytkowa Wenecja leży na wyspach w lagunie. Canal Grande to jej główna droga wodna.|Co wyróżnia komunikację w historycznej Wenecji?|Kanały|Pustynne szlaki|Trasy narciarskie
Zjednoczenie|W 1861 roku ogłoszono powstanie Królestwa Włoch. Proces zjednoczenia trwał dalej, a Rzym przyłączono w 1870 roku.|W którym roku ogłoszono powstanie Królestwa Włoch?|1861|1918|1957
Leonardo da Vinci|Leonardo był artystą i badaczem epoki renesansu. Jednym z jego obrazów jest Mona Lisa.|Kto namalował Monę Lisę?|Leonardo da Vinci|Antonio Vivaldi|Dante Alighieri
Pompeje|Erupcja Wezuwiusza w 79 roku przykryła Pompeje materiałem wulkanicznym. Odkryte ulice pomagają wyobrazić sobie codzienność starożytnego miasta.|Które wydarzenie zasypało Pompeje?|Wybuch Wezuwiusza|Powódź na Tybrze|Trzęsienie ziemi w Pizie
Margherita|Pizzę margheritę rozpoznasz po pomidorach, mozzarelli i bazylii. Neapol jest szczególnie związany z tradycją wypieku pizzy.|Które zioło trafia na margheritę?|Bazylia|Koperek|Mięta
Piza|Krzywa Wieża w Pizie pełni funkcję dzwonnicy. Jej przechył wiąże się z osiadaniem gruntu pod fundamentami.|Jaką funkcję pełni Krzywa Wieża?|Dzwonnicy|Latarni morskiej|Mostu
Florencja|Florencja odegrała ważną rolę w rozwoju renesansu. Kopułę katedry zaprojektował Filippo Brunelleschi.|W jakim mieście zobaczysz kopułę Brunelleschiego?|We Florencji|W Wenecji|W Neapolu
Dolomity|Dolomity leżą w północnych Włoszech. Są częścią Alp i wyróżniają się jasnymi, stromymi ścianami skalnymi.|Do którego pasma należą Dolomity?|Do Alp|Do Pirenejów|Do Karpat
Antonio Vivaldi|Vivaldi był kompozytorem związanym z Wenecją. Cztery pory roku to cykl jego koncertów skrzypcowych.|Na jaki instrument solowy napisano Cztery pory roku Vivaldiego?|Skrzypce|Fortepian|Flet
Sjesta i spacer|Wieczorny spokojny spacer po mieście można nazwać passeggiata. To dobry sposób, by zobaczyć, jak mieszkańcy korzystają z placów i ulic.|Co oznacza passeggiata w tym kontekście?|Spacer|Koncert|Zupę
Makaron i regiony|Makaron ma wiele lokalnych form. Orecchiette, czyli makaron przypominający małe uszy, kojarzy się szczególnie z Apulią.|Z jakim regionem kojarzą się orecchiette?|Apulią|Lombardią|Sycylią
Dante Alighieri|Dante był poetą z Florencji. Boska komedia ukazuje podróż przez piekło, czyściec i raj.|Które dzieło napisał Dante?|Boską komedię|Hamleta|Iliadę
Rzym nad Tybrem|Tyber przepływa przez Rzym. Mosty nad rzeką łączą między innymi centrum miasta z dzielnicą Trastevere.|Jaka rzeka przepływa przez Rzym?|Tyber|Pad|Arno
`
},
de: {
  name:"Niemcy", flag:"🇩🇪", person:"Mila", role:"Niemka z Berlina", city:"Berlin", lang:"de-DE",
  intro:"Lubię jeździć pociągami miejskimi i poznawać historię ukrytą w codziennym krajobrazie Berlina.",
  dish:"Precel z grubą solą", menu:["Bułka, ser i ogórek","Käsespätzle i sałata","Precel, twarożek i warzywa"],
  sources:[["bpb — historia muru berlińskiego","https://www.bpb.de/themen/deutschlandarchiv/340165/the-wall-1961-2021-part-two/"],["UNESCO — Wyspa Muzeów","https://whc.unesco.org/en/list/896/"],["UNESCO — katedra w Kolonii","https://whc.unesco.org/en/list/292/"]],
  words:"Guten Morgen|Danke|Bitte|Entschuldigung|Ich heiße…|Wie viel kostet das?|Ich hätte gern Wasser.|Wo ist der Bahnhof?|Bitte langsamer.|Ich verstehe nicht.|Kannst du mir helfen?|Wo ist die Toilette?|Ich mag Musik.|Schön, dich kennenzulernen.|Bis bald!",
  facts:`
Berlin|Berlin jest stolicą Niemiec i jednocześnie jednym z krajów związkowych. Przez miasto przepływa Sprewa.|Przez które miasto przepływa Sprewa?|Berlin|Kolonię|Monachium
Brama Brandenburska|Brama Brandenburska stoi przy placu Pariser Platz. Na jej szczycie jest kwadryga, czyli rydwan zaprzężony w cztery konie.|Co znajduje się na szczycie bramy?|Kwadryga|Zegar|Dzwonnica
Wyspa Muzeów|Wyspa Muzeów leży w centrum Berlina. Jej kompleks łączy kilka instytucji na wyspie na Sprewie.|W którym mieście jest Wyspa Muzeów?|W Berlinie|W Hamburgu|W Stuttgarcie
Mur berliński|Granicę między Berlinem Wschodnim a Zachodnim otwarto 9 listopada 1989 roku. Mur wcześniej rozdzielał rodziny i ograniczał podróżowanie.|Kiedy otwarto przejścia przez mur berliński?|W 1989 roku|W 1961 roku|W 2004 roku
Ludwig van Beethoven|Beethoven urodził się w Bonn. Melodia z finału jego IX symfonii jest podstawą hymnu Unii Europejskiej.|Gdzie urodził się Beethoven?|W Bonn|W Berlinie|W Dreźnie
Ren|Ren przepływa między innymi przez Kolonię. Jest ważną drogą transportu rzecznego; wzdłuż jego doliny stoją liczne zamki.|Nad jaką rzeką leży Kolonia?|Nad Renem|Nad Dunajem|Nad Sprewą
Precel|Precel ma charakterystyczne skrzyżowane ramiona i często jest posypany grubą solą. W wielu piekarniach znajdziesz wersje z masłem.|Czym często posypuje się precle?|Grubą solą|Brązowym cukrem|Kaszą
Katedra w Kolonii|Katedra w Kolonii jest przykładem gotyku. Ma dwie wysokie wieże, które dominują w panoramie miasta.|W jakim stylu wzniesiono katedrę w Kolonii?|Gotyckim|Barokowym|Secesyjnym
Zamek Neuschwanstein|Neuschwanstein stoi w Bawarii. Zbudowano go w XIX wieku dla króla Ludwika II Bawarskiego.|Gdzie leży Neuschwanstein?|W Bawarii|W Saksonii|W Berlinie
Morze Wattowe|Przy niemieckim wybrzeżu Morza Północnego odpływ odsłania ogromne płaskie przestrzenie błota i piasku.|Co odsłania dno w Morzu Wattowym?|Odpływ|Opad śniegu|Trzęsienie ziemi
Albert Einstein|Einstein urodził się w Ulm. Jego prace nad teorią względności zmieniły fizykę.|Z jaką dziedziną kojarzymy Einsteina?|Z fizyką|Z architekturą|Z teatrem
Kraj związkowy|Niemcy są federacją składającą się z 16 krajów związkowych. Berlin, Hamburg i Brema mają status miast-krajów.|Ile krajów związkowych mają Niemcy?|16|4|50
Käsespätzle|Spätzle to niewielkie kluski. Käsespätzle to ich wersja z serem, często podawana z cebulą.|Jaki dodatek wskazuje „Käse” w nazwie dania?|Ser|Paprykę|Ryż
Bracia Grimm|Jacob i Wilhelm Grimm zebrali i opublikowali wiele baśni. Jedną ze znanych opowieści z ich zbioru jest historia Jasia i Małgosi.|Z czego są znani bracia Grimm?|Ze zbioru baśni|Z budowy kolei|Z wynalezienia fortepianu
Zjednoczenie Niemiec|3 października 1990 roku doszło do zjednoczenia Niemiec. Dziś rocznicę obchodzi się jako Dzień Jedności Niemiec.|Którego dnia obchodzi się Dzień Jedności Niemiec?|3 października|1 maja|24 grudnia
`
},
es: {
  name:"Hiszpania", flag:"🇪🇸", person:"Lucía", role:"Hiszpanka z Walencji", city:"Walencja", lang:"es-ES",
  intro:"W weekendy chodzę na targ i jeżdżę rowerem przez ogród w dawnym korycie rzeki.",
  dish:"Paella walencka", menu:["Tost z pomidorem i oliwą","Paella walencka","Tortilla de patatas i sałata"],
  sources:[["Spain.info — kuchnia hiszpańska","https://www.spain.info/es/descubrir-espana/datos-espana-gastronomia/"],["UNESCO — Alhambra i Generalife","https://whc.unesco.org/en/list/314/"],["UNESCO — dzieła Gaudíego","https://whc.unesco.org/en/list/320/"]],
  words:"Buenos días|Gracias|Por favor|Perdón|Me llamo…|¿Cuánto cuesta?|Quisiera agua, por favor.|¿Dónde está la estación?|Más despacio, por favor.|No entiendo.|¿Me puedes ayudar?|¿Dónde está el baño?|Me gusta la música.|Encantada de conocerte.|¡Hasta pronto!",
  facts:`
Walencja|Na ulicach Walencji możesz zobaczyć napisy po hiszpańsku i po walencku. Niektóre miejsca mają z tego powodu dwie formy nazwy.|Jaki język obok hiszpańskiego spotkasz w Walencji?|Walencki|Niderlandzki|Szwedzki
Sagrada Família|Bazylika Sagrada Família stoi w Barcelonie. Z jej projektem związany był kataloński architekt Antoni Gaudí.|Kto jest najbardziej związany z projektem tej bazyliki?|Antoni Gaudí|Diego Velázquez|Pablo Picasso
Ogród Turii|Jardín del Turia rozciąga się przez Walencję w dawnym korycie rzeki. Dziś można przejechać nim przez miasto rowerem.|Co było wcześniej na obszarze ogrodu?|Koryto rzeki|Lotnisko|Kopalnia
Konstytucja|Hiszpańska konstytucja z 1978 roku jest jednym z najważniejszych momentów przejścia kraju do demokracji po dyktaturze Franco.|Z którego roku pochodzi konstytucja związana z przejściem do demokracji?|1978|1492|2004
Pablo Picasso|Picasso urodził się w Maladze. Jego obraz Guernica powstał w reakcji na bombardowanie baskijskiego miasta podczas wojny domowej.|Które dzieło namalował Picasso?|Guernicę|Słoneczniki|Monę Lisę
Alhambra|Alhambra to zespół pałacowy i obronny w Grenadzie. Jego dziedzińce z wodą i dekoracje wiążą się z historią dynastii Nasrydów.|W jakim mieście leży Alhambra?|W Grenadzie|W Madrycie|W Bilbao
Paella|Tradycyjna paella walencka opiera się na ryżu i może zawierać kurczaka, królika oraz fasolę. Danie pochodzi z regionu Walencji.|Jaki składnik jest podstawą paelli?|Ryż|Makaron|Chleb
Llotja de la Seda|Dawna giełda jedwabiu w Walencji jest przykładem świeckiej architektury gotyckiej. Jej sala ma wysokie skręcone kolumny.|Z jakim towarem wiąże się nazwa budynku?|Z jedwabiem|Z solą|Z porcelaną
Madryt i Prado|W madryckim muzeum Prado znajduje się obraz Las Meninas, czyli Panny dworskie. Autorem jest Diego Velázquez.|Kto namalował Panny dworskie?|Diego Velázquez|Salvador Dalí|Joan Miró
Teide|Teide to wulkan na Teneryfie, jednej z Wysp Kanaryjskich. Jego szczyt jest najwyższym punktem Hiszpanii.|Na której wyspie leży Teide?|Na Teneryfie|Na Majorce|Na Ibizie
Rafael Nadal|Nadal urodził się na Majorce. Szczególne sukcesy zdobywał w tenisie na kortach ziemnych.|Z jakim sportem kojarzymy Nadala?|Z tenisem|Z kolarstwem|Z koszykówką
Fallas|Podczas święta Fallas w Walencji można oglądać wielkie figury. Wiele z nich płonie podczas finałowej cremà.|Co dzieje się z wieloma figurami na koniec święta?|Są spalane|Wędrują pod wodę|Zamienia się je w łodzie
Tortilla de patatas|Hiszpańska tortilla de patatas to omlet z ziemniakami. W różnych domach przygotowuje się go z cebulą albo bez.|Co kryje się pod słowem „patatas”?|Ziemniaki|Papryka|Pomarańcze
Miguel de Cervantes|Cervantes napisał powieść o Don Kichocie, bohaterze, który chce żyć jak rycerze z czytanych książek.|Które dzieło napisał Cervantes?|Don Kichota|Romea i Julię|Boską komedię
Flamenco|Flamenco jest silnie związane z Andaluzją. Występ może łączyć śpiew, grę na gitarze i taniec.|Z którym regionem kojarzy się flamenco?|Z Andaluzją|Z Bawarią|Z Sycylią
`
},
us: {
  name:"Stany Zjednoczone", flag:"🇺🇸", person:"Jordan", role:"Amerykanin z Chicago", city:"Chicago", lang:"en-US",
  intro:"Gram w szkolnej drużynie i robię zdjęcia budynków nad jeziorem Michigan.",
  dish:"Pancakes z borówkami", menu:["Pancakes z borówkami i syropem klonowym","Grilled cheese i zupa pomidorowa","Pieczone bataty i sałatka"],
  sources:[["National Park Service — Statua Wolności","https://www.nps.gov/stli/learn/statue-of-liberty-facts.htm"],["National Park Service — Wielki Kanion","https://www.nps.gov/grca/"],["National Archives — Deklaracja Niepodległości","https://www.archives.gov/founding-docs/declaration"]],
  words:"Good morning|Thank you|Please|Excuse me|My name is…|How much is it?|Could I have some water?|Where is the station?|More slowly, please.|I don’t understand.|Can you help me?|Where is the restroom?|I like music.|Nice to meet you.|See you soon!",
  facts:`
Chicago|Chicago leży nad jeziorem Michigan. Jezioro jest jednym z pięciu Wielkich Jezior Ameryki Północnej.|Nad którym jeziorem leży Chicago?|Michigan|Erie|Ontario
Statua Wolności|Statua Wolności stoi na Liberty Island w Nowym Jorku. Była darem Francji dla Stanów Zjednoczonych.|Który kraj podarował USA Statuę Wolności?|Francja|Włochy|Hiszpania
Rzeka Chicago|W centrum miasta spacer nad rzeką pozwala zobaczyć wysokie budynki z wielu epok. Amerykańskie słowo „downtown” oznacza śródmieście.|Co oznacza „downtown”?|Śródmieście|Strefę rolniczą|Port lotniczy
Deklaracja niepodległości|4 lipca 1776 roku przyjęto Deklarację Niepodległości. Tę datę upamiętnia amerykański Dzień Niepodległości.|Z którego roku pochodzi Deklaracja Niepodległości?|1776|1865|1918
Rosa Parks|W 1955 roku w Montgomery Rosa Parks odmówiła ustąpienia miejsca w autobusie w ramach systemu segregacji. Jej aresztowanie przyczyniło się do bojkotu autobusów.|Z jakim środkiem transportu łączy się ta historia?|Z autobusem|Z samolotem|Z promem
Wielki Kanion|Wielki Kanion leży w Arizonie. Jednym z głównych czynników kształtujących kanion była rzeka Kolorado.|Jaka rzeka płynie przez Wielki Kanion?|Kolorado|Missisipi|Hudson
Pancakes|Amerykańskie pancakes są zwykle grubsze od polskich naleśników. Popularne dodatki to syrop klonowy i borówki.|Który dodatek często podaje się do pancakes?|Syrop klonowy|Musztardę|Cebulę
Golden Gate|Most Golden Gate łączy San Francisco z hrabstwem Marin. To most wiszący, którego jezdnię podtrzymuje system lin.|Jaką konstrukcję ma Golden Gate?|Most wiszący|Most zwodzony|Tunel kolejowy
Waszyngton|Stolicą USA jest Waszyngton w Dystrykcie Kolumbii, zapisywany jako Washington, D.C. To inne miejsce niż stan Waszyngton na zachodzie kraju.|Jaka jest stolica USA?|Waszyngton, D.C.|Nowy Jork|Chicago
Yellowstone|Yellowstone słynie z gejzerów, czyli źródeł wyrzucających okresowo gorącą wodę i parę. Jednym z nich jest Old Faithful.|Co wyrzuca gejzer?|Gorącą wodę i parę|Suchy piasek|Lód
Louis Armstrong|Armstrong był trębaczem i wokalistą. Dorastał w Nowym Orleanie, mieście ważnym dla rozwoju jazzu.|Na jakim instrumencie grał Armstrong?|Na trąbce|Na harfie|Na altówce
Biblioteka publiczna|W wielu amerykańskich bibliotekach oprócz książek znajdziesz wydarzenia dla lokalnej społeczności. Przy szukaniu wydarzenia przyda Ci się słowo „library”.|Co oznacza „library”?|Biblioteka|Księgarnia|Ratusz
Grilled cheese|Grilled cheese to kanapka na gorąco z roztopionym serem. Zupa pomidorowa bywa do niej podawana jako dodatek.|Co jest najważniejszym składnikiem nadzienia?|Ser|Fasola|Jabłko
Katherine Johnson|Katherine Johnson wykonywała dla NASA obliczenia potrzebne do planowania trajektorii lotów kosmicznych.|Dla jakiej instytucji pracowała Katherine Johnson?|NASA|UNESCO|Amtrak
Wielkie Jeziora|Jezioro Michigan leży w całości na terytorium USA. Pozostałe cztery Wielkie Jeziora znajdują się na granicy USA i Kanady.|Które z Wielkich Jezior leży w całości w USA?|Michigan|Ontario|Erie
`
},
gb: {
  name:"Anglia", flag:"🇬🇧", person:"Amelia", role:"Angielka z Londynu", city:"Londyn", lang:"en-GB",
  intro:"Prowadzę szkolny klub czytelniczy i lubię spacery śladem historii Londynu.",
  dish:"Fish and chips z groszkiem", menu:["Owsianka z owocami","Fish and chips i groszek","Pieczony ziemniak z fasolą"],
  sources:[["UNESCO — Stonehenge i Avebury","https://whc.unesco.org/en/list/373/"],["UNESCO — Westminster","https://whc.unesco.org/en/list/426/"],["VisitEngland — przewodnik po Anglii","https://www.visitengland.com/things-to-do"]],
  words:"Good morning|Thank you|Please|Excuse me|My name is…|How much is it?|Could I have some water?|Where is the station?|More slowly, please.|I don’t understand.|Can you help me?|Where is the toilet?|I like music.|Nice to meet you.|See you soon!",
  facts:`
Anglia w Zjednoczonym Królestwie|Anglia jest jedną z czterech części Zjednoczonego Królestwa, obok Szkocji, Walii i Irlandii Północnej.|Która z tych części należy do Zjednoczonego Królestwa?|Anglia|Islandia|Republika Irlandii
Big Ben|Potocznie Big Benem nazywa się zegar lub wieżę w Londynie, ale ta nazwa pierwotnie odnosi się do największego dzwonu w wieży.|Do czego pierwotnie odnosi się nazwa Big Ben?|Do dzwonu|Do mostu|Do pałacu
Tamiza|Tamiza przepływa przez Londyn. Tower Bridge ma dwa środkowe przęsła, które można unieść, by umożliwić przepłynięcie statku.|Nad którą rzeką stoi Tower Bridge?|Tamizą|Severn|Avon
Magna Carta|W 1215 roku angielski król Jan zaakceptował Wielką Kartę Swobód. Dokument stał się symbolem ograniczenia władzy monarchy.|W którym roku wystawiono Magna Carta?|1215|1492|1776
William Shakespeare|Shakespeare urodził się w Stratford-upon-Avon. Hamlet i Makbet należą do jego tragedii.|Które dzieło napisał Shakespeare?|Hamleta|Don Kichota|Boską komedię
Stonehenge|Stonehenge to prehistoryczny monument z wielkich kamieni na równinie Salisbury. Część kamieni ustawiono w kręgu.|Co tworzy charakterystyczny kształt Stonehenge?|Krąg z kamieni|Rząd wież|Kopuła ze szkła
Fish and chips|To ryba smażona w cieście podawana z grubszymi frytkami. W Anglii słowem „chips” nazywa się te frytki.|Co oznacza „chips” w nazwie dania?|Frytki|Kromki chleba|Groszek
Tower of London|Tower of London to historyczna twierdza w Londynie. Przechowuje się w niej klejnoty koronne.|Co przechowuje się w Tower of London?|Klejnoty koronne|Skamieniałości dinozaurów|Zbiór fortepianów
Londyńskie metro|W Londynie metro potocznie nazywa się the Tube. Nazwa nawiązuje do kolistego kształtu głębokich tuneli.|Co oznacza „the Tube” w Londynie?|Metro|Tramwaj|Prom
Lake District|Lake District to pojezierze i obszar górski w północno-zachodniej Anglii. Krajobrazy regionu inspirowały poetę Williama Wordswortha.|Który krajobraz wyróżnia Lake District?|Jeziora i góry|Pustynia i oazy|Rafy i atole
Ada Lovelace|Ada Lovelace opisała sposób wykonywania obliczeń przez projektowaną maszynę analityczną Charlesa Babbage’a. Jej prace są ważne dla historii informatyki.|Z jaką historią wiąże się praca Ady Lovelace?|Informatyki|Żeglarstwa|Kinematografii
Kolejka|W brytyjskim angielskim „queue” to kolejka. To słowo przydaje się w sklepie i na dworcu.|Co znaczy „queue”?|Kolejka|Peron|Bilet
Pieczony ziemniak|Jacket potato piecze się w skórce. Można go podać na przykład z fasolą w sosie pomidorowym.|Czym jest „jacket” w nazwie dania?|Skórką ziemniaka|Papierową torbą|Warstwą sera
Jane Austen|Jane Austen pisała powieści o relacjach i obyczajach. Duma i uprzedzenie to jedna z jej najbardziej znanych książek.|Które dzieło jest powieścią Jane Austen?|Duma i uprzedzenie|Makbet|Oliver Twist
Greenwich|Przez historyczne obserwatorium w Greenwich przebiega linia używana dawniej jako główny punkt odniesienia dla długości geograficznej.|Z czym kojarzy się Greenwich?|Z południkiem zerowym|Z równikiem|Z biegunem północnym
`
},
az: {
  name:"Azerbejdżan · Baku", flag:"🇦🇿", person:"Leyla", role:"Azerbejdżanka z Baku", city:"Baku", lang:"az-AZ",
  intro:"Lubię fotografować zaułki Starego Miasta i spędzać popołudnia na nadmorskim bulwarze.",
  dish:"Plov z suszonymi owocami", menu:["Chleb, ser i herbata","Plov, czyli aromatyczne danie ryżowe","Qutab z ziołami i jogurt"],
  sources:[["UNESCO — Stare Miasto w Baku","https://whc.unesco.org/en/list/958/"],["UNESCO — sztuka naskalna w Gobustanie","https://whc.unesco.org/en/list/1076/"],["Azerbaijan Travel — dziedzictwo kulturowe","https://azerbaijan.travel/azerbaijans-cultural-heritage-on-the-unesco-list"]],
  words:"Sabahınız xeyir|Təşəkkür edirəm|Zəhmət olmasa|Bağışlayın|Mənim adım…|Bu neçəyədir?|Su ala bilərəm?|Stansiya haradadır?|Daha yavaş, zəhmət olmasa.|Başa düşmürəm.|Mənə kömək edə bilərsən?|Tualet haradadır?|Musiqini sevirəm.|Tanış olduğumuza şadam.|Tezliklə görüşərik!",
  facts:`
Baku nad Morzem Kaspijskim|Baku jest stolicą Azerbejdżanu i leży nad Morzem Kaspijskim. Nad wodą rozciąga się promenada.|Nad czym leży Baku?|Nad Morzem Kaspijskim|Nad Morzem Czarnym|Nad Bałtykiem
Baszta Dziewicza|Baszta Dziewicza, po azersku Qız qalası, jest jednym z symboli Baku. Stoi w najstarszej, otoczonej murami części miasta.|Gdzie stoi Baszta Dziewicza w Baku?|Na Starym Mieście|Na lotnisku|Na szczycie lodowca
İçərişəhər|İçərişəhər to nazwa historycznego Starego Miasta w Baku. Po jego uliczkach można spacerować między kamiennymi budowlami.|Co oznacza tu „İçərişəhər”?|Stare Miasto|Pałac sportu|Stację kolejową
Niepodległość|W 1991 roku Azerbejdżan odzyskał niepodległość po okresie przynależności do ZSRR. Wcześniejsza republika istniała od 1918 do 1920 roku.|W którym roku Azerbejdżan odzyskał niepodległość po okresie ZSRR?|1991|1945|2004
Nizami Gandżawi|Nizami, poeta z Gandży, pisał po persku. Do jego najbardziej znanych utworów należy poemat o Lejli i Madżnunie.|Z jakim miastem związany był Nizami?|Z Gandżą|Z Rzymem|Z Chicago
Gobustan|Na skałach Gobustanu zachowały się ryty przedstawiające między innymi ludzi i zwierzęta. To ślady dawnych społeczności znad Morza Kaspijskiego.|Co można zobaczyć w Gobustanie?|Ryte obrazy na skałach|Rzymskie amfiteatry|Mosty wiszące
Plov|Plov to potrawa na bazie ryżu. W różnych odmianach używa się szafranu, mięsa, kasztanów czy suszonych owoców.|Z czego robi się podstawę plovu?|Z ryżu|Z makaronu|Z chleba
Pałac Szyrwanszachów|Pałac Szyrwanszachów stoi w obrębie Starego Miasta w Baku. W jego zespole są także budowle o funkcjach religijnych i grobowych.|Gdzie znajduje się ten pałac?|W Baku|W Ankarze|W Londynie
Flame Towers|Trzy wieże Flame Towers w Baku mają kształt przypominający płomienie i tworzą nowoczesną część panoramy miasta.|Co przypomina kształt Flame Towers?|Płomienie|Żagle w łodzi|Muszle
Wielki Kaukaz|Północ Azerbejdżanu obejmuje obszary Wielkiego Kaukazu. Krajobraz kraju zmienia się od gór po niziny nad Morzem Kaspijskim.|Jak nazywa się pasmo na północy kraju?|Wielki Kaukaz|Karpaty|Alpy
Üzeyir Hacıbəyli|Kompozytor Üzeyir Hacıbəyli połączył lokalne tradycje muzyczne z formą opery. Jednym z jego dzieł jest opera Lejla i Madżnun.|W jakiej dziedzinie tworzył Hacıbəyli?|W muzyce|W lotnictwie|W architekturze
Novruz|Novruz obchodzony jest w okolicach równonocy wiosennej. Do symboli święta należą zielone kiełki, zwane səməni.|Z jaką porą roku wiąże się Novruz?|Z wiosną|Z jesienią|Z zimą
Qutab|Qutab przypomina cienki placek składany na pół. Nadzienie może zawierać zioła, dynię albo mięso.|Jaką formę ma qutab?|Cienki placek składany na pół|Zupa z ryżu|Kruszone ciastko
Mugham|Mugham to azerska tradycja muzyczna oparta między innymi na improwizacji. W wykonaniu mogą uczestniczyć głos oraz instrumenty strunowe i perkusyjne.|Z czym związany jest mugham?|Z muzyką|Z rolnictwem|Z budową mostów
Herbata|W Azerbejdżanie często podaje się herbatę w szklance armudu. Jej zwężony kształt przywodzi na myśl gruszkę.|Co przypomina kształt szklanki armudu?|Gruszkę|Książkę|Kostkę lodu
`
}
};

Object.assign(countries, {
fr: {
  name:"Francja", flag:"🇫🇷", person:"Camille", role:"Francuzka z Lyonu", city:"Lyon", lang:"fr-FR",
  intro:"Interesuję się filmem. Pokażę Ci Lyon, miasto między Rodanem a Saoną.",
  dish:"Bretońska galette z jajkiem", menu:["Tartine z masłem i dżemem","Gryczana galette z jajkiem i sałatą","Ratatouille z pieczywem"],
  sources:[["UNESCO — historyczne centrum Lyonu","https://whc.unesco.org/en/list/872/"],["UNESCO — Pont du Gard","https://whc.unesco.org/en/list/344/"],["France.fr — przewodnik po Francji","https://www.france.fr/"]],
  words:"Bonjour|Merci|S’il vous plaît|Excusez-moi|Je m’appelle…|Combien ça coûte ?|Je voudrais de l’eau.|Où est la gare ?|Plus lentement, s’il vous plaît.|Je ne comprends pas.|Tu peux m’aider ?|Où sont les toilettes ?|J’aime la musique.|Enchantée de te rencontrer.|À bientôt !",
  facts:`
Lyon między rzekami|W Lyonie Saona wpada do Rodanu. Okolica ich połączenia nosi nazwę Confluence.|Do której rzeki wpada Saona w Lyonie?|Do Rodanu|Do Sekwany|Do Loary
Wieża Eiffla|Wieżę Eiffla zbudowano na paryską wystawę światową w 1889 roku. Stoi po stronie Pola Marsowego, naprzeciwko ogrodów Trocadéro po drugiej stronie Sekwany.|W którym mieście stoi wieża Eiffla?|W Paryżu|W Lyonie|W Marsylii
Przejścia w Lyonie|Traboules to przejścia przez budynki i dziedzińce, które łączą ulice. Znajdziesz je między innymi w historycznej dzielnicy Vieux Lyon.|Czym są traboules?|Przejściami między ulicami|Mostami kolejowymi|Fontannami
Rewolucja francuska|Zdobycie Bastylii 14 lipca 1789 roku stało się jednym z symboli rewolucji francuskiej.|Który rok wiąże się ze zdobyciem Bastylii?|1789|1889|1914
Bracia Lumière|Auguste i Louis Lumière byli związani z Lyonem i wczesnym kinem. Ich krótki film przedstawia robotników wychodzących z fabryki.|Z jaką dziedziną kojarzymy braci Lumière?|Z kinem|Z baletem|Z astronomią
Mont-Saint-Michel|Zabudowania i opactwo Mont-Saint-Michel górują nad zatoką w Normandii, w której regularnie zmienia się poziom wody.|Co zmienia wygląd zatoki wokół Mont-Saint-Michel?|Pływy morskie|Lodowce|Gejzery
Galette bretonne|Bretońska galette to wytrawny placek z mąki gryczanej. W popularnym wariancie w środku są jajko, szynka i ser.|Z jakiej mąki robi się tradycyjną galette bretońską?|Z gryczanej|Z ryżowej|Z kokosowej
Pont du Gard|Pont du Gard jest rzymskim mostem akweduktowym. Stanowił fragment trasy doprowadzającej wodę do starożytnego Nîmes.|Co przenosił akwedukt?|Wodę|Pocztę|Pociągi
Luwr|Paryski Luwr był rezydencją królewską, a dziś jest muzeum. Jego szklana piramida prowadzi do głównego wejścia.|Jaką funkcję ma dziś Luwr?|Muzeum|Stacji metra|Portu
Mont Blanc|Mont Blanc wznosi się w Alpach. Chamonix we Francji leży u podnóża masywu.|W jakim paśmie leży Mont Blanc?|W Alpach|W Pirenejach|W Karpatach
Simone Veil|Simone Veil została w 1979 roku przewodniczącą pierwszego Parlamentu Europejskiego wybranego w wyborach bezpośrednich.|Jakiej instytucji przewodniczyła?|Parlamentowi Europejskiemu|UNESCO|Międzynarodowemu Komitetowi Olimpijskiemu
Rynek pod dachem|Halles to hale handlowe, w których można kupić żywność. W Lyonie jedna z takich hal nosi imię kucharza Paula Bocuse’a.|Co można kupić w halles?|Produkty spożywcze|Bilety lotnicze|Znaczki wyłącznie
Ratatouille|Ratatouille to potrawa z południa Francji. Wśród jej składników znajdują się bakłażan, cukinia i pomidory.|Który składnik pasuje do ratatouille?|Bakłażan|Czekolada|Ryż
Claude Monet|Monet był malarzem związanym z impresjonizmem. Malował lilie wodne w ogrodzie w Giverny.|Co przedstawiały jego obrazy z ogrodu w Giverny?|Lilie wodne|Górskie lodowce|Szarżujące konie
Święto narodowe|Francuskie święto narodowe obchodzi się 14 lipca. Data wiąże się zarówno ze zdobyciem Bastylii, jak i ze Świętem Federacji z 1790 roku.|Którego dnia Francja obchodzi święto narodowe?|14 lipca|11 listopada|1 maja
`
},
gr: {
  name:"Grecja", flag:"🇬🇷", person:"Eleni", role:"Greczynka z Aten", city:"Ateny", lang:"el-GR",
  intro:"Rysuję miasto w szkicowniku i chętnie pokażę Ci, jak dawne Ateny spotykają się z dzisiejszymi.",
  dish:"Musaka z bakłażanem", menu:["Jogurt z miodem i orzechami","Musaka i sałatka","Spanakopita z fetą i szpinakiem"],
  sources:[["UNESCO — Akropol ateński","https://whc.unesco.org/en/list/404/"],["UNESCO — Meteory","https://whc.unesco.org/en/list/455/"],["Visit Greece — przewodnik po Grecji","https://www.visitgreece.gr/"]],
  words:"Καλημέρα|Ευχαριστώ|Παρακαλώ|Συγγνώμη|Με λένε…|Πόσο κοστίζει;|Θα ήθελα λίγο νερό.|Πού είναι ο σταθμός;|Πιο αργά, παρακαλώ.|Δεν καταλαβαίνω.|Μπορείς να με βοηθήσεις;|Πού είναι η τουαλέτα;|Μου αρέσει η μουσική.|Χάρηκα για τη γνωριμία.|Τα λέμε σύντομα!",
  facts:`
Ateny|Ateny są stolicą Grecji. Ich sąsiadem jest Pireus, port połączony z centrum transportem miejskim.|Które miasto jest stolicą Grecji?|Ateny|Saloniki|Patras
Akropol|Akropol to wzgórze w Atenach, na którym stoi Partenon. W starożytności świątynię poświęcono Atenie.|Której bogini poświęcono Partenon?|Atenie|Afrodycie|Artemidzie
Plaka|Plaka to dzielnica położona u stóp Akropolu. Spacer jej uliczkami pozwala przejść od współczesnych sklepików do stanowisk archeologicznych.|Pod jakim wzgórzem leży Plaka?|Pod Akropolem|Pod Olimpem|Pod Etną
Igrzyska w Atenach|Pierwsze nowożytne igrzyska olimpijskie odbyły się w Atenach w 1896 roku. Część zawodów rozgrywano na Stadionie Panateńskim.|W którym roku odbyły się te igrzyska?|1896|1920|2004
Arystoteles|Arystoteles zajmował się między innymi logiką, etyką i przyrodą. W Atenach założył szkołę zwaną Likejonem.|Kto założył Likejon w Atenach?|Arystoteles|Homer|Perykles
Meteory|Klasztory Meteorów zbudowano na wysokich skalnych filarach. Z góry widać nizinne okolice Tesalii.|Na czym stoją klasztory Meteorów?|Na skałach|Na sztucznych wyspach|Na dachach kamienic
Musaka|Najbardziej znana grecka wersja musaki układa warstwy bakłażana i mięsa pod sosem beszamelowym.|Które warzywo jest typowe dla musaki?|Bakłażan|Brokuł|Rzepa
Delfy|W Delfach znajdowało się sanktuarium z wyrocznią Apollina. Przybywano do niej po odpowiedzi na pytania osobiste i dotyczące państw.|Z którym bogiem wiązała się wyrocznia w Delfach?|Z Apollinem|Z Posejdonem|Z Hermesem
Biała Wieża|Biała Wieża stoi nad morzem w Salonikach. Jest jednym z najbardziej rozpoznawalnych zabytków miasta.|Gdzie stoi Biała Wieża?|W Salonikach|W Atenach|W Sparcie
Olimp|Olimp to najwyższy masyw górski Grecji. W greckiej mitologii łączy się go z siedzibą bogów.|Z czym Olimp wiąże się w mitologii?|Z siedzibą bogów|Z narodzinami teatru|Z pałacem Minosa
Maria Callas|Maria Callas była światowej sławy śpiewaczką operową. Urodziła się w Nowym Jorku w greckiej rodzinie i kształciła się również w Atenach.|Z jaką sztuką wiąże się Maria Callas?|Z operą|Z rzeźbą|Z fotografią
Grecki alfabet|Grecki alfabet ma własne litery. Słowo „alfabet” pochodzi od nazw pierwszych dwóch z nich, alfa i beta.|Jak nazywa się druga litera alfabetu greckiego?|Beta|Delta|Omega
Spanakopita|Spanakopita to grecki placek ze szpinakiem w cienkim cieście filo. Nadzienie często zawiera też fetę.|Co tworzy podstawę nadzienia spanakopity?|Szpinak|Soczewica|Jabłka
Nikos Kazantzakis|Kazantzakis pochodził z Krety. Jego powieść Grek Zorba doczekała się znanej adaptacji filmowej.|Które dzieło napisał Kazantzakis?|Greka Zorbę|Odyseję|Makbeta
Kreta|Kreta jest największą wyspą Grecji. Na wyspie, niedaleko Heraklionu, znajdują się pozostałości pałacu w Knossos.|Która grecka wyspa jest największa?|Kreta|Rodos|Santoryn
`
},
ch: {
  name:"Szwajcaria", flag:"🇨🇭", person:"Noah", role:"Szwajcar z Berna", city:"Berno", lang:"de-CH",
  intro:"Lubię podróże koleją. Mieszkam w Bernie i użyję z Tobą standardowego niemieckiego, jednego z języków Szwajcarii.",
  dish:"Fondue serowe z pieczywem", menu:["Birchermüesli z jabłkiem","Rösti z jajkiem i sałatą","Fondue serowe z pieczywem"],
  sources:[["UNESCO — Stare Miasto w Bernie","https://whc.unesco.org/en/list/267/"],["UNESCO — Alpy Szwajcarskie Jungfrau-Aletsch","https://whc.unesco.org/en/list/1037/"],["Switzerland Tourism — przewodnik po kraju","https://www.myswitzerland.com/"]],
  words:"Guten Morgen|Danke|Bitte|Entschuldigung|Ich heisse…|Wie viel kostet das?|Ich hätte gern Wasser.|Wo ist der Bahnhof?|Bitte langsamer.|Ich verstehe nicht.|Kannst du mir helfen?|Wo ist die Toilette?|Ich mag Musik.|Schön, dich kennenzulernen.|Bis bald!",
  facts:`
Berno nad Aare|Historyczne centrum Berna leży w zakolu rzeki Aare. Miasto pełni funkcję siedziby władz federalnych.|Która rzeka opływa Stare Miasto w Bernie?|Aare|Ren|Rodan
Zytglogge|Zytglogge to zabytkowa wieża zegarowa w Bernie. Jej zegar astronomiczny pokazuje także informacje związane z kalendarzem.|Co mieści się w wieży Zytglogge?|Zegar astronomiczny|Most obrotowy|Stacja kolejowa
Cztery języki|Języki narodowe Szwajcarii to niemiecki, francuski, włoski i retoromański. To, który język słyszysz na ulicy, zależy od regionu.|Który język jest jednym z czterech języków narodowych Szwajcarii?|Retoromański|Portugalski|Szwedzki
Państwo federalne|Konstytucja z 1848 roku zapoczątkowała współczesne szwajcarskie państwo federalne. Kraj składa się z kantonów.|Jak nazywają się jednostki federalne Szwajcarii?|Kantony|Województwa|Hrabstwa
Roger Federer|Roger Federer urodził się w Bazylei. Stał się znany na całym świecie dzięki sukcesom w turniejach tenisowych.|Jaki sport uprawiał Federer?|Tenis|Narciarstwo|Kolarstwo
Chillon|Zamek Chillon stoi na skalistym brzegu Jeziora Genewskiego, niedaleko Montreux.|Nad którym jeziorem stoi Chillon?|Nad Jeziorem Genewskim|Nad Jeziorem Bodeńskim|Nad Jeziorem Como
Fondue|Fondue serowe podaje się w garnku na środku stołu. Kawałki pieczywa nadziewa się na widelce i zanurza w roztopionym serze.|Co zanurza się w serowym fondue?|Kawałki pieczywa|Kostki lodu|Całe jabłka
Most Kapliczny|Kapellbrücke w Lucernie jest krytym drewnianym mostem. Przecina rzekę Reuss przy miejscu, gdzie wypływa ona z jeziora.|W którym mieście znajduje się Kapellbrücke?|W Lucernie|W Genewie|W Bernie
Genewa i Czerwony Krzyż|W Genewie powstał w XIX wieku komitet, z którego wywodzi się Międzynarodowy Komitet Czerwonego Krzyża.|Które miasto wiąże się z powstaniem komitetu?|Genewa|Lugano|Berno
Aletsch|Lodowiec Aletsch znajduje się w Alpach Szwajcarskich. Otaczające go góry i lodowce tworzą obszar dziedzictwa UNESCO.|Czym jest Aletsch?|Lodowcem|Jeziorem|Rzeką
Henri Dunant|Dunant był jednym z założycieli ruchu Czerwonego Krzyża. W 1901 roku otrzymał wspólnie z Frédérikiem Passym pierwszą Pokojową Nagrodę Nobla.|Jaką Nagrodę Nobla otrzymał Dunant?|Pokojową|Literacką|W dziedzinie fizyki
Kolej w Alpach|Kolej Retycka prowadzi przez alpejskie przełęcze, wiadukty i tunele. Jej linie Albula i Bernina wpisano na listę UNESCO.|Jakim środkiem transportu poznasz trasę Bernina?|Pociągiem|Promem|Tramwajem wodnym
Rösti|Rösti robi się z tartych ziemniaków usmażonych w formie placka. Można je podać samodzielnie lub jako dodatek.|Z czego robi się rösti?|Z ziemniaków|Z marchwi|Z gruszek
Johanna Spyri|Szwajcarska pisarka Johanna Spyri stworzyła postać Heidi, dziewczynki mieszkającej przez część historii u dziadka w Alpach.|Jak ma na imię bohaterka Spyri?|Heidi|Matylda|Alicja
Matterhorn|Matterhorn to szczyt na granicy Szwajcarii i Włoch. Po szwajcarskiej stronie u jego stóp leży Zermatt.|Przy granicy z jakim krajem leży Matterhorn?|Z Włochami|Z Hiszpanią|Z Monako
`
},
mc: {
  name:"Monako", flag:"🇲🇨", person:"Gabriel", role:"Monakijczyk z Monako", city:"Monako", lang:"fr-MC",
  intro:"Najchętniej spaceruję po wzgórzu nad portem. Pokażę Ci, ile różnych miejsc mieści się w małym księstwie.",
  dish:"Barbagiuan z botwiną i ricottą", menu:["Pieczywo, owoce i jogurt","Barbagiuan i sałatka","Socca z ciecierzycy i warzywa"],
  sources:[["VisitMonaco — oficjalny przewodnik","https://www.visitmonaco.com/en"],["Muzeum Oceanograficzne w Monako","https://musee.oceano.org/"],["Pałac Książęcy w Monako","https://www.palais.mc/"]],
  words:"Bonjour|Merci|S’il vous plaît|Pardon|Je m’appelle…|Combien ça coûte ?|Je voudrais de l’eau.|Où est la gare ?|Plus lentement, s’il vous plaît.|Je ne comprends pas.|Tu peux m’aider ?|Où sont les toilettes ?|J’aime la musique.|Enchanté de te rencontrer.|À bientôt !",
  facts:`
Małe księstwo|Monako leży nad Morzem Śródziemnym. Od strony lądu otacza je Francja.|Z którym państwem Monako graniczy lądem?|Z Francją|Z Włochami|Z Hiszpanią
Skała Monako|Stare Miasto, Monaco-Ville, znajduje się na skalistym cyplu. Mieszkańcy często nazywają go Le Rocher, czyli Skała.|Jak nazywa się Stare Miasto na Skale?|Monaco-Ville|Monte-Carlo|Nicea
Port Hercule|Port Hercule leży w naturalnym zagłębieniu wybrzeża. Z okolic portu dobrze widać wyżej położone Stare Miasto.|Czym jest Port Hercule?|Portem|Tunelem|Katedrą
Grimaldi|Dynastia Grimaldich wiąże początki swoich rządów w Monako z zajęciem twierdzy na Skale w 1297 roku.|Który ród wiąże swoją historię z twierdzą Monako?|Grimaldi|Medyceusze|Jagiellonowie
Grace Kelly|Grace Kelly była amerykańską aktorką, zdobywczynią Oscara. W 1956 roku poślubiła księcia Rainiera III i została księżną Monako.|Z czego Grace Kelly była znana przed ślubem?|Z aktorstwa|Z tenisa|Z badań polarnych
Muzeum Oceanograficzne|Muzeum Oceanograficzne otwarto w 1910 roku z inicjatywy księcia Alberta I. Wznosi się na klifie nad morzem.|Jaki temat jest w centrum jego działalności?|Ocean i życie morskie|Lotnictwo|Kolejnictwo
Barbagiuan|Barbagiuan to smażone ciasto z wytrawnym nadzieniem, często z liści boćwiny i sera. To przekąska kojarzona z księstwem.|Które nadzienie pasuje do barbagiuan?|Boćwina z serem|Czekolada z bananem|Ryż na mleku
Pałac Książęcy|Pałac Książęcy stoi na Skale. Jego początki związane są z istniejącą tam dawniej twierdzą.|Na czym stoi Pałac Książęcy?|Na Skale Monako|Na sztucznej wyspie|W głębi Alp
Monte-Carlo|Monte-Carlo to dzielnica Monako kojarzona z Place du Casino i bogato dekorowanymi budynkami z przełomu XIX i XX wieku.|Czym jest Monte-Carlo w odniesieniu do Monako?|Dzielnicą|Sąsiednim państwem|Wyspą
Ogrody nad wodą|Ogrody Saint-Martin rozciągają się na Skale niedaleko Muzeum Oceanograficznego. Z ich ścieżek widać Morze Śródziemne.|Co widać z ogrodów Saint-Martin?|Morze Śródziemne|Ocean Atlantycki|Jezioro Genewskie
Albert I|Albert I interesował się naukowym badaniem morza. Organizował wyprawy oceanograficzne, które poznawały między innymi organizmy z głębin.|Czego dotyczyły wyprawy Alberta I?|Badań morza|Lotów w kosmos|Badania pustyni
Francuski w Monako|Francuski jest językiem urzędowym Monako. Tradycyjny język monakijski należy do liguryjskiej grupy językowej.|Jaki język jest urzędowy w Monako?|Francuski|Niemiecki|Grecki
Socca|Socca to cienki placek z mąki z ciecierzycy, popularny w okolicy Nicei i Monako.|Z jakiej mąki robi się soccę?|Mąki z ciecierzycy|Mąki żytniej|Mąki gryczanej
Rainier III|Książę Rainier III rządził od 1949 do 2005 roku. Za jego rządów część dzielnicy Fontvieille rozwinęła się na terenie odzyskanym z morza.|Która dzielnica rozwinęła się na terenie odzyskanym z morza?|Fontvieille|Plaka|Vieux Lyon
Ulice i wyścig|Grand Prix Monako rozgrywa się na trasie poprowadzonej po zwykłych ulicach księstwa. Odcinek biegnie wzdłuż portu i przez tunel.|Po czym prowadzi trasa Grand Prix Monako?|Po ulicach księstwa|Po płytach lotniska|Po plaży
`
}
});

for (const country of Object.values(countries)) {
  country.words = country.words.split("|");
  country.facts = country.facts.trim().split("\n").map(line => {
    const [title, detail, question, ...answers] = line.split("|");
    return {title, detail, question, answers};
  });
}
