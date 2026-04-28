const historyEvents = [
    {
        year: -1754,
        title: "Hammurabi Conquers Larsa",
        category: "Conflict & Wars",
        location: "Larsa, Iraq",
        lat: 31.2858,
        lng: 45.8533,
        description: "Hammurabi of Babylon conquered the rival city-state of Larsa, cementing his control over Mesopotamia."
    },
    {
        year: -480,
        title: "Battle of Thermopylae",
        category: "Conflict & Wars",
        location: "Thermopylae, Greece",
        lat: 38.7966,
        lng: 22.5364,
        description: "A small Greek force, led by King Leonidas of Sparta, held off the massive Persian army of Xerxes I for three days, becoming a symbol of heroic resistance against overwhelming odds."
    },
    {
        year: -480,
        title: "Battle of Himera",
        category: "Conflict & Wars",
        location: "Sicily, Italy",
        lat: 37.9772,
        lng: 13.7020,
        description: "While the Greeks were fighting the Persians at Thermopylae, the Greek tyrants of Sicily simultaneously fought off a massive Carthaginian invasion."
    },
    {
        year: -480,
        title: "Battle of Salamis",
        category: "Conflict & Wars",
        location: "Salamis, Greece",
        lat: 37.9500,
        lng: 23.5000,
        description: "A decisive naval victory for the allied Greek city-states against the Persian Empire."
    },
    {
        year: 184,
        title: "Yellow Turban Rebellion",
        category: "Conflict & Wars",
        location: "Hebei, China",
        lat: 37.2198,
        lng: 115.0210,
        description: "A massive peasant revolt broke out against the Eastern Han Dynasty, a major catalyst leading to the famous Three Kingdoms period."
    },
    {
        year: 208,
        title: "Battle of Red Cliffs",
        category: "Conflict & Wars",
        location: "Chibi, China",
        lat: 29.7225,
        lng: 113.8967,
        description: "A decisive naval battle where allied forces thwarted the northern warlord Cao Cao, cementing the division of China into three states."
    },
    {
        year: 732,
        title: "Battle of Tours",
        category: "Conflict & Wars",
        location: "Tours, France",
        lat: 47.3941,
        lng: 0.6848,
        description: "Frankish and Burgundian forces under Charles Martel defeated the Umayyad Caliphate, halting the northward expansion of Islam into Western Europe."
    },
    {
        year: 751,
        title: "Battle of Talas",
        category: "Conflict & Wars",
        location: "Talas, Kyrgyzstan",
        lat: 42.5228,
        lng: 72.2427,
        description: "The Abbasid Caliphate defeated the Chinese Tang Dynasty, halting Chinese westward expansion and facilitating the transmission of papermaking to the Middle East."
    },
    {
        year: 755,
        title: "An Lushan Rebellion",
        category: "Conflict & Wars",
        location: "Chang'an (Xi'an), China",
        lat: 34.3416,
        lng: 108.9398,
        description: "A devastating rebellion spanning several years that severely weakened the Tang Dynasty and resulted in massive population loss."
    },
    {
        year: 938,
        title: "Battle of B岷h 膼岷眓g",
        category: "Conflict & Wars",
        location: "Hai Phong, Vietnam",
        lat: 20.8449,
        lng: 106.6881,
        description: "Vietnamese forces under Ng么 Quy峄乶 defeated the invading Chinese Southern Han state, ending centuries of Chinese imperial domination in Vietnam."
    },
    {
        year: 1066,
        title: "Battle of Hastings",
        category: "Conflict & Wars",
        location: "Hastings, England",
        lat: 50.9131,
        lng: 0.4851,
        description: "William the Conqueror鈥檚 victory marked the beginning of the Norman Conquest of England, fundamentally changing its language and culture."
    },
    {
        year: 1066,
        title: "Battle of Stamford Bridge",
        category: "Conflict & Wars",
        location: "Stamford Bridge, England",
        lat: 53.9920,
        lng: -0.9110,
        description: "King Harold Godwinson of England defeated the invading Norwegian forces led by King Harald Hardrada."
    },
    {
        year: 1215,
        title: "Mongol Capture of Beijing",
        category: "Conflict & Wars",
        location: "Beijing, China",
        lat: 39.9042,
        lng: 116.4074,
        description: "Genghis Khan's forces captured Zhongdu (modern Beijing), a major step in the eventual Mongol conquest of China."
    },
    {
        year: 1347,
        title: "Golden Horde Besieges Kaffa",
        category: "Conflict & Wars",
        location: "Crimea",
        lat: 45.0350,
        lng: 35.3790,
        description: "As the Black Death arrived in Italy, Mongol forces besieged the Genoese port of Kaffa, reportedly catapulting plague-infected corpses over the walls in an early form of biological warfare."
    },
    {
        year: 1347,
        title: "English capture Calais",
        category: "Conflict & Wars",
        location: "Calais, France",
        lat: 50.9513,
        lng: 1.8587,
        description: "Edward III of England captured the French port of Calais after a long siege during the Hundred Years' War."
    },
    {
        year: 1450,
        title: "Jack Cade's Rebellion",
        category: "Conflict & Wars",
        location: "London, England",
        lat: 51.5074,
        lng: -0.1278,
        description: "A popular revolt against the government of England's King Henry VI took place."
    },
    {
        year: 1453,
        title: "Battle of Castillon",
        category: "Conflict & Wars",
        location: "Castillon, France",
        lat: 44.8530,
        lng: -0.0430,
        description: "The final battle of the Hundred Years' War, resulting in a decisive French victory over the English."
    },
    {
        year: 1492,
        title: "Fall of Granada",
        category: "Conflict & Wars",
        location: "Granada, Spain",
        lat: 37.1773,
        lng: -3.5986,
        description: "The surrender of the Emirate of Granada marked the end of the Reconquista in the Iberian Peninsula."
    },
    {
        year: 1511,
        title: "Fall of Malacca",
        category: "Conflict & Wars",
        location: "Malacca, Malaysia",
        lat: 2.1960,
        lng: 102.2405,
        description: "A Portuguese fleet under Afonso de Albuquerque conquered the wealthy Malacca Sultanate, seizing a crucial hub of global spice trade."
    },
    {
        year: 1517,
        title: "Ottoman conquest of Mamluk Egypt",
        category: "Conflict & Wars",
        location: "Cairo, Egypt",
        lat: 30.0444,
        lng: 31.2357,
        description: "The Ottoman Empire captured Cairo, effectively ending the Mamluk Sultanate."
    },
    {
        year: 1521,
        title: "Battle of Mactan",
        category: "Conflict & Wars",
        location: "Cebu, Philippines",
        lat: 10.3157,
        lng: 123.8854,
        description: "While the Aztecs fell in Mexico and Luther stood at the Diet of Worms, Ferdinand Magellan was killed by native warriors led by Lapulapu in the Philippines."
    },
    {
        year: 1521,
        title: "Fall of Tenochtitlan",
        category: "Conflict & Wars",
        location: "Mexico City, Mexico",
        lat: 19.4326,
        lng: -99.1332,
        description: "Spanish conquistador Hern谩n Cort茅s captured the capital of the Aztec Empire, leading to the collapse of the Aztec civilization and the start of Spanish colonization."
    },
    {
        year: 1591,
        title: "Fall of the Songhai Empire",
        category: "Conflict & Wars",
        location: "Gao, Mali",
        lat: 16.2717,
        lng: -0.0447,
        description: "Moroccan forces armed with early firearms decisively defeated the Songhai Empire at the Battle of Tondibi, destroying West Africa's largest state."
    },
    {
        year: 1592,
        title: "Imjin War",
        category: "Conflict & Wars",
        location: "Busan, South Korea",
        lat: 35.1796,
        lng: 129.0756,
        description: "Japan launched a massive invasion of Korea, leading to devastating battles and the eventual repulsion of Japanese forces by Korea and Ming China."
    },
    {
        year: 1600,
        title: "Battle of Sekigahara",
        category: "Conflict & Wars",
        location: "Sekigahara, Japan",
        lat: 35.3670,
        lng: 136.4630,
        description: "Tokugawa Ieyasu won a decisive victory, clearing his path to become the Shogun of a unified Japan."
    },
    {
        year: 1632,
        title: "Battle of L眉tzen",
        category: "Conflict & Wars",
        location: "L眉tzen, Germany",
        lat: 51.2583,
        lng: 12.1408,
        description: "One of the most important battles of the Thirty Years' War, resulting in the death of Swedish King Gustavus Adolphus."
    },
    {
        year: 1644,
        title: "Battle of Marston Moor",
        category: "Conflict & Wars",
        location: "Yorkshire, England",
        lat: 53.9632,
        lng: -1.2678,
        description: "Parliamentarians decisively defeated the Royalists, effectively losing King Charles I the north of England."
    },
    {
        year: 1776,
        title: "US Declaration of Independence",
        category: "Conflict & Wars",
        location: "Philadelphia, USA",
        lat: 39.9526,
        lng: -75.1652,
        description: "The Thirteen Colonies formally declare their independence from Great Britain, founding the United States."
    },
    {
        year: 1776,
        title: "End of the Jinchuan Campaigns",
        category: "Conflict & Wars",
        location: "Sichuan, China",
        lat: 30.6586,
        lng: 104.0648,
        description: "As the American colonies declared independence, the Qing Dynasty in China finally suppressed the decades-long rebellion of the Jinchuan hill peoples at enormous financial cost."
    },
    {
        year: 1789,
        title: "The French Revolution",
        category: "Conflict & Wars",
        location: "Paris, France",
        lat: 48.8566,
        lng: 2.3522,
        description: "The storming of the Bastille prison ignites a revolution that abolishes the French monarchy and alters European history."
    },
    {
        year: 1789,
        title: "Battle of Ng峄峜 H峄搃-膼峄憂g 膼a",
        category: "Conflict & Wars",
        location: "Hanoi, Vietnam",
        lat: 21.0278,
        lng: 105.8342,
        description: "While the French Revolution began and Washington was inaugurated, Emperor Quang Trung of the T芒y S啤n dynasty led Vietnamese forces to a stunning victory over the invading Chinese Qing army."
    },
    {
        year: 1791,
        title: "Haitian Revolution Begins",
        category: "Conflict & Wars",
        location: "Saint-Domingue, Haiti",
        lat: 19.7500,
        lng: -72.2000,
        description: "A major slave revolt began in the French colony of Saint-Domingue, eventually leading to the abolition of slavery and the establishment of Haiti as the first free black republic."
    },
    {
        year: 1810,
        title: "Cry of Dolores",
        category: "Conflict & Wars",
        location: "Dolores Hidalgo, Mexico",
        lat: 21.1561,
        lng: -100.9308,
        description: "Priest Miguel Hidalgo y Costilla rang his church bell and gave the call to arms that triggered the Mexican War of Independence."
    },
    {
        year: 1815,
        title: "Battle of Waterloo",
        category: "Conflict & Wars",
        location: "Waterloo, Belgium",
        lat: 50.6856,
        lng: 4.4142,
        description: "The final defeat of Napoleon Bonaparte by the Allied forces, ending the Napoleonic Wars and the French First Empire."
    },
    {
        year: 1815,
        title: "Second Serbian Uprising",
        category: "Conflict & Wars",
        location: "Takovo, Serbia",
        lat: 44.0416,
        lng: 20.4578,
        description: "The second phase of the Serbian revolution against the Ottoman Empire, ultimately leading to Serbian autonomy."
    },
    {
        year: 1819,
        title: "Peterloo Massacre",
        category: "Conflict & Wars",
        location: "Manchester, England",
        lat: 53.4794,
        lng: -2.2453,
        description: "Cavalry charged into a crowd of pro-democracy protesters, killing 18 and injuring hundreds."
    },
    {
        year: 1819,
        title: "Gran Colombia Independence",
        category: "Conflict & Wars",
        location: "Bogot谩, Colombia",
        lat: 4.7110,
        lng: -74.0721,
        description: "Sim贸n Bol铆var, known as 'The Liberator,' achieved a decisive victory at the Battle of Boyac谩, leading to the independence of several South American nations."
    },
    {
        year: 1824,
        title: "Battle of Ayacucho",
        category: "Conflict & Wars",
        location: "Ayacucho, Peru",
        lat: -13.1588,
        lng: -74.2239,
        description: "A decisive military encounter that secured the independence of Peru and effectively ended Spanish rule in South America."
    },
    {
        year: 1839,
        title: "First Opium War Begins",
        category: "Conflict & Wars",
        location: "Guangzhou, China",
        lat: 23.1291,
        lng: 113.2644,
        description: "The Qing Dynasty's attempt to suppress the British opium trade led to a war that forcibly opened China to Western powers."
    },
    {
        year: 1848,
        title: "Second Anglo-Sikh War Begins",
        category: "Conflict & Wars",
        location: "Punjab, India",
        lat: 31.1471,
        lng: 75.3412,
        description: "As revolutions swept across Europe and gold was found in California, the British East India Company began its final campaign to conquer the Sikh Empire in South Asia."
    },
    {
        year: 1848,
        title: "Revolutions of 1848",
        category: "Conflict & Wars",
        location: "Paris, France",
        lat: 48.8566,
        lng: 2.3522,
        description: "A series of republican revolts against European monarchies began in Sicily and spread to France, Germany, Italy, and the Austrian Empire."
    },
    {
        year: 1850,
        title: "Taiping Rebellion Begins",
        category: "Conflict & Wars",
        location: "Guangxi, China",
        lat: 23.4908,
        lng: 110.0827,
        description: "Hong Xiuquan launched a massive civil war against the Qing Dynasty, resulting in one of the deadliest conflicts in human history."
    },
    {
        year: 1857,
        title: "Indian Rebellion of 1857",
        category: "Conflict & Wars",
        location: "Meerut, India",
        lat: 28.9800,
        lng: 77.7064,
        description: "A major, though ultimately unsuccessful, uprising in India against the rule of the British East India Company."
    },
    {
        year: 1861,
        title: "American Civil War Begins",
        category: "Conflict & Wars",
        location: "Fort Sumter, USA",
        lat: 32.7523,
        lng: -79.8747,
        description: "Confederate forces fired upon Fort Sumter, marking the official beginning of the American Civil War."
    },
    {
        year: 1863,
        title: "Battle of Gettysburg",
        category: "Conflict & Wars",
        location: "Gettysburg, USA",
        lat: 39.8309,
        lng: -77.2311,
        description: "A turning point in the American Civil War that ended Confederate General Robert E. Lee's invasion of the North."
    },
    {
        year: 1864,
        title: "War of the Triple Alliance",
        category: "Conflict & Wars",
        location: "Asunci贸n, Paraguay",
        lat: -25.2637,
        lng: -57.5759,
        description: "The deadliest international war in South American history began, pitting Paraguay against the combined forces of Argentina, Brazil, and Uruguay."
    },
    {
        year: 1869,
        title: "End of the Boshin War",
        category: "Conflict & Wars",
        location: "Hakodate, Japan",
        lat: 41.7687,
        lng: 140.7366,
        description: "As the Suez Canal and the US Transcontinental Railroad opened, the imperial forces of Japan defeated the last remnants of the Tokugawa shogunate, consolidating the Meiji Restoration."
    },
    {
        year: 1879,
        title: "Anglo-Zulu War",
        category: "Conflict & Wars",
        location: "KwaZulu-Natal, South Africa",
        lat: -28.3541,
        lng: 30.6533,
        description: "The Zulu Kingdom scored a stunning initial victory against the British Empire at Isandlwana, though they were ultimately defeated."
    },
    {
        year: 1896,
        title: "Philippine Revolution Begins",
        category: "Conflict & Wars",
        location: "Manila, Philippines",
        lat: 14.5995,
        lng: 120.9842,
        description: "As the first modern Olympics were held in Greece and the Klondike Gold Rush began in Canada, the secret society Katipunan launched a nationwide armed revolt against the Spanish colonial government."
    },
    {
        year: 1896,
        title: "Battle of Adwa",
        category: "Conflict & Wars",
        location: "Adwa, Ethiopia",
        lat: 14.1667,
        lng: 38.8950,
        description: "Ethiopian forces under Emperor Menelik II decisively defeated an invading Italian army, securing Ethiopia's independence during the height of European colonialism in Africa."
    },
    {
        year: 1911,
        title: "Xinhai Revolution",
        category: "Conflict & Wars",
        location: "Wuchang, China",
        lat: 30.5500,
        lng: 114.3000,
        description: "A series of revolts led to the collapse of the Qing Dynasty and the establishment of the Republic of China, ending over two millennia of imperial rule."
    },
    {
        year: 1914,
        title: "Start of WWI",
        category: "Conflict & Wars",
        location: "Sarajevo, Bosnia",
        lat: 43.8563,
        lng: 18.4131,
        description: "The assassination of Archduke Franz Ferdinand of Austria triggers a chain of events leading to the First World War."
    },
    {
        year: 1914,
        title: "Maritz Rebellion",
        category: "Conflict & Wars",
        location: "Pretoria, South Africa",
        lat: -25.7479,
        lng: 28.2293,
        description: "While European powers plunged into WWI and the Panama Canal opened, Boer soldiers in South Africa launched an armed uprising against the British government to re-establish Boer independence."
    },
    {
        year: 1914,
        title: "Christmas Truce",
        category: "Conflict & Wars",
        location: "Ypres, Belgium",
        lat: 50.8511,
        lng: 2.8857,
        description: "Widespread unofficial ceasefires along the Western Front of World War I around Christmas."
    },
    {
        year: 1914,
        title: "Assassination of Franz Ferdinand",
        category: "Conflict & Wars",
        location: "Sarajevo, Bosnia",
        lat: 43.8563,
        lng: 18.4131,
        description: "Gavrilo Princip assassinated the Archduke of Austria, the spark that ignited the First World War."
    },
    {
        year: 1914,
        title: "First Battle of the Marne",
        category: "Conflict & Wars",
        location: "Marne, France",
        lat: 49.0000,
        lng: 4.0000,
        description: "An Allied victory against the German Army that effectively halted the German advance toward Paris."
    },
    {
        year: 1917,
        title: "October Revolution",
        category: "Conflict & Wars",
        location: "Saint Petersburg, Russia",
        lat: 59.9343,
        lng: 30.3351,
        description: "The Bolsheviks, led by Vladimir Lenin, seized power in Russia, leading to the creation of the Soviet Union and the rise of global communism."
    },
    {
        year: 1917,
        title: "US enters WWI",
        category: "Conflict & Wars",
        location: "Washington D.C., USA",
        lat: 38.8951,
        lng: -77.0364,
        description: "The United States formally declared war on Germany, entering the First World War."
    },
    {
        year: 1917,
        title: "Battle of Passchendaele",
        category: "Conflict & Wars",
        location: "Ypres, Belgium",
        lat: 50.8511,
        lng: 2.8857,
        description: "A major campaign of the First World War known for its horrific casualties and extremely muddy battlefield conditions."
    },
    {
        year: 1934,
        title: "The Long March Begins",
        category: "Conflict & Wars",
        location: "Ruijin, China",
        lat: 25.8856,
        lng: 116.0270,
        description: "The Red Army of the Chinese Communist Party commenced a grueling 9,000-kilometer strategic retreat to evade Kuomintang forces."
    },
    {
        year: 1941,
        title: "Operation Barbarossa",
        category: "Conflict & Wars",
        location: "Moscow, Russia",
        lat: 55.7558,
        lng: 37.6173,
        description: "Nazi Germany launched the largest invasion in history against the Soviet Union."
    },
    {
        year: 1941,
        title: "Siege of Leningrad Begins",
        category: "Conflict & Wars",
        location: "St. Petersburg, Russia",
        lat: 59.9311,
        lng: 30.3609,
        description: "The Axis powers initiated a devastating 872-day blockade of Leningrad, causing millions of civilian casualties."
    },
    {
        year: 1941,
        title: "Attack on Pearl Harbor",
        category: "Conflict & Wars",
        location: "Hawaii, USA",
        lat: 21.3648,
        lng: -157.9492,
        description: "A surprise military strike by the Imperial Japanese Navy Air Service against the United States naval base, bringing the US into WWII."
    },
    {
        year: 1944,
        title: "D-Day Landings",
        category: "Conflict & Wars",
        location: "Normandy, France",
        lat: 49.4144,
        lng: -0.8322,
        description: "Allied forces launched the largest amphibious invasion in history on the beaches of Normandy, opening a second front against Nazi Germany in WWII."
    },
    {
        year: 1944,
        title: "Liberation of Paris",
        category: "Conflict & Wars",
        location: "Paris, France",
        lat: 48.8566,
        lng: 2.3522,
        description: "French Forces of the Interior and American troops successfully liberated Paris from Nazi occupation."
    },
    {
        year: 1945,
        title: "Surrender of Nazi Germany",
        category: "Conflict & Wars",
        location: "Berlin, Germany",
        lat: 52.5200,
        lng: 13.4050,
        description: "The unconditional surrender of German forces marked the end of World War II in Europe, known as V-E Day."
    },
    {
        year: 1947,
        title: "Independence and Partition of India",
        category: "Conflict & Wars",
        location: "New Delhi, India",
        lat: 28.6139,
        lng: 77.2090,
        description: "British rule in India ended, leading to the creation of the independent nations of India and Pakistan, a momentous event in the decolonization of Asia."
    },
    {
        year: 1952,
        title: "Mau Mau Uprising",
        category: "Conflict & Wars",
        location: "Nairobi, Kenya",
        lat: -1.2921,
        lng: 36.8219,
        description: "The Mau Mau rebellion against British colonial rule began in Kenya, playing a critical role in the country's path to independence."
    },
    {
        year: 1989,
        title: "Velvet Revolution",
        category: "Conflict & Wars",
        location: "Prague, Czechoslovakia",
        lat: 50.0755,
        lng: 14.4378,
        description: "A non-violent transition of power in what was then Czechoslovakia, ending 41 years of one-party rule in the country."
    },
    {
        year: 1989,
        title: "Fall of the Berlin Wall",
        category: "Conflict & Wars",
        location: "Berlin, Germany",
        lat: 52.5163,
        lng: 13.3777,
        description: "The Berlin Wall is breached by citizens of East and West Berlin, paving the way for the reunification of Germany."
    },
    {
        year: -2600,
        title: "Caral-Supe Civilization",
        category: "Culture & Religion",
        location: "Caral, Peru",
        lat: -10.8936,
        lng: -77.5204,
        description: "The sacred city of Caral flourished as the center of the oldest known advanced civilization in the Americas."
    },
    {
        year: -2560,
        title: "Completion of the Great Pyramid of Giza",
        category: "Culture & Religion",
        location: "Giza, Egypt",
        lat: 29.9792,
        lng: 31.1342,
        description: "The Great Pyramid of Giza was completed as a tomb for the Fourth Dynasty Pharaoh Khufu, remaining the tallest man-made structure in the world for over 3,800 years."
    },
    {
        year: -1200,
        title: "Oracle Bone Inscriptions",
        category: "Culture & Religion",
        location: "Anyang, China",
        lat: 36.0986,
        lng: 114.3826,
        description: "The earliest known body of ancient Chinese writing is produced on turtle shells and animal bones during the Shang Dynasty."
    },
    {
        year: -1200,
        title: "Rise of the Olmecs",
        category: "Culture & Religion",
        location: "San Lorenzo, Mexico",
        lat: 17.7547,
        lng: -94.7611,
        description: "The Olmec civilization, often considered the 'mother culture' of Mesoamerica, emerged with its iconic colossal stone heads."
    },
    {
        year: -268,
        title: "Ashoka's Edict of Peace",
        category: "Culture & Religion",
        location: "Dhauli, India",
        lat: 20.1925,
        lng: 85.8394,
        description: "Following the brutal Kalinga War, the Mauryan Emperor Ashoka converted to Buddhism and inscribed edicts across India advocating for non-violence, religious tolerance, and social welfare."
    },
    {
        year: -268,
        title: "Rome Mints First Silver Coins",
        category: "Culture & Religion",
        location: "Rome, Italy",
        lat: 41.8902,
        lng: 12.4922,
        description: "The Roman Republic minted its first silver denarii to fund extensive military campaigns."
    },
    {
        year: 325,
        title: "Church of the Nativity Commissioned",
        category: "Culture & Religion",
        location: "Bethlehem, Palestine",
        lat: 31.7049,
        lng: 35.2038,
        description: "Emperor Constantine and his mother Helena commissioned the original basilica over the cave of Jesus' birth."
    },
    {
        year: 330,
        title: "Aksum Adopts Christianity",
        category: "Culture & Religion",
        location: "Aksum, Ethiopia",
        lat: 14.1200,
        lng: 38.7200,
        description: "King Ezana of the Aksumite Empire converted to Christianity, making it one of the earliest states in the world to adopt the religion officially."
    },
    {
        year: 500,
        title: "Creation of the Nazca Lines",
        category: "Culture & Religion",
        location: "Nazca Desert, Peru",
        lat: -14.7390,
        lng: -75.1300,
        description: "The Nazca culture created massive, mysterious geoglyphs in the desert floor, depicting various animals and geometric shapes."
    },
    {
        year: 632,
        title: "Beginning of the Islamic Golden Age",
        category: "Culture & Religion",
        location: "Baghdad, Iraq",
        lat: 33.3152,
        lng: 44.3661,
        description: "The inauguration of the House of Wisdom in Baghdad marked the start of an era of immense scientific, economic, and cultural flourishing in the history of Islam."
    },
    {
        year: 632,
        title: "Death of Prophet Muhammad",
        category: "Culture & Religion",
        location: "Medina, Saudi Arabia",
        lat: 24.4672,
        lng: 39.6112,
        description: "The founder of Islam passed away, leading to the selection of Abu Bakr as the first Caliph."
    },
    {
        year: 732,
        title: "Bede completes Ecclesiastical History",
        category: "Culture & Religion",
        location: "Jarrow, England",
        lat: 54.9814,
        lng: -1.4893,
        description: "Bede completed his seminal work on the history of the Christian Churches in England."
    },
    {
        year: 794,
        title: "Heian Period Begins",
        category: "Culture & Religion",
        location: "Kyoto, Japan",
        lat: 35.0116,
        lng: 135.7681,
        description: "The Japanese imperial capital was moved to Heian-ky艒 (modern Kyoto), sparking a golden age of classical Japanese literature and art."
    },
    {
        year: 800,
        title: "The Book of Kells Completed",
        category: "Culture & Religion",
        location: "Iona, Scotland",
        lat: 56.3314,
        lng: -6.4101,
        description: "Irish monks likely completed the illuminated manuscript Gospel book known as the Book of Kells around this time."
    },
    {
        year: 859,
        title: "University of al-Qarawiyyin",
        category: "Culture & Religion",
        location: "Fes, Morocco",
        lat: 34.0331,
        lng: -4.9998,
        description: "Fatima al-Fihri founded a mosque that developed into the University of al-Qarawiyyin, considered the oldest continuously operating university in the world."
    },
    {
        year: 1113,
        title: "Construction of Angkor Wat",
        category: "Culture & Religion",
        location: "Siem Reap, Cambodia",
        lat: 13.4125,
        lng: 103.8670,
        description: "King Suryavarman II began the construction of Angkor Wat, originally a Hindu temple dedicated to Vishnu that later became a Buddhist complex and the symbol of Cambodia."
    },
    {
        year: 1113,
        title: "Knights Hospitaller Recognized",
        category: "Culture & Religion",
        location: "Jerusalem",
        lat: 31.7683,
        lng: 35.2137,
        description: "Pope Paschal II officially recognized the Order of Knights of the Hospital of Saint John of Jerusalem."
    },
    {
        year: 1215,
        title: "Fourth Lateran Council",
        category: "Culture & Religion",
        location: "Rome, Italy",
        lat: 41.8902,
        lng: 12.4922,
        description: "Pope Innocent III convened the council, promulgating the doctrine of transubstantiation."
    },
    {
        year: 1324,
        title: "Mansa Musa's Pilgrimage",
        category: "Culture & Religion",
        location: "Timbuktu, Mali",
        lat: 16.7666,
        lng: -3.0026,
        description: "The ruler of the Mali Empire, Mansa Musa, began his legendary pilgrimage to Mecca, distributing so much gold that he caused inflation across the Mediterranean."
    },
    {
        year: 1324,
        title: "Marco Polo Dies",
        category: "Culture & Religion",
        location: "Venice, Italy",
        lat: 45.4408,
        lng: 12.3155,
        description: "The famous Venetian merchant and explorer who traveled extensively through Asia passed away."
    },
    {
        year: 1420,
        title: "Forbidden City Completed",
        category: "Culture & Religion",
        location: "Beijing, China",
        lat: 39.9163,
        lng: 116.3971,
        description: "The Yongle Emperor officially moved the capital to Beijing and completed the construction of the imperial palace complex."
    },
    {
        year: 1443,
        title: "Invention of Hangul",
        category: "Culture & Religion",
        location: "Seoul, South Korea",
        lat: 37.5665,
        lng: 126.9780,
        description: "King Sejong the Great personally created and promulgated the Hangul alphabet to promote literacy among the common Korean people."
    },
    {
        year: 1450,
        title: "Building of Machu Picchu",
        category: "Culture & Religion",
        location: "Cusco Region, Peru",
        lat: -13.1631,
        lng: -72.5450,
        description: "The Inca Emperor Pachacuti ordered the construction of Machu Picchu, a citadel high in the Andes mountains that remains a masterpiece of Incan engineering."
    },
    {
        year: 1453,
        title: "University of Istanbul Founded",
        category: "Culture & Religion",
        location: "Istanbul, Turkey",
        lat: 41.0082,
        lng: 28.9784,
        description: "Following the conquest of the city, Sultan Mehmed II founded what would become one of the oldest modern universities."
    },
    {
        year: 1492,
        title: "First Spanish Grammar",
        category: "Culture & Religion",
        location: "Salamanca, Spain",
        lat: 40.9701,
        lng: -5.6635,
        description: "Antonio de Nebrija published 'Gram谩tica de la lengua castellana', the first grammar of a modern European language."
    },
    {
        year: 1517,
        title: "Martin Luther's 95 Theses",
        category: "Culture & Religion",
        location: "Wittenberg, Germany",
        lat: 51.8667,
        lng: 12.6500,
        description: "Martin Luther reportedly nailed his 95 Theses to the door of the Castle Church, sparking the Protestant Reformation and fundamentally changing European religious and political life."
    },
    {
        year: 1521,
        title: "Diet of Worms",
        category: "Culture & Religion",
        location: "Worms, Germany",
        lat: 49.6300,
        lng: 8.3586,
        description: "Martin Luther famously refused to recant his writings before the Holy Roman Emperor Charles V."
    },
    {
        year: 1600,
        title: "Execution of Giordano Bruno",
        category: "Culture & Religion",
        location: "Rome, Italy",
        lat: 41.8902,
        lng: 12.4922,
        description: "The Catholic Inquisition burned philosopher and astronomer Giordano Bruno at the stake for heresy."
    },
    {
        year: 1632,
        title: "Construction of the Taj Mahal",
        category: "Culture & Religion",
        location: "Agra, India",
        lat: 27.1751,
        lng: 78.0421,
        description: "Mughal Emperor Shah Jahan commissioned the white marble mausoleum for his favorite wife, Mumtaz Mahal, creating one of the most universally admired masterpieces."
    },
    {
        year: 1653,
        title: "Taj Mahal Completed",
        category: "Culture & Religion",
        location: "Agra, India",
        lat: 27.1751,
        lng: 78.0421,
        description: "Mughal Emperor Shah Jahan completed the majestic Taj Mahal, an ivory-white marble mausoleum built to house the tomb of his favorite wife."
    },
    {
        year: 1692,
        title: "Salem Witch Trials",
        category: "Culture & Religion",
        location: "Salem, USA",
        lat: 42.5195,
        lng: -70.8967,
        description: "A series of hearings and prosecutions of people accused of witchcraft in colonial Massachusetts led to mass hysteria."
    },
    {
        year: 1776,
        title: "Bolshoi Theatre Founded",
        category: "Culture & Religion",
        location: "Moscow, Russia",
        lat: 55.7602,
        lng: 37.6186,
        description: "Empress Catherine II granted a privilege to Prince Pyotr Urusov to organize theatrical performances, laying the foundation for the Bolshoi."
    },
    {
        year: 1788,
        title: "Arrival of the First Fleet",
        category: "Culture & Religion",
        location: "Sydney, Australia",
        lat: -33.8568,
        lng: 151.2153,
        description: "The arrival of 11 British ships at Sydney Cove marked the beginning of European settlement and the eventual colonization of the Australian continent."
    },
    {
        year: 1791,
        title: "Mozart's Magic Flute premieres",
        category: "Culture & Religion",
        location: "Vienna, Austria",
        lat: 48.2082,
        lng: 16.3738,
        description: "Wolfgang Amadeus Mozart's famous opera 'The Magic Flute' premiered shortly before his death."
    },
    {
        year: 1848,
        title: "California Gold Rush Begins",
        category: "Culture & Religion",
        location: "Sutter's Mill, USA",
        lat: 38.8039,
        lng: -120.8958,
        description: "The discovery of gold in California triggered a massive migration of 'forty-niners,' shaping the American West and the Pacific economy."
    },
    {
        year: 1884,
        title: "Statue of Liberty Completed",
        category: "Culture & Religion",
        location: "Paris, France",
        lat: 48.8566,
        lng: 2.3522,
        description: "The construction of the Statue of Liberty was fully completed in Paris before being disassembled for shipment to the USA."
    },
    {
        year: 1884,
        title: "Adventures of Huckleberry Finn",
        category: "Culture & Religion",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "Mark Twain's Great American Novel was published for the first time in the United Kingdom."
    },
    {
        year: 1896,
        title: "First Modern Olympic Games",
        category: "Culture & Religion",
        location: "Athens, Greece",
        lat: 37.9838,
        lng: 23.7275,
        description: "The first international Olympic Games held in modern history took place at the Panathenaic Stadium."
    },
    {
        year: 1941,
        title: "Mount Rushmore Completed",
        category: "Culture & Religion",
        location: "South Dakota, USA",
        lat: 43.8791,
        lng: -103.4591,
        description: "The monumental granite sculpture of four US Presidents was officially completed after 14 years of carving."
    },
    {
        year: 1947,
        title: "Jackie Robinson Breaks the Color Barrier",
        category: "Culture & Religion",
        location: "New York City, USA",
        lat: 40.6650,
        lng: -73.9598,
        description: "While India and Pakistan were undergoing a painful partition and the Dead Sea Scrolls were discovered, Jackie Robinson started at first base for the Brooklyn Dodgers, ending racial segregation in Major League Baseball."
    },
    {
        year: 1947,
        title: "Dead Sea Scrolls discovered",
        category: "Culture & Religion",
        location: "Qumran, West Bank",
        lat: 31.7412,
        lng: 35.4593,
        description: "Bedouin shepherds discovered ancient Jewish manuscripts in caves near the Dead Sea."
    },
    {
        year: 1955,
        title: "Montgomery Bus Boycott",
        category: "Culture & Religion",
        location: "Montgomery, USA",
        lat: 32.3792,
        lng: -86.3077,
        description: "Rosa Parks refused to give up her bus seat, sparking a major campaign in the US Civil Rights Movement."
    },
    {
        year: 1969,
        title: "Woodstock Festival",
        category: "Culture & Religion",
        location: "Bethel, USA",
        lat: 41.7013,
        lng: -74.8801,
        description: "Nearly half a million people gathered for a historic three-day music and art festival promoting peace and counterculture."
    },
    {
        year: -146,
        title: "Destruction of Carthage",
        category: "Disasters",
        location: "Carthage, Tunisia",
        lat: 36.8529,
        lng: 10.3234,
        description: "The conclusion of the Third Punic War resulted in the total destruction of the city of Carthage by the Roman Republic, cementing Roman dominance over the Mediterranean."
    },
    {
        year: -146,
        title: "Destruction of Corinth",
        category: "Disasters",
        location: "Corinth, Greece",
        lat: 37.9060,
        lng: 22.8790,
        description: "The Roman Republic completely destroyed the Greek city of Corinth, marking the end of Greek independence."
    },
    {
        year: 79,
        title: "Eruption of Mount Vesuvius",
        category: "Disasters",
        location: "Pompeii, Italy",
        lat: 40.7512,
        lng: 14.4869,
        description: "A catastrophic volcanic eruption buried the Roman cities of Pompeii and Herculaneum in ash and pumice, preserving a unique snapshot of Roman life for modern archaeologists."
    },
    {
        year: 800,
        title: "Classic Maya Collapse",
        category: "Disasters",
        location: "Tikal, Guatemala",
        lat: 17.2220,
        lng: -89.6237,
        description: "A mysterious, widespread societal collapse began to devastate the powerful Maya city-states of the southern lowlands."
    },
    {
        year: 1293,
        title: "Earthquake in Kamakura",
        category: "Disasters",
        location: "Kamakura, Japan",
        lat: 35.3192,
        lng: 139.5467,
        description: "A massive earthquake and resulting tsunami devastated Kamakura, killing over 20,000 people."
    },
    {
        year: 1347,
        title: "Arrival of the Black Death",
        category: "Disasters",
        location: "Messina, Italy",
        lat: 38.1938,
        lng: 15.5540,
        description: "Plague ships arrived in Sicily, marking the start of a devastating pandemic that would wipe out nearly half of Europe's population."
    },
    {
        year: 1492,
        title: "Alhambra Decree",
        category: "Disasters",
        location: "Madrid, Spain",
        lat: 40.4168,
        lng: -3.7038,
        description: "The Catholic Monarchs ordered the expulsion of practicing Jews from the Crowns of Castile and Aragon."
    },
    {
        year: 1517,
        title: "Sweating Sickness Epidemic",
        category: "Disasters",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "A mysterious and highly fatal epidemic struck England, killing victims within hours of symptom onset."
    },
    {
        year: 1600,
        title: "Huaynaputina Eruption",
        category: "Disasters",
        location: "Moquegua, Peru",
        lat: -16.6080,
        lng: -70.8500,
        description: "As the East India Company was chartered and the Battle of Sekigahara raged in Japan, the largest volcanic eruption in South American history devastated Peru and altered global climates."
    },
    {
        year: 1789,
        title: "Mutiny on the Bounty",
        category: "Disasters",
        location: "South Pacific Ocean",
        lat: -25.0661,
        lng: -130.1002,
        description: "Disaffected crewmen seized control of the HMS Bounty from their captain, Lieutenant William Bligh."
    },
    {
        year: 1815,
        title: "Eruption of Mount Tambora",
        category: "Disasters",
        location: "Sumbawa, Indonesia",
        lat: -8.2474,
        lng: 117.9911,
        description: "The most powerful volcanic eruption in recorded human history, leading to the global 'Year Without a Summer'."
    },
    {
        year: 1859,
        title: "Carrington Event",
        category: "Disasters",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "The most intense geomagnetic storm in recorded history caused telegraph systems worldwide to fail and catch fire."
    },
    {
        year: 1945,
        title: "Atomic bombings of Japan",
        category: "Disasters",
        location: "Hiroshima, Japan",
        lat: 34.3853,
        lng: 132.4553,
        description: "The United States detonated two atomic bombs over the Japanese cities of Hiroshima and Nagasaki."
    },
    {
        year: 1989,
        title: "Exxon Valdez Oil Spill",
        category: "Disasters",
        location: "Prince William Sound, Alaska",
        lat: 60.8358,
        lng: -146.8511,
        description: "An oil tanker struck a reef and spilled millions of gallons of crude oil, causing massive environmental devastation."
    },
    {
        year: -2560,
        title: "Reign of Pharaoh Khufu",
        category: "Politics & Empires",
        location: "Memphis, Egypt",
        lat: 29.8490,
        lng: 31.2536,
        description: "Pharaoh Khufu continues his reign, overseeing massive architectural projects."
    },
    {
        year: -1754,
        title: "Code of Hammurabi",
        category: "Politics & Empires",
        location: "Babylon, Iraq",
        lat: 32.5355,
        lng: 44.4275,
        description: "One of the earliest and most complete written legal codes, proclaimed by the Babylonian king Hammurabi to establish justice and order within the Mesopotamian empire."
    },
    {
        year: -814,
        title: "Founding of Carthage",
        category: "Politics & Empires",
        location: "Carthage, Tunisia",
        lat: 36.8528,
        lng: 10.3233,
        description: "Phoenician settlers led by Queen Dido founded the city-state of Carthage, which would grow into a dominant Mediterranean maritime power."
    },
    {
        year: -539,
        title: "Cyrus Conquers Babylon",
        category: "Politics & Empires",
        location: "Babylon, Iraq",
        lat: 32.5364,
        lng: 44.4208,
        description: "Cyrus the Great of Persia captured the Neo-Babylonian Empire, creating the largest empire the world had yet seen and issuing the famous Cyrus Cylinder."
    },
    {
        year: -331,
        title: "Founding of Alexandria",
        category: "Politics & Empires",
        location: "Alexandria, Egypt",
        lat: 31.2001,
        lng: 29.9187,
        description: "Alexander the Great founded the city of Alexandria, which quickly became the cultural and intellectual capital of the Hellenistic world."
    },
    {
        year: -322,
        title: "Maurya Empire Founded",
        category: "Politics & Empires",
        location: "Patna, India",
        lat: 25.5941,
        lng: 85.1376,
        description: "Chandragupta Maurya overthrew the Nanda Dynasty and established the Maurya Empire, the first empire to unify most of the Indian subcontinent."
    },
    {
        year: -221,
        title: "Qin Unification of China",
        category: "Politics & Empires",
        location: "Xianyang, China",
        lat: 34.3416,
        lng: 108.7051,
        description: "Qin Shi Huang conquered the last of the Warring States, creating the first unified Chinese empire and beginning the construction of the Great Wall."
    },
    {
        year: -221,
        title: "Ptolemy IV Philopator becomes Pharaoh",
        category: "Politics & Empires",
        location: "Alexandria, Egypt",
        lat: 31.2001,
        lng: 29.9187,
        description: "Ptolemy IV took the throne of the Ptolemaic Kingdom in Egypt."
    },
    {
        year: 79,
        title: "Titus succeeds Vespasian",
        category: "Politics & Empires",
        location: "Rome, Italy",
        lat: 41.8902,
        lng: 12.4922,
        description: "Titus becomes Roman Emperor following the death of his father Vespasian, shortly before the eruption of Mount Vesuvius."
    },
    {
        year: 325,
        title: "First Council of Nicaea",
        category: "Politics & Empires",
        location: "陌znik, Turkey",
        lat: 40.4297,
        lng: 29.7194,
        description: "The first ecumenical council of the Christian church was convened by Emperor Constantine I to resolve theological disputes and establish the Nicene Creed."
    },
    {
        year: 450,
        title: "Zenith of Teotihuacan",
        category: "Politics & Empires",
        location: "Teotihuacan, Mexico",
        lat: 19.6925,
        lng: -98.8438,
        description: "The great metropolis of Teotihuacan reached its peak, becoming one of the largest and most influential cities in the pre-Columbian Americas."
    },
    {
        year: 476,
        title: "Fall of the Western Roman Empire",
        category: "Politics & Empires",
        location: "Rome, Italy",
        lat: 41.9028,
        lng: 12.4964,
        description: "Odoacer deposed Emperor Romulus Augustulus, marking the end of the Western Roman Empire and the beginning of the Middle Ages in Europe."
    },
    {
        year: 618,
        title: "Tang Dynasty Established",
        category: "Politics & Empires",
        location: "Chang'an (Xi'an), China",
        lat: 34.3416,
        lng: 108.9398,
        description: "Emperor Gaozu established the Tang Dynasty, often considered a golden age of cosmopolitan Chinese culture and poetry."
    },
    {
        year: 632,
        title: "Reign of Pacal the Great",
        category: "Politics & Empires",
        location: "Palenque, Mexico",
        lat: 17.4833,
        lng: -92.0458,
        description: "While the Islamic Golden Age was beginning in the Middle East, K'inich Janaab Pakal was ruling the Maya city-state of Palenque, commissioning its most famous architectural works."
    },
    {
        year: 645,
        title: "Taika Reforms",
        category: "Politics & Empires",
        location: "Asuka, Japan",
        lat: 34.4789,
        lng: 135.8200,
        description: "Emperor K艒toku initiated sweeping political and social reforms based on Chinese ideas, profoundly centralizing the Japanese state."
    },
    {
        year: 671,
        title: "Rise of Srivijaya",
        category: "Politics & Empires",
        location: "Palembang, Indonesia",
        lat: -2.9909,
        lng: 104.7566,
        description: "The Srivijaya Empire, a powerful maritime and commercial kingdom, began to dominate the Strait of Malacca and spread Buddhist influence."
    },
    {
        year: 800,
        title: "Coronation of Charlemagne",
        category: "Politics & Empires",
        location: "Rome, Italy",
        lat: 41.9022,
        lng: 12.4533,
        description: "Pope Leo III crowned Charlemagne as Emperor of the Romans, reviving the title in the West and founding the Holy Roman Empire."
    },
    {
        year: 930,
        title: "Establishment of the Althing",
        category: "Politics & Empires",
        location: "脼ingvellir, Iceland",
        lat: 64.2559,
        lng: -21.1297,
        description: "The founding of the Althing, the national parliament of Iceland, which is considered one of the oldest surviving parliamentary institutions in the world."
    },
    {
        year: 930,
        title: "Death of Emperor Daigo",
        category: "Politics & Empires",
        location: "Kyoto, Japan",
        lat: 35.0116,
        lng: 135.7681,
        description: "Emperor Daigo of Japan abdicated and died shortly after, marking the end of a prosperous era."
    },
    {
        year: 960,
        title: "Song Dynasty Established",
        category: "Politics & Empires",
        location: "Kaifeng, China",
        lat: 34.7973,
        lng: 114.3072,
        description: "Emperor Taizu reunified much of China, initiating an era noted for its economic prosperity and technological innovations like gunpowder."
    },
    {
        year: 1000,
        title: "Stephen I Crowned King",
        category: "Politics & Empires",
        location: "Esztergom, Hungary",
        lat: 47.7986,
        lng: 18.7397,
        description: "Stephen I was crowned the first King of Hungary, solidifying the Christianization of the country."
    },
    {
        year: 1100,
        title: "Great Zimbabwe Begins",
        category: "Politics & Empires",
        location: "Masvingo, Zimbabwe",
        lat: -20.2686,
        lng: 30.9303,
        description: "Construction began on Great Zimbabwe, a massive stone city that served as the capital of the Kingdom of Zimbabwe and a hub for international trade."
    },
    {
        year: 1206,
        title: "Founding of the Mongol Empire",
        category: "Politics & Empires",
        location: "Karakorum, Mongolia",
        lat: 47.2100,
        lng: 102.8400,
        description: "Genghis Khan unified the nomadic tribes of the Mongol plateau, establishing an empire that would become the largest contiguous land empire in history."
    },
    {
        year: 1206,
        title: "Delhi Sultanate Established",
        category: "Politics & Empires",
        location: "Delhi, India",
        lat: 28.6139,
        lng: 77.2090,
        description: "Qutb ud-Din Aibak founded the Mamluk dynasty, the first of five unrelated dynasties to rule the Delhi Sultanate."
    },
    {
        year: 1215,
        title: "Signing of the Magna Carta",
        category: "Politics & Empires",
        location: "Runnymede, UK",
        lat: 51.4448,
        lng: -0.5653,
        description: "King John of England was forced to sign a charter of rights, establishing the principle that everyone, including the king, is subject to the law."
    },
    {
        year: 1235,
        title: "Mali Empire Founded",
        category: "Politics & Empires",
        location: "Niani, Guinea",
        lat: 11.3833,
        lng: -8.8667,
        description: "Sundiata Keita defeated the Sosso king at the Battle of Kirina, establishing the wealthy and expansive Mali Empire."
    },
    {
        year: 1293,
        title: "Founding of the Majapahit Empire",
        category: "Politics & Empires",
        location: "Trowulan, Indonesia",
        lat: -7.5589,
        lng: 112.3831,
        description: "Raden Wijaya founded the Majapahit Empire after repelling Mongol invaders, eventually becoming one of the most powerful maritime empires in Southeast Asian history."
    },
    {
        year: 1325,
        title: "Founding of Tenochtitlan",
        category: "Politics & Empires",
        location: "Mexico City, Mexico",
        lat: 19.4326,
        lng: -99.1332,
        description: "The Mexica people founded Tenochtitlan on an island in Lake Texcoco, which would eventually grow into the mighty Aztec capital."
    },
    {
        year: 1351,
        title: "Ayutthaya Kingdom Founded",
        category: "Politics & Empires",
        location: "Ayutthaya, Thailand",
        lat: 14.3505,
        lng: 100.5574,
        description: "King Ramathibodi I founded Ayutthaya, which grew into one of the largest and most prosperous empires in Southeast Asian history."
    },
    {
        year: 1368,
        title: "Fall of the Yuan Dynasty",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9042,
        lng: 116.4074,
        description: "The Mongol-led Yuan dynasty retreated to Mongolia as the Ming dynasty captured their capital."
    },
    {
        year: 1368,
        title: "Founding of the Ming Dynasty",
        category: "Politics & Empires",
        location: "Nanjing, China",
        lat: 32.0603,
        lng: 118.7969,
        description: "Zhu Yuanzhang led a rebellion to overthrow the Mongol-led Yuan Dynasty, restoring Han Chinese rule and establishing the Ming Dynasty."
    },
    {
        year: 1405,
        title: "Death of Timur",
        category: "Politics & Empires",
        location: "Otrar, Kazakhstan",
        lat: 42.8530,
        lng: 68.3030,
        description: "The Turco-Mongol conqueror Timur died while preparing for a massive invasion of Ming China."
    },
    {
        year: 1438,
        title: "Inca Empire Expansion",
        category: "Politics & Empires",
        location: "Cusco, Peru",
        lat: -13.5226,
        lng: -71.9673,
        description: "Pachacuti became the Sapa Inca and began a massive military expansion, transforming the Kingdom of Cusco into the vast Inca Empire."
    },
    {
        year: 1440,
        title: "Moctezuma I Crowned",
        category: "Politics & Empires",
        location: "Tenochtitlan, Mexico",
        lat: 19.4326,
        lng: -99.1332,
        description: "Moctezuma I became the fifth Aztec Emperor, significantly expanding the empire's borders."
    },
    {
        year: 1453,
        title: "Fall of Constantinople",
        category: "Politics & Empires",
        location: "Constantinople",
        lat: 41.0082,
        lng: 28.9784,
        description: "The capture of the Byzantine Empire's capital by the Ottoman Empire, effectively ending the remnants of the Roman Empire."
    },
    {
        year: 1453,
        title: "Rise of the Aztec Empire",
        category: "Politics & Empires",
        location: "Tenochtitlan, Mexico",
        lat: 19.4326,
        lng: -99.1332,
        description: "As Constantinople fell to the Ottomans in Europe, Moctezuma I was aggressively expanding the Aztec Empire in Mesoamerica."
    },
    {
        year: 1492,
        title: "Death of Sonni Ali",
        category: "Politics & Empires",
        location: "Gao, Mali",
        lat: 16.2717,
        lng: -0.0447,
        description: "While Columbus reached the Americas, the great African conqueror Sonni Ali died, leading to a power struggle that eventually brought Askia Muhammad to power in the Songhai Empire."
    },
    {
        year: 1600,
        title: "Chartering of the East India Company",
        category: "Politics & Empires",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "Queen Elizabeth I granted a royal charter to the East India Company, initiating a period of corporate colonialism that would transform global trade and the history of India."
    },
    {
        year: 1600,
        title: "San Marino Constitution",
        category: "Politics & Empires",
        location: "San Marino",
        lat: 43.9356,
        lng: 12.4473,
        description: "The Republic of San Marino adopted its written constitution, the Leges Statutae Republicae Sancti Marini."
    },
    {
        year: 1603,
        title: "James VI and I Crowned",
        category: "Politics & Empires",
        location: "London, England",
        lat: 51.5074,
        lng: -0.1278,
        description: "James VI of Scotland became King James I of England and Ireland, uniting the crowns."
    },
    {
        year: 1603,
        title: "Establishment of the Tokugawa Shogunate",
        category: "Politics & Empires",
        location: "Edo (Tokyo), Japan",
        lat: 35.6895,
        lng: 139.6917,
        description: "Tokugawa Ieyasu became Shogun, ushering in the Edo period鈥攁n era of peace, stability, and strict isolationism in Japan."
    },
    {
        year: 1607,
        title: "Founding of Jamestown",
        category: "Politics & Empires",
        location: "Jamestown, USA",
        lat: 37.2110,
        lng: -76.7761,
        description: "The Virginia Company founded Jamestown, the first permanent English settlement in the Americas."
    },
    {
        year: 1644,
        title: "Chongzhen Emperor Commits Suicide",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9166,
        lng: 116.3907,
        description: "The last Ming emperor hanged himself on Jingshan Hill as rebel forces breached Beijing."
    },
    {
        year: 1644,
        title: "Beginning of the Qing Dynasty",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9042,
        lng: 116.4074,
        description: "Manchu forces breached the Great Wall and captured Beijing, marking the transition from the Ming Dynasty to the Qing Dynasty, the last imperial dynasty of China."
    },
    {
        year: 1776,
        title: "San Francisco Founded",
        category: "Politics & Empires",
        location: "San Francisco, USA",
        lat: 37.7749,
        lng: -122.4194,
        description: "Spanish colonists established the Presidio of San Francisco and the Mission San Francisco de As铆s."
    },
    {
        year: 1788,
        title: "US Constitution Ratified",
        category: "Politics & Empires",
        location: "Philadelphia, USA",
        lat: 39.9526,
        lng: -75.1652,
        description: "New Hampshire became the ninth state to ratify the document, making it the official law of the land."
    },
    {
        year: 1789,
        title: "George Washington inaugurated",
        category: "Politics & Empires",
        location: "New York City, USA",
        lat: 40.7128,
        lng: -74.0060,
        description: "George Washington took the oath of office as the first President of the United States."
    },
    {
        year: 1815,
        title: "Bol铆var's Jamaica Letter",
        category: "Politics & Empires",
        location: "Kingston, Jamaica",
        lat: 17.9711,
        lng: -76.7936,
        description: "While Europe was redrawing its borders at the Congress of Vienna after Waterloo, Sim贸n Bol铆var wrote his famous letter outlining the philosophical and political rationale for Latin American independence."
    },
    {
        year: 1815,
        title: "Congress of Vienna concludes",
        category: "Politics & Empires",
        location: "Vienna, Austria",
        lat: 48.2082,
        lng: 16.3738,
        description: "European powers reorganized the continent's borders after the downfall of Napoleon."
    },
    {
        year: 1822,
        title: "Independence of Brazil",
        category: "Politics & Empires",
        location: "Rio de Janeiro, Brazil",
        lat: -22.9068,
        lng: -43.1729,
        description: "Prince Dom Pedro declared Brazil's independence from Portugal, establishing the expansive Empire of Brazil."
    },
    {
        year: 1848,
        title: "Communist Manifesto",
        category: "Politics & Empires",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "Karl Marx and Friedrich Engels published their influential political document during a year of widespread European revolutions."
    },
    {
        year: 1848,
        title: "Seneca Falls Convention",
        category: "Politics & Empires",
        location: "Seneca Falls, USA",
        lat: 42.9106,
        lng: -76.7966,
        description: "The first women's rights convention was held, launching the women's suffrage movement in the United States."
    },
    {
        year: 1861,
        title: "Unification of Italy",
        category: "Politics & Empires",
        location: "Turin, Italy",
        lat: 45.0703,
        lng: 7.6869,
        description: "Victor Emmanuel II assumed the title of King of Italy to become the first king of a united Italy since the 6th century."
    },
    {
        year: 1861,
        title: "Emancipation Reform in Russia",
        category: "Politics & Empires",
        location: "St. Petersburg, Russia",
        lat: 59.9311,
        lng: 30.3609,
        description: "Tsar Alexander II issued the Emancipation Manifesto, freeing the serfs of the Russian Empire."
    },
    {
        year: 1861,
        title: "Xinyou Coup",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9166,
        lng: 116.3907,
        description: "While the US Civil War began and Italy unified, Empress Dowager Cixi launched a palace coup in China, seizing control of the Qing Dynasty for the next half-century."
    },
    {
        year: 1863,
        title: "The Emancipation Proclamation",
        category: "Politics & Empires",
        location: "Washington D.C., USA",
        lat: 38.8951,
        lng: -77.0364,
        description: "President Abraham Lincoln issued an executive order changing the legal status of millions of enslaved people in the Confederate states from 'slave' to 'free'."
    },
    {
        year: 1867,
        title: "Canadian Confederation",
        category: "Politics & Empires",
        location: "Ottawa, Canada",
        lat: 45.4215,
        lng: -75.6972,
        description: "The British North America Act united three British colonies into a single dominion, effectively creating the modern nation of Canada."
    },
    {
        year: 1868,
        title: "Meiji Restoration",
        category: "Politics & Empires",
        location: "Kyoto, Japan",
        lat: 35.0116,
        lng: 135.7681,
        description: "An event that restored practical imperial rule to the Empire of Japan under Emperor Meiji, leading to rapid modernization."
    },
    {
        year: 1868,
        title: "14th Amendment Ratified",
        category: "Politics & Empires",
        location: "Washington D.C., USA",
        lat: 38.8951,
        lng: -77.0364,
        description: "The US Constitution was amended to grant citizenship to all persons born or naturalized in the United States."
    },
    {
        year: 1868,
        title: "First TUC in Manchester",
        category: "Politics & Empires",
        location: "Manchester, UK",
        lat: 53.4808,
        lng: -2.2426,
        description: "The first Trades Union Congress was held, marking a pivotal moment in the organized labor movement."
    },
    {
        year: 1884,
        title: "The Berlin Conference",
        category: "Politics & Empires",
        location: "Berlin, Germany",
        lat: 52.5200,
        lng: 13.4050,
        description: "European powers met to negotiate and formalize the 'Scramble for Africa,' partitioning the continent into colonial territories without African representation."
    },
    {
        year: 1885,
        title: "Congo Free State Established",
        category: "Politics & Empires",
        location: "Kinshasa, DRC",
        lat: -4.4419,
        lng: 15.2663,
        description: "Following the Berlin Conference, King Leopold II of Belgium secured personal ownership of the vast Congo Basin, leading to a brutal extractive regime."
    },
    {
        year: 1917,
        title: "Balfour Declaration",
        category: "Politics & Empires",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "The British government announced support for the establishment of a 'national home for the Jewish people' in Palestine."
    },
    {
        year: 1919,
        title: "May Fourth Movement",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9042,
        lng: 116.4074,
        description: "Mass student protests erupted in Beijing against the Treaty of Versailles, sparking a major cultural and political awakening in China."
    },
    {
        year: 1928,
        title: "Kellogg-Briand Pact",
        category: "Politics & Empires",
        location: "Paris, France",
        lat: 48.8566,
        lng: 2.3522,
        description: "A multilateral agreement attempting to eliminate war as an instrument of national policy."
    },
    {
        year: 1945,
        title: "Founding of the United Nations",
        category: "Politics & Empires",
        location: "San Francisco, USA",
        lat: 37.7749,
        lng: -122.4194,
        description: "The UN Charter was signed by 50 countries, establishing the global intergovernmental organization."
    },
    {
        year: 1945,
        title: "Founding of the United Nations",
        category: "Politics & Empires",
        location: "San Francisco, USA",
        lat: 37.7749,
        lng: -122.4194,
        description: "In the wake of WWII, 51 countries signed the UN Charter to promote international cooperation and prevent future global conflicts."
    },
    {
        year: 1945,
        title: "Indonesian Declaration of Independence",
        category: "Politics & Empires",
        location: "Jakarta, Indonesia",
        lat: -6.2088,
        lng: 106.8456,
        description: "Days after the atomic bombings and the surrender of Japan, Sukarno and Hatta declared the independence of Indonesia, sparking a four-year diplomatic and armed resistance against the returning Dutch."
    },
    {
        year: 1945,
        title: "Yalta Conference",
        category: "Politics & Empires",
        location: "Yalta, Crimea",
        lat: 44.4952,
        lng: 34.1663,
        description: "Churchill, Roosevelt, and Stalin met to discuss the postwar reorganization of Germany and Europe."
    },
    {
        year: 1949,
        title: "Founding of the PRC",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9042,
        lng: 116.4074,
        description: "Mao Zedong proclaimed the establishment of the People's Republic of China from the Gate of Heavenly Peace in Tiananmen Square."
    },
    {
        year: 1955,
        title: "Bandung Conference",
        category: "Politics & Empires",
        location: "Bandung, Indonesia",
        lat: -6.9175,
        lng: 107.6191,
        description: "Leaders from 29 Asian and African nations met to promote economic and cultural cooperation and oppose colonialism, leading to the Non-Aligned Movement."
    },
    {
        year: 1957,
        title: "Independence of Malaya",
        category: "Politics & Empires",
        location: "Kuala Lumpur, Malaysia",
        lat: 3.1390,
        lng: 101.6869,
        description: "The Federation of Malaya officially gained its independence from the British Empire."
    },
    {
        year: 1957,
        title: "Independence of Ghana",
        category: "Politics & Empires",
        location: "Accra, Ghana",
        lat: 5.6037,
        lng: -0.1870,
        description: "Led by Kwame Nkrumah, Ghana became the first sub-Saharan African nation to declare independence from European colonization."
    },
    {
        year: 1957,
        title: "Treaty of Rome",
        category: "Politics & Empires",
        location: "Rome, Italy",
        lat: 41.9028,
        lng: 12.4964,
        description: "The treaty established the European Economic Community, a major step towards modern European integration."
    },
    {
        year: 1960,
        title: "The Year of Africa",
        category: "Politics & Empires",
        location: "Lagos, Nigeria",
        lat: 6.5244,
        lng: 3.3792,
        description: "Seventeen African nations gained their independence from colonial rule in 1960, marking a turning point in the continent's modern history."
    },
    {
        year: 1969,
        title: "Al-Fateh Revolution",
        category: "Politics & Empires",
        location: "Tripoli, Libya",
        lat: 32.8892,
        lng: 13.1906,
        description: "In the same year humanity landed on the moon and Woodstock celebrated peace, a 27-year-old military officer named Muammar Gaddafi led a bloodless coup d'茅tat to overthrow King Idris of Libya."
    },
    {
        year: 1969,
        title: "Stonewall Riots",
        category: "Politics & Empires",
        location: "New York City, USA",
        lat: 40.7336,
        lng: -74.0027,
        description: "A series of spontaneous protests by members of the gay community in response to a police raid at the Stonewall Inn."
    },
    {
        year: 1978,
        title: "Economic Reforms Initiated",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9042,
        lng: 116.4074,
        description: "Under Deng Xiaoping, China launched its 'Reform and Opening-up' policy, propelling the nation to become a global economic superpower."
    },
    {
        year: 1989,
        title: "Taif Agreement",
        category: "Politics & Empires",
        location: "Taif, Saudi Arabia",
        lat: 21.2703,
        lng: 40.4158,
        description: "While the Berlin Wall fell and the Velvet Revolution swept Eastern Europe, an agreement was reached in Saudi Arabia that effectively ended the devastating 15-year Lebanese Civil War."
    },
    {
        year: 1989,
        title: "Tiananmen Square protests",
        category: "Politics & Empires",
        location: "Beijing, China",
        lat: 39.9055,
        lng: 116.3976,
        description: "Student-led demonstrations in Beijing culminated in a violent military crackdown."
    },
    {
        year: 1989,
        title: "Velvet Revolution",
        category: "Politics & Empires",
        location: "Prague, Czechoslovakia",
        lat: 50.0755,
        lng: 14.4378,
        description: "A non-violent transition of power in Czechoslovakia that ended 41 years of one-party rule."
    },
    {
        year: 1990,
        title: "Reunification of Germany",
        category: "Politics & Empires",
        location: "Berlin, Germany",
        lat: 52.5200,
        lng: 13.4050,
        description: "East and West Germany were officially reunited into a single sovereign nation."
    },
    {
        year: 1990,
        title: "Release of Nelson Mandela",
        category: "Politics & Empires",
        location: "Cape Town, South Africa",
        lat: -33.9249,
        lng: 18.4241,
        description: "Nelson Mandela was released from Victor Verster Prison after 27 years of incarceration, signaling the beginning of the end of apartheid in South Africa."
    },
    {
        year: -2500,
        title: "Peak of Mohenjo-Daro",
        category: "Science & Exploration",
        location: "Sindh, Pakistan",
        lat: 27.3292,
        lng: 68.1388,
        description: "The Indus Valley Civilization reached its zenith, with Mohenjo-Daro boasting advanced urban planning, drainage systems, and large public baths."
    },
    {
        year: -196,
        title: "Rosetta Stone Carved",
        category: "Science & Exploration",
        location: "Memphis, Egypt",
        lat: 29.8490,
        lng: 31.2536,
        description: "A decree was inscribed on the Rosetta Stone in three scripts, which millennia later became the crucial key to deciphering Egyptian hieroglyphs."
    },
    {
        year: 476,
        title: "Aryabhata Born",
        category: "Science & Exploration",
        location: "Pataliputra, India",
        lat: 25.6110,
        lng: 85.1440,
        description: "The great Indian mathematician and astronomer Aryabhata was born in the Gupta Empire."
    },
    {
        year: 1000,
        title: "Leif Erikson Reaches Vinland",
        category: "Science & Exploration",
        location: "L'Anse aux Meadows, Canada",
        lat: 51.5952,
        lng: -55.5312,
        description: "The Norse explorer Leif Erikson established a settlement in North America nearly 500 years before the voyages of Columbus."
    },
    {
        year: 1400,
        title: "Sankore University Peak",
        category: "Science & Exploration",
        location: "Timbuktu, Mali",
        lat: 16.7666,
        lng: -3.0026,
        description: "The Sankore Madrasah in Timbuktu reached its zenith as an Islamic intellectual and spiritual center, housing hundreds of thousands of manuscripts."
    },
    {
        year: 1405,
        title: "First Voyage of Zheng He",
        category: "Science & Exploration",
        location: "Suzhou, China",
        lat: 31.2989,
        lng: 120.5853,
        description: "The Ming Admiral Zheng He embarked on the first of seven massive naval expeditions to promote Chinese prestige and establish trade routes across the Indian Ocean."
    },
    {
        year: 1440,
        title: "Invention of the Printing Press",
        category: "Science & Exploration",
        location: "Mainz, Germany",
        lat: 50.0000,
        lng: 8.2667,
        description: "Johannes Gutenberg invented the movable-type printing press, sparking a revolution in the spread of knowledge and literacy."
    },
    {
        year: 1453,
        title: "Gutenberg Printing Press Begins",
        category: "Science & Exploration",
        location: "Mainz, Germany",
        lat: 49.9929,
        lng: 8.2473,
        description: "Johannes Gutenberg essentially finalized the development of his movable-type printing press, sparking the Printing Revolution."
    },
    {
        year: 1492,
        title: "Discovery of the New World",
        category: "Science & Exploration",
        location: "Bahamas",
        lat: 24.0625,
        lng: -74.5262,
        description: "Explorer Christopher Columbus completes his first voyage across the Atlantic Ocean, landing in the Americas."
    },
    {
        year: 1500,
        title: "Discovery of Brazil",
        category: "Science & Exploration",
        location: "Porto Seguro, Brazil",
        lat: -16.4497,
        lng: -39.0647,
        description: "A Portuguese fleet commanded by Pedro 脕lvares Cabral landed in South America, claiming the territory of Brazil for Portugal."
    },
    {
        year: 1517,
        title: "Fern茫o Pires de Andrade in China",
        category: "Science & Exploration",
        location: "Guangzhou, China",
        lat: 23.1291,
        lng: 113.2644,
        description: "A Portuguese merchant established the first direct European sea trade contact with Ming Dynasty China."
    },
    {
        year: 1543,
        title: "Publication of Copernican Theory",
        category: "Science & Exploration",
        location: "Nuremberg, Germany",
        lat: 49.4521,
        lng: 11.0767,
        description: "Nicolaus Copernicus published 'De revolutionibus orbium coelestium,' proposing that the Earth revolves around the Sun, launching the Scientific Revolution."
    },
    {
        year: 1543,
        title: "De humani corporis fabrica",
        category: "Science & Exploration",
        location: "Basel, Switzerland",
        lat: 47.5596,
        lng: 7.5886,
        description: "Andreas Vesalius published his foundational set of books on human anatomy."
    },
    {
        year: 1644,
        title: "Principles of Philosophy",
        category: "Science & Exploration",
        location: "Amsterdam, Netherlands",
        lat: 52.3676,
        lng: 4.9041,
        description: "Ren茅 Descartes published his seminal physics and philosophy treatise, establishing a mechanistic view of the universe."
    },
    {
        year: 1776,
        title: "Wealth of Nations published",
        category: "Science & Exploration",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "Adam Smith published his magnum opus, fundamentally shaping modern economic theory."
    },
    {
        year: 1789,
        title: "Discovery of Uranium",
        category: "Science & Exploration",
        location: "Berlin, Germany",
        lat: 52.5200,
        lng: 13.4050,
        description: "Martin Heinrich Klaproth discovered the element uranium while studying the mineral pitchblende."
    },
    {
        year: 1804,
        title: "Lewis and Clark Expedition",
        category: "Science & Exploration",
        location: "St. Louis, USA",
        lat: 38.6270,
        lng: -90.1994,
        description: "Meriwether Lewis and William Clark departed from St. Louis to explore and map the newly acquired western portion of the United States."
    },
    {
        year: 1859,
        title: "Publication of On the Origin of Species",
        category: "Science & Exploration",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "Charles Darwin published his seminal work on the theory of evolution by natural selection, revolutionizing biology and the understanding of human origins."
    },
    {
        year: 1868,
        title: "Discovery of Helium",
        category: "Science & Exploration",
        location: "Guntur, India",
        lat: 16.3067,
        lng: 80.4365,
        description: "French astronomer Pierre Janssen discovered a new element, Helium, in the solar spectrum during a solar eclipse."
    },
    {
        year: 1869,
        title: "First Transcontinental Railroad",
        category: "Science & Exploration",
        location: "Promontory Summit, USA",
        lat: 41.6186,
        lng: -112.5505,
        description: "The 'Golden Spike' was driven, connecting the Pacific Coast of the US with the existing Eastern rail network."
    },
    {
        year: 1869,
        title: "Launch of the Cutty Sark",
        category: "Science & Exploration",
        location: "Dumbarton, Scotland",
        lat: 55.9406,
        lng: -4.5682,
        description: "One of the last and fastest tea clippers to be built was launched, representing the pinnacle of sailing ship design."
    },
    {
        year: 1869,
        title: "Opening of the Suez Canal",
        category: "Science & Exploration",
        location: "Suez, Egypt",
        lat: 29.9667,
        lng: 32.5500,
        description: "The completion of the artificial sea-level waterway in Egypt connected the Mediterranean Sea to the Red Sea, drastically shortening maritime trade routes between Europe and Asia."
    },
    {
        year: 1869,
        title: "Periodic Table Created",
        category: "Science & Exploration",
        location: "St. Petersburg, Russia",
        lat: 59.9311,
        lng: 30.3609,
        description: "Dmitri Mendeleev presented the first successful periodic table of elements to the Russian Chemical Society."
    },
    {
        year: 1884,
        title: "Prime Meridian Established",
        category: "Science & Exploration",
        location: "Greenwich, UK",
        lat: 51.4800,
        lng: -0.0015,
        description: "The International Meridian Conference selected the Greenwich Meridian as the official prime meridian of the world."
    },
    {
        year: 1896,
        title: "Klondike Gold Rush",
        category: "Science & Exploration",
        location: "Dawson City, Canada",
        lat: 64.0601,
        lng: -139.4320,
        description: "The discovery of gold in the Yukon triggered a massive migration of prospectors into the harsh, freezing wilderness."
    },
    {
        year: 1903,
        title: "Wright Brothers' First Flight",
        category: "Science & Exploration",
        location: "Kitty Hawk, USA",
        lat: 36.0652,
        lng: -75.6980,
        description: "Orville and Wilbur Wright successfully completed the first sustained, controlled, powered heavier-than-air manned flight."
    },
    {
        year: 1911,
        title: "Discovery of Machu Picchu",
        category: "Science & Exploration",
        location: "Machu Picchu, Peru",
        lat: -13.1631,
        lng: -72.5450,
        description: "American explorer Hiram Bingham brought international attention to the 'Lost City of the Incas'."
    },
    {
        year: 1914,
        title: "Panama Canal opens",
        category: "Science & Exploration",
        location: "Panama Canal, Panama",
        lat: 9.1900,
        lng: -79.9225,
        description: "The engineering marvel officially opened, drastically reducing travel time between the Atlantic and Pacific Oceans."
    },
    {
        year: 1928,
        title: "Discovery of Penicillin",
        category: "Science & Exploration",
        location: "London, UK",
        lat: 51.5074,
        lng: -0.1278,
        description: "Alexander Fleming discovered the first true antibiotic, penicillin, which revolutionized medicine and saved millions of lives from bacterial infections."
    },
    {
        year: 1928,
        title: "First Transpacific Flight",
        category: "Science & Exploration",
        location: "Suva, Fiji",
        lat: -18.1248,
        lng: 178.4501,
        description: "Charles Kingsford Smith and his crew completed the first flight across the Pacific Ocean from the US to Australia."
    },
    {
        year: 1928,
        title: "Discovery of the Dirac Equation",
        category: "Science & Exploration",
        location: "Cambridge, UK",
        lat: 52.2053,
        lng: 0.1218,
        description: "Paul Dirac formulated his eponymous equation, successfully combining quantum mechanics and special relativity."
    },
    {
        year: 1953,
        title: "Summit of Mount Everest Reached",
        category: "Science & Exploration",
        location: "Mount Everest, Nepal",
        lat: 27.9881,
        lng: 86.9250,
        description: "Edmund Hillary and Tenzing Norgay became the first confirmed climbers to reach the summit of Mount Everest."
    },
    {
        year: 1953,
        title: "Discovery of DNA Structure",
        category: "Science & Exploration",
        location: "Cambridge, UK",
        lat: 52.2053,
        lng: 0.1218,
        description: "James Watson and Francis Crick, utilizing the data of Rosalind Franklin, identified the double-helix structure of the DNA molecule."
    },
    {
        year: 1957,
        title: "Launch of Sputnik 1",
        category: "Science & Exploration",
        location: "Baikonur Cosmodrome, Kazakhstan",
        lat: 45.9646,
        lng: 63.3052,
        description: "The Soviet Union launched the first artificial satellite into orbit, beginning the Space Age and the Space Race."
    },
    {
        year: 1957,
        title: "First ICBM Test",
        category: "Science & Exploration",
        location: "Baikonur, Kazakhstan",
        lat: 45.9646,
        lng: 63.3052,
        description: "The Soviet Union successfully tested the R-7 Semyorka, the world's first intercontinental ballistic missile."
    },
    {
        year: 1960,
        title: "First Working Laser",
        category: "Science & Exploration",
        location: "Malibu, USA",
        lat: 34.0259,
        lng: -118.7798,
        description: "Theodore Maiman operated the first functioning laser at Hughes Research Laboratories."
    },
    {
        year: 1969,
        title: "Creation of ARPANET",
        category: "Science & Exploration",
        location: "California, USA",
        lat: 34.0689,
        lng: -118.4452,
        description: "The first message was sent over ARPANET, the precursor to the modern Internet."
    },
    {
        year: 1969,
        title: "Apollo 11 Moon Landing",
        category: "Science & Exploration",
        location: "Florida, USA",
        lat: 28.5721,
        lng: -80.6480,
        description: "NASA's Apollo 11 mission successfully launches, leading to astronauts Neil Armstrong and Buzz Aldrin landing on the Moon."
    },
    {
        year: 1990,
        title: "First Proposal for WWW",
        category: "Science & Exploration",
        location: "Geneva, Switzerland",
        lat: 46.2330,
        lng: 6.0557,
        description: "Tim Berners-Lee published the formal proposal for the World Wide Web while working at CERN."
    },
    {
        year: 1990,
        title: "Hubble Space Telescope Launched",
        category: "Science & Exploration",
        location: "Florida, USA",
        lat: 28.5721,
        lng: -80.6480,
        description: "The Space Shuttle Discovery deployed the Hubble telescope into orbit, revolutionizing astrophysics."
    }
];
