import source from './locations.json' with { type: 'json' }
import { lessons } from './guide.js'
import { fieldNotes } from './field-notes.js'

const extra = [
  ['Temple Mount', 35.23555, 31.77858, true],
  ['Western Hill', 35.23003, 31.7741, true],
  ['Tyropoeon Valley', 35.23335, 31.77596, true],
  ['Mount Scopus', 35.2446, 31.7929, true],
  ['Transverse Valley', 35.2304, 31.77675, true],
  ['Sea of Galilee', 35.59, 32.804],
  ['Dead Sea', 35.48, 31.5],
  ['Jordan River', 35.557, 32.19],
  ['Mediterranean Sea', 34.16, 32.43],
  ['Jabbok', 35.76, 32.16],
  ['Arnon', 35.82, 31.46],
  ['Yarmuk', 35.75, 32.7],
  ['Kishon', 35.13, 32.64],
  ['Yarkon', 34.84, 32.103],
  ['Sidon', 35.37, 33.56],
  ['Zarephath', 35.293, 33.453],
  ['Damascus', 36.306, 33.514],
  ['Gadara', 35.68, 32.65],
  ['Rabbath Ammon', 35.932, 31.952],
  ['Heshbon', 35.807, 31.8],
  ['Medeba', 35.793, 31.716],
  ['Dibon', 35.775, 31.498],
  ['Aroer', 35.813, 31.474],
  ['Ramoth-gilead', 36.013, 32.5],
  ['Jabesh-gilead', 35.627, 32.401],
  ['Succoth', 35.621, 32.196],
  ['Mount Gilboa', 35.414, 32.504],
  ['Mount Nebo', 35.726, 31.767],
  ['Elah Valley', 34.954, 31.682],
  ['Aijalon Valley', 34.983, 31.856],
  ['Sorek Valley', 34.949, 31.765],
  ['Guvrin Valley', 34.88, 31.616],
  ['Lachish Valley', 34.795, 31.554],
]

const groups = [
  'Damascus|Rabbath Ammon|Heshbon|Medeba|Dibon|Aroer|Mount Nebo|Ramoth-gilead|Jabesh-gilead|Succoth',
  'Acco|Achzib|Aphek|Ashdod|Ashkelon|Caesarea|Dor|Ekron|Gath|Gaza|Joppa|Ladder of Tyre|Lod|Tyre|Sidon|Zarephath|Yarkon|Mediterranean Sea',
  'Adullam|Aijalon|Azekah|Beth Horon Lower|Beth Horon Upper|Beth Shemesh|Emmaus|Eshtaol|Gezer|Lachish|Maresha|Moresheth Gath|Sha’arayim|Socoh|Timnah|Zorah|Elah Valley|Aijalon Valley|Sorek Valley|Guvrin Valley|Lachish Valley',
  "Church of the Nativity|Ein Prat|Ephrath|Rachel's Tomb A|Rachel's Tomb B|The Pass|Bethlehem|Geba|Gibeah|Gibeon|Hebron|Herodium|Kiriath-Jearim|Michmash|Mizpah|Nebi Samwil|Ramah|Solomon's Pools|Tekoa",
  "Abraham's Hill|Bethel B|Ai (El-Maqatir)|Ai (Et-Tell)|Baal-hazor|Bethel|Bezek|Dothan|Jacob's Well|Lebonah|Mount Ebal|Mount Gerizim|Ophrah / Ephraim|Samaria|Shechem|Shiloh|Tirzah",
  'Beth-shean|Endor|Hill of Moreh|Ibleam|Jezreel|Jokneam|Megiddo|Mount Carmel|Mount Tabor|Nain|Ophrah|Rehob|Shunem|Taanach|Mount Gilboa|Kishon',
  'Church of Beatitudes|Kursi|Tabgha|Bet Kerem Valley|Bet Netofa Valley|Bethsaida|Cana|Capernaum|Chorazin|Cove of the Sower|Gamala|Gath Hepher|Gennesaret|Gergesa|Hannathon|Hippos|Horns of Hittim|Jotapata|Kammon Ridge|Kedesh Naphtali|Magdala|Mount Arbel|Mount Merom|Nazareth|Ramah Ridge|Sakhnin Valley|Sepphoris|Shimron|Tiberias|Turan Ridge|Turan Valley|Zefat|Sea of Galilee|Gadara',
  'Ijon|Rosh Pinna|Abel-beth-maacah|Alexandrium|Caesarea Philippi|Dan|Ein Gedi|Hazor|Hula Basin|Jericho|Jericho (NT)|Masada|Mount Hermon|Qumran|Dead Sea|Jordan River|Jabbok|Arnon|Yarmuk',
  'Arad|Beersheba|Gerar|Kadesh-barnea?',
  'Jerusalem',
].map((str) => str.replace('’', "'").split('|'))

const summaries = {
  Jerusalem: [
    'On a ridge between the Kidron and Hinnom valleys, David made Jerusalem his capital. Solomon built the temple on the higher hill to the north.',
    '2 Samuel 5:6–10',
    '2 Chronicles 3:1',
  ],
  'Sea of Galilee': [
    'The Jordan feeds this freshwater lake below sea level. Steep hills funnel sudden winds onto the water, where fishing villages once lined the shore.',
    'Mark 4:35–41',
  ],
  'Dead Sea': [
    'The Jordan ends in this deep, enclosed basin. Water escapes by evaporation, leaving salts behind. Springs along the western cliffs supported isolated oases.',
    'Genesis 14:3',
  ],
  'Mediterranean Sea': [
    'The western boundary of the land. Its open coastline offered few natural harbors, making ports such as Joppa especially important for inland cities.',
    'Numbers 34:6',
  ],
  'Jordan River': [
    'From the springs below Hermon, the Jordan flows through Galilee to the Dead Sea. Its meandering floodplain made east–west crossings difficult.',
    'Joshua 3:14–17',
  ],
  Nazareth: [
    'The Galilean town where Jesus grew up sits among hills overlooking the Jezreel Valley. The northern rim of the plain rises steeply here.',
    'Luke 4:16–30',
  ],
  Bethlehem: [
    'A town on the watershed ridge south of Jerusalem. Ruth gleaned in its fields, David was anointed here, and Luke records it as the birthplace of Jesus.',
    'Ruth 2:1–3',
    'Luke 2:4–7',
  ],
  Jericho: [
    'Springs sustain this oasis near the Jordan crossing. The ancient mound at Tell es-Sultan marks the settlement associated with Rahab and the conquest.',
    'Joshua 6:1–25',
  ],
  'Jericho (NT)': [
    'The later settlement lay southwest of the earlier mound, near the ascent to Jerusalem. Herod built a winter palace here. Luke recounts Jesus meeting Zacchaeus in Jericho.',
    'Luke 19:1–10',
  ],
  Capernaum: [
    'This fishing village on the northern shore became a center of Jesus’ ministry. He taught in its synagogue and healed a paralytic lowered through a roof.',
    'Mark 1:21–28',
    'Mark 2:1–12',
  ],
  'Caesarea Philippi': [
    'At the foot of Hermon a spring flows from a limestone cliff near ancient Banias. In this district Peter identified Jesus as the Messiah.',
    'Matthew 16:13–20',
  ],
  'Mount Hermon': [
    'Snowmelt and springs below this high northern massif supply the headwaters of the Jordan. The streams converge in the Hula Basin.',
    'Psalm 133:3',
  ],
  'Mount Ebal': [
    'The northern wall of the pass at Shechem. Joshua built an altar here, opposite Mount Gerizim.',
    'Joshua 8:30–35',
  ],
  'Mount Gerizim': [
    'The mountain south of Shechem was associated with covenant blessing and later became the Samaritan center of worship.',
    'Deuteronomy 11:29',
    'John 4:20',
  ],
  'Mount Gilboa': [
    'This ridge forms the southeastern edge of Jezreel. The spring of Harod rises at its base. Saul and his sons died on its slopes.',
    '1 Samuel 31:1–6',
  ],
  'Mount Nebo': [
    'From the plateau east of the Dead Sea, the land falls away toward the Jordan Valley. Deuteronomy describes Moses looking across the land from here.',
    'Deuteronomy 34:1–4',
  ],
  Jabbok: [
    'This eastern tributary cuts a deep course through Gilead. Jacob sent his family across the ford before wrestling through the night.',
    'Genesis 32:22–32',
  ],
  Arnon: [
    'A deep gorge cuts westward across the Moabite plateau to the Dead Sea. The river marked a boundary in Israel’s wilderness journey.',
    'Numbers 21:13',
  ],
  Yarmuk: [
    'A major tributary from the east, the Yarmuk enters the Jordan just south of the Sea of Galilee. Its gorge separates the Golan from Gilead.',
  ],
  Kishon: [
    'This stream drains the northwestern Jezreel Valley toward the sea beside Carmel. The song of Deborah recalls the torrent sweeping away the enemy.',
    'Judges 5:21',
  ],
  Yarkon: [
    'Springs near Aphek feed this river across Sharon. Wet ground along its course channeled ancient northbound traffic toward the headwaters.',
  ],
  'Elah Valley': [
    'The route from Gath led up the Elah toward the ridge south of Jerusalem. Near Socoh, armies faced each other from opposite slopes.',
    '1 Samuel 17:1–3',
  ],
  'Aijalon Valley': [
    'The easiest approach from Joppa to the Benjamin Plateau climbed out of this valley by the way of Beth-horon.',
    'Joshua 10:10–12',
  ],
  'Sorek Valley': [
    'This passage between the coast and the hills was Samson’s country. Timnah, Zorah and Beth Shemesh overlook its course.',
    'Judges 16:4',
  ],
  'Guvrin Valley': [
    'This foothill valley crosses the north–south route near Maresha, connecting the coastal approaches with the highlands.',
    '2 Chronicles 14:9–10',
  ],
  'Lachish Valley': [
    'The southernmost of the five main valleys of the Shephelah offered a way inland from Gaza toward Hebron.',
  ],
  Dan: [
    'Formerly Laish, this settlement gave its name to the northern limit of Israel. Springs nearby feed the upper Jordan. Jeroboam placed a royal sanctuary here.',
    'Judges 18:27–29',
    '1 Kings 12:28–30',
  ],
  Bethsaida: [
    'A fishing settlement near the Jordan’s entry into the lake. John identifies it as the hometown of Philip, Andrew and Peter. Its exact site is debated.',
    'John 1:44',
  ],
  Cana: [
    'A town in the hills of Lower Galilee associated with the wedding at which Jesus turned water into wine. Several locations have been proposed.',
    'John 2:1–11',
  ],
  Tiberias: [
    'Herod Antipas founded this city on the western shore near hot springs. The lake also came to be called the Sea of Tiberias.',
    'John 6:1',
  ],
  Magdala: [
    'A lakeside settlement just north of Tiberias, at the edge of the Gennesaret plain. Its name is traditionally associated with Mary Magdalene.',
  ],
  Gennesaret: [
    'A fertile plain along the northwestern shore. The disciples landed here after crossing the lake.',
    'Matthew 14:34–36',
  ],
  Chorazin: [
    'The hillside settlement north of Capernaum is named alongside Bethsaida in Jesus’ warning to the towns of Galilee.',
    'Matthew 11:21',
  ],
  'Gath Hepher': [
    'The town of Jonah lies among the low ridges north of Nazareth, inland from the route to the coast.',
    '2 Kings 14:25',
  ],
  'Horns of Hittim': [
    'Two peaks of an extinct volcano rise above the western approach to Galilee. The international road detoured around them toward Arbel.',
  ],
  Sepphoris: [
    'This urban center in Lower Galilee oversaw regional commerce and government in the Roman period. Nazareth lies a short distance south.',
  ],
  Zefat: [
    'Also called Safed, this prominent hilltop in Upper Galilee illustrates how far a hill city can be seen.',
    'Matthew 5:14',
  ],
  Hazor: [
    'This large city overlooked the route along the western side of the Hula Basin. A center of resistance to Joshua, it was later fortified by Solomon.',
    'Joshua 11:10',
    '1 Kings 9:15',
  ],
  'Abel-beth-maacah': [
    'An approach to the international highway from the north. Here a wise woman negotiated with Joab during Sheba’s revolt.',
    '2 Samuel 20:14–22',
  ],
  Tyre: [
    'An important Phoenician port. Hiram supplied David with cedar and skilled builders for his palace in Jerusalem.',
    '2 Samuel 5:11',
  ],
  Sidon: [
    'A Phoenician harbor north of Tyre. Its coastal district included Zarephath, where Elijah stayed during the drought.',
    '1 Kings 17:8–16',
  ],
  Damascus: [
    'An oasis beyond the mountains to the northeast. The roads leading through Galilee connected the coast and Egypt with this center of Aram.',
    'Acts 9:1–9',
  ],
  Ashdod: [
    'The Philistines brought the ark here from Ebenezer and placed it in the temple of Dagon. Ashdod lay on the southern coastal corridor.',
    '1 Samuel 5:1–8',
  ],
  Ashkelon: [
    'A principal port of the five Philistine city-states. Its coastal location linked the inland plain to maritime trade.',
    'Judges 14:19',
  ],
  Ekron: [
    'The last Philistine city to receive the ark before it was sent east toward Beth Shemesh.',
    '1 Samuel 5:10–12',
  ],
  Gath: [
    'Goliath’s hometown stood at the mouth of the Elah Valley, controlling a way into the foothills of Judah.',
    '1 Samuel 17:4',
  ],
  Jezreel: [
    'An elevated site commanding the eastern reach of the valley. Naboth’s vineyard stood near the royal residence of Ahab.',
    '1 Kings 21:1–3',
  ],
  Dothan: [
    'This pass connects Samaria with the valley to the north. Joseph’s brothers sold him to a passing caravan near here.',
    'Genesis 37:17–28',
  ],
  Tirzah: [
    'The early northern capital stood northeast of Shechem, near a valley descending toward the Jordan. Omri moved the capital to Samaria.',
    '1 Kings 16:23–24',
  ],
  "Jacob's Well": [
    'At the eastern entrance to the pass below Gerizim, Jesus spoke with a Samaritan woman about water and worship.',
    'John 4:5–26',
  ],
  Gibeon: [
    'The western approach to the Benjamin Plateau passed this city. Its inhabitants made a treaty with Joshua by presenting themselves as distant travelers.',
    'Joshua 9:3–15',
  ],
  Gibeah: [
    'A high site on the ridge north of Jerusalem, guarding the southern approach to the Benjamin Plateau. It was Saul’s home.',
    '1 Samuel 10:26',
  ],
  Geba: [
    'Across the ravine from Michmash, Geba guarded the eastern approach to the Benjamin Plateau.',
    '1 Samuel 13:16',
  ],
  Mizpah: [
    'A northern defense of the Benjamin Plateau. Asa fortified it with material taken from Ramah.',
    '1 Kings 15:22',
  ],
  Azekah: [
    'This stronghold overlooked the Elah Valley near the Philistine camp and guarded a crossroads into Judah.',
    '1 Samuel 17:1',
  ],
  Adullam: [
    'A site at the eastern end of the Elah Valley. David took refuge in a cave nearby when fleeing Saul.',
    '1 Samuel 22:1–2',
  ],
  Tekoa: [
    'A fortified town on the wilderness side of the Judean ridge. The prophet Amos worked among its shepherds.',
    'Amos 1:1',
  ],
  Herodium: [
    'A palace fortress built by Herod the Great southeast of Bethlehem. Its distinctive cone rises at the edge of the wilderness.',
  ],
  Qumran: [
    'Beside the northwestern shore of the Dead Sea, caves near this settlement preserved manuscripts known today as the Dead Sea Scrolls.',
  ],
  Masada: [
    'An isolated rock plateau overlooking the western shore of the Dead Sea. Herod built palaces and fortifications here. It later became a last stronghold against Rome.',
  ],
  'Hinnom Valley': [
    'A deep valley separating Jerusalem from the watershed road. It runs south along the western side of the city, then bends east below the southern hill.',
    '2 Kings 23:10',
  ],
  'Kidron Valley': [
    'The deep valley east of the Old City separates the temple platform from the Mount of Olives. Jesus crossed it on the way to the garden.',
    'John 18:1',
  ],
  'Western Hill': [
    'The city expanded west onto this hill. Its traditional name Mount Zion should be distinguished from earlier biblical uses of Zion.',
  ],
  'Tyropoeon Valley': [
    'This central depression separated the western hill from the eastern ridge and descended toward Siloam. Later building has obscured much of the valley.',
  ],
  'Western Wall': [
    'The exposed retaining wall belongs to the great platform built around the Temple Mount. Other portions continue beneath the present streets.',
  ],
  'Dome of the Rock': [
    'An early Islamic shrine on the raised platform of the Temple Mount. Its position is a useful landmark for studying the earlier precinct.',
  ],
  'Pool of Bethesda': [
    'The pools lay north of the temple precinct near the Sheep Gate. John describes a healing beside a pool with five covered walkways.',
    'John 5:1–9',
  ],
  "Robinson's Arch": [
    'Remains of an elevated entrance near the southwest corner of the temple platform, approached from the central valley below.',
  ],
  "Warren's Shaft": [
    'A vertical passage in the water system above the Gihon. Its connection with the capture of the Jebusite city has been debated.',
    '2 Samuel 5:8',
  ],
  'Broad Wall': [
    'A substantial defensive wall on the Western Hill, associated with the expansion of Jerusalem in Hezekiah’s time.',
  ],
  'Garden Tomb': [
    'A rock-cut tomb north of the Old City. It is one of the proposed locations associated with Jesus’ burial; the identification is disputed.',
  ],
  'Ch. of the Holy Sepulcher': [
    'The traditional location of the crucifixion and burial of Jesus. Compare the site with the proposed line of the ancient city wall.',
    'John 19:17–20',
  ],
  Antonia: [
    'This fortress at the northwestern corner of the temple enclosure allowed a garrison to watch the precinct and reach its courts.',
    'Acts 21:31–35',
  ],
}

const studyStops = lessons.flatMap((lesson) => lesson.stops)
export const waterNames = [
  'Mediterranean Sea',
  'Sea of Galilee',
  'Jordan River',
  'Dead Sea',
  'Jabbok',
  'Arnon',
  'Yarmuk',
  'Kishon',
  'Yarkon',
]
export const places = [...source.places, ...extra].map(([name, x, y, city = false]) => {
  const lesson = city ? 9 : groups.findIndex((group) => group.includes(name))
  if (lesson < 0) throw Error(`No region for ${name}`)
  const stop = studyStops.find((s) => s[0] === name)
  const type = waterNames.includes(name)
    ? 'water'
    : /^(Mount |Hill of |Horns of )|Ridge$/.test(name)
      ? 'mountain'
      : /Valley$|Basin$/.test(name)
        ? 'valley'
        : city
          ? 'site'
          : 'place'
  const region =
    name === 'Jerusalem'
      ? 'Hill Country of Judah'
      : city
        ? 'Jerusalem'
        : lesson === 0
          ? 'Transjordan'
          : lessons[lesson].title
  const notes = summaries[name] || (stop && [stop[2], stop[3]])
  return {
    name,
    x,
    y,
    city,
    lesson,
    type,
    region,
    description: notes?.[0] || fieldNotes[name],
    refs: notes?.slice(1) ?? [],
  }
})
export const byName = Object.fromEntries(places.map((p) => [p.name, p]))
export const lines = source.lines
export const artFor = (p) => (p.name === 'Jerusalem' || p.city ? 'jerusalem' : lessons[p.lesson].art)
