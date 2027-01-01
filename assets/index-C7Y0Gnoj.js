(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function i(e){return window.atlasResource?window.atlasResource(e):`/biblical-earth/`+e.slice(1)}var a={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},o=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{t[e]!=null&&r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=o(e);r.appendChild(t)}),r},s=(e,t={})=>o([`svg`,{...a,...t},e]),e=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],t=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],n=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],r=[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`}]],c=[[`path`,{d:`M20 6 9 17l-5-5`}]],l=[[`path`,{d:`m6 9 6 6 6-6`}]],u=[[`path`,{d:`m15 18-6-6 6-6`}]],d=[[`path`,{d:`m9 18 6-6-6-6`}]],f=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`}],[`path`,{d:`M12 17h.01`}]],p=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`}]],m=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],h=[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],g=[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`}],[`path`,{d:`M10 9H8`}],[`path`,{d:`M16 13H8`}],[`path`,{d:`M16 17H8`}]],_=[[`path`,{d:`M10 18v-7`}],[`path`,{d:`M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`}],[`path`,{d:`M14 18v-7`}],[`path`,{d:`M18 18v-7`}],[`path`,{d:`M3 22h18`}],[`path`,{d:`M6 18v-7`}]],v=[[`rect`,{width:`8`,height:`18`,x:`3`,y:`3`,rx:`1`}],[`path`,{d:`M7 3v18`}],[`path`,{d:`M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z`}]],y=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],b=[[`line`,{x1:`2`,x2:`5`,y1:`12`,y2:`12`}],[`line`,{x1:`19`,x2:`22`,y1:`12`,y2:`12`}],[`line`,{x1:`12`,x2:`12`,y1:`2`,y2:`5`}],[`line`,{x1:`12`,x2:`12`,y1:`19`,y2:`22`}],[`circle`,{cx:`12`,cy:`12`,r:`7`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],x=[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],S=[[`path`,{d:`M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0`}],[`path`,{d:`M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197`}],[`circle`,{cx:`12`,cy:`8`,r:`2`}]],C=[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`}],[`path`,{d:`M15 5.764v15`}],[`path`,{d:`M9 3.236v15`}]],w=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],T=[[`path`,{d:`M5 12h14`}]],E=[[`path`,{d:`M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z`}]],D=[[`path`,{d:`M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z`}]],O=[[`path`,{d:`M20.341 6.484A10 10 0 0 1 10.266 21.85`}],[`path`,{d:`M3.659 17.516A10 10 0 0 1 13.74 2.152`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`circle`,{cx:`19`,cy:`5`,r:`2`}],[`circle`,{cx:`5`,cy:`19`,r:`2`}]],k=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],A=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],j=[[`path`,{d:`M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15`}],[`circle`,{cx:`18`,cy:`19`,r:`3`}],[`circle`,{cx:`6`,cy:`5`,r:`3`}]],M=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],N=[[`path`,{d:`M2 12q2.5 2 5 0t5 0 5 0 5 0`}],[`path`,{d:`M2 19q2.5 2 5 0t5 0 5 0 5 0`}],[`path`,{d:`M2 5q2.5 2 5 0t5 0 5 0 5 0`}]],ee=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],te={places:[[`Abraham's Hill`,35.244895,31.922642,!1],[`Bethel B`,35.221984,31.913447,!1],[`Church of Beatitudes`,35.555971,32.881172,!1],[`Church of the Nativity`,35.206498,31.704494,!1],[`Ein Prat`,35.304889,31.832539,!1],[`Ephrath`,35.296054,31.830714,!1],[`Ijon`,35.590657,33.344034,!1],[`Kursi`,35.650708,32.826172,!1],[`Rachel's Tomb A`,35.268987,31.842486,!1],[`Rachel's Tomb B`,35.201796,31.718794,!1],[`Rosh Pinna`,35.545698,32.971945,!1],[`Tabgha`,35.550192,32.872679,!1],[`The Pass`,35.25891,31.871484,!1],[`Abel-beth-maacah`,35.581011,33.259358,!1],[`Acco`,35.088981,32.921194,!1],[`Achzib`,35.102385,33.048181,!1],[`Adullam`,35.002199,31.650179,!1],[`Ai (El-Maqatir)`,35.250116,31.915427,!1],[`Ai (Et-Tell)`,35.261548,31.916606,!1],[`Aijalon`,35.029998,31.837295,!1],[`Alexandrium`,35.462412,32.096202,!1],[`Aphek`,34.932246,32.104091,!1],[`Arad`,35.126467,31.280695,!1],[`Ashdod`,34.658518,31.756062,!1],[`Ashkelon`,34.547842,31.662621,!1],[`Azekah`,34.937056,31.700855,!1],[`Baal-hazor`,35.28689,31.978577,!1],[`Beersheba`,34.841171,31.24487,!1],[`Bet Kerem Valley`,35.332109,32.936853,!1],[`Bet Netofa Valley`,35.330886,32.809294,!1],[`Beth Horon Lower`,35.084671,31.895257,!1],[`Beth Horon Upper`,35.112622,31.886134,!1],[`Beth-shean`,35.503412,32.5045,!1],[`Bethel`,35.238639,31.926641,!1],[`Bethlehem`,35.201253,31.706344,!1],[`Bethsaida`,35.627223,32.910138,!1],[`Beth Shemesh`,34.975594,31.751157,!1],[`Bezek`,35.405634,32.376822,!1],[`Caesarea`,34.892602,32.498947,!1],[`Caesarea Philippi`,35.692839,33.246308,!1],[`Cana`,35.304409,32.82228,!1],[`Capernaum`,35.574764,32.88093,!1],[`Chorazin`,35.564854,32.911429,!1],[`Cove of the Sower`,35.5602,32.874059,!1],[`Dan`,35.653399,33.248761,!1],[`Dor`,34.916782,32.616293,!1],[`Dothan`,35.238331,32.412929,!1],[`Ein Gedi`,35.38314,31.452365,!1],[`Ekron`,34.849762,31.77894,!1],[`Emmaus`,34.988968,31.838846,!1],[`Endor`,35.418039,32.657349,!1],[`Eshtaol`,35.008513,31.783065,!1],[`Gamala`,35.736815,32.900601,!1],[`Gath`,34.847564,31.701629,!1],[`Gath Hepher`,35.319422,32.738698,!1],[`Gaza`,34.391012,31.460001,!1],[`Geba`,35.263882,31.857381,!1],[`Gennesaret`,35.539991,32.86953,!1],[`Gerar`,34.607115,31.382017,!1],[`Gergesa`,35.645402,32.811048,!1],[`Gezer`,34.920019,31.859197,!1],[`Gibeah`,35.231613,31.822973,!1],[`Gibeon`,35.185632,31.845932,!1],[`Hannathon`,35.257549,32.785873,!1],[`Hazor`,35.568119,33.018833,!1],[`Hebron`,35.110969,31.524657,!1],[`Herodium`,35.24285,31.665921,!1],[`Hill of Moreh`,35.360606,32.615638,!1],[`Hippos`,35.659838,32.778227,!1],[`Horns of Hittim`,35.461955,32.798503,!1],[`Hula Basin`,35.607362,33.127287,!1],[`Ibleam`,35.292366,32.444903,!1],[`Jacob's Well`,35.28561,32.209452,!1],[`Jericho (NT)`,35.433759,31.853621,!1],[`Jericho`,35.444346,31.871775,!1],[`Jerusalem`,35.232357,31.779418,!1],[`Jezreel`,35.330512,32.557138,!1],[`Jokneam`,35.109058,32.66406,!1],[`Joppa`,34.753432,32.054474,!1],[`Jotapata`,35.271582,32.839352,!1],[`Kadesh-barnea?`,34.368038,30.668875,!1],[`Kammon Ridge`,35.361888,32.90689,!1],[`Kedesh Naphtali`,35.526484,33.11386,!1],[`Kiriath-Jearim`,35.098149,31.80962,!1],[`Lachish`,34.851153,31.566767,!1],[`Ladder of Tyre`,35.152661,33.089922,!1],[`Lebonah`,35.241737,32.07102,!1],[`Lod`,34.886298,31.945862,!1],[`Magdala`,35.515691,32.82502,!1],[`Maresha`,34.898285,31.59257,!1],[`Masada`,35.354534,31.315588,!1],[`Megiddo`,35.184213,32.585299,!1],[`Michmash`,35.277891,31.871486,!1],[`Mizpah`,35.217202,31.885035,!1],[`Moresheth Gath`,34.909823,31.633715,!1],[`Mount Arbel`,35.498873,32.821953,!1],[`Mount Ebal`,35.275005,32.232011,!1],[`Mount Gerizim`,35.274048,32.200473,!1],[`Mount Hermon`,35.888741,33.417573,!1],[`Mount Merom`,35.387972,33.003148,!1],[`Mount Tabor`,35.389367,32.686977,!1],[`Mount Carmel`,35.088047,32.672895,!1],[`Nain`,35.348742,32.631155,!1],[`Nazareth`,35.298091,32.702377,!1],[`Nebi Samwil`,35.180638,31.83259,!1],[`Ophrah`,35.325727,32.633888,!1],[`Ophrah / Ephraim`,35.299215,31.954621,!1],[`Qumran`,35.45917,31.741691,!1],[`Ramah`,35.23251,31.854214,!1],[`Ramah Ridge`,35.309252,32.948298,!1],[`Rehob`,35.497802,32.456603,!1],[`Sakhnin Valley`,35.346415,32.867017,!1],[`Samaria`,35.192476,32.276965,!1],[`Sepphoris`,35.279705,32.753625,!1],[`Sha'arayim`,34.957453,31.696589,!1],[`Shechem`,35.282579,32.213573,!1],[`Shiloh`,35.289579,32.056165,!1],[`Shimron`,35.213832,32.70386,!1],[`Shunem`,35.335437,32.608094,!1],[`Socoh`,34.975769,31.681318,!1],[`Solomon's Pools`,35.167221,31.689692,!1],[`Taanach`,35.221121,32.521726,!1],[`Tekoa`,35.228916,31.654837,!1],[`Tiberias`,35.537583,32.789531,!1],[`Timnah`,34.910836,31.784891,!1],[`Tirzah`,35.338157,32.287092,!1],[`Turan Ridge`,35.371774,32.795124,!1],[`Turan Valley`,35.363303,32.76851,!1],[`Tyre`,35.206464,33.266825,!1],[`Zefat`,35.494891,32.968618,!1],[`Zorah`,34.985506,31.775352,!1],[`Akel Dama`,35.229162,31.767898,!0],[`Antonia`,35.234168,31.78005,!0],[`Barclay's Gate`,35.234504,31.776478,!0],[`Baths`,35.236263,31.775431,!0],[`Broad Wall`,35.231551,31.775875,!0],[`Burnt House`,35.232639,31.77555,!0],[`Caiaphus' Tomb`,35.227931,31.758711,!0],[`Cardo`,35.231062,31.774994,!0],[`Ch. of Dormitian`,35.228921,31.77212,!0],[`Ch. of St. Peter & Stairs`,35.231709,31.771256,!0],[`Ch. of the Holy Sepulcher`,35.229701,31.778576,!0],[`Citadel of David`,35.228165,31.776238,!0],[`Damascus Gate`,35.229569,31.781285,!0],[`Dome of the Rock`,35.235331,31.777975,!0],[`Dome of the Spirit`,35.234907,31.778756,!0],[`Double Gate`,35.235811,31.775848,!0],[`Dung Gate`,35.23413,31.77481,!0],[`Eastern Gate`,35.237224,31.778914,!0],[`El Aqsa`,35.235792,31.776066,!0],[`Essene's Gate`,35.228698,31.770274,!0],[`Hill of Evil Counsel`,35.235414,31.75425,!0],[`Fosse`,35.234279,31.779152,!0],[`Gabbatha`,35.227634,31.773708,!0],[`Garden Tomb`,35.230267,31.783897,!0],[`Gihon Spring`,35.236784,31.773341,!0],[`Gordon's Calvary`,35.231144,31.783763,!0],[`Herod's Gate`,35.233806,31.782988,!0],[`Herod's Palace`,35.228137,31.775123,!0],[`Herodian Arch`,35.237457,31.776234,!0],[`Herodian Quarter`,35.232131,31.775127,!0],[`Herodian Tower`,35.237078,31.780223,!0],[`Hezekiah's (Tower) Pool`,35.228966,31.777187,!0],[`Hezekiah's Tunnel`,35.236068,31.771804,!0],[`Hill of Offense`,35.239632,31.770688,!0],[`Hinnom Valley`,35.227276,31.769243,!0],[`Hippodrome?`,35.234866,31.775206,!0],[`IHLS Cemetary / Bath`,35.22784,31.770596,!0],[`Israelite Tower`,35.231669,31.776095,!0],[`Jaffa Gate`,35.227778,31.77659,!0],[`Kidron Valley`,35.239673,31.783071,!0],[`King's Gardens`,35.23609,31.771257,!0],[`Moat and Pool`,35.233785,31.780285,!0],[`Mohammed's Pillar`,35.237443,31.776596,!0],[`Mount of Olives`,35.246661,31.781251,!0],[`New Gate`,35.226329,31.779403,!0],[`Nob`,35.244912,31.792164,!0],[`Ophel Excavations`,35.236218,31.773591,!0],[`Pool of Bethesda`,35.235923,31.781557,!0],[`Pool of Israel`,35.236623,31.78041,!0],[`Pool of Siloam`,35.234871,31.770408,!0],[`Ramp (west)`,35.235517,31.776581,!0],[`Ramp (east)`,35.236402,31.776683,!0],[`Robinson's Arch`,35.234583,31.775853,!0],[`Serpent's Pool`,35.226169,31.772289,!0],[`Siloam Channel`,35.236569,31.772551,!0],[`Single Gate`,35.237164,31.776078,!0],[`Solomon's Palace`,35.236836,31.775294,!0],[`Solomon's Porch`,35.237029,31.778404,!0],[`Solomon's Quarry`,35.232462,31.782281,!0],[`Solomon's Stables`,35.236597,31.776305,!0],[`South (Royal) Stoa`,35.235074,31.775835,!0],[`St. Andrew's Tombs`,35.225369,31.769041,!0],[`St. Etienne`,35.229923,31.784645,!0],[`Stairs and Retaining Wall`,35.234521,31.778784,!0],[`Stairs First Century`,35.235999,31.775707,!0],[`Stephen's (Lion's) Gate`,35.237044,31.780804,!0],[`Straight Joint`,35.237453,31.776372,!0],[`Theater?`,35.231793,31.773925,!0],[`Third/Fourth Wall`,35.228309,31.785473,!0],[`Triple Gate`,35.236608,31.775982,!0],[`Warren's Gate`,35.234297,31.777785,!0],[`Warren's Shaft`,35.236335,31.773508,!0],[`Western Wall`,35.234453,31.776722,!0],[`Wilson's Arch`,35.234403,31.776928,!0],[`Zion Gate`,35.229763,31.77291,!0]],lines:{"Hezekiah's Tunnel":[[35.23666,31.773331],[35.236637,31.773355],[35.236615,31.773373],[35.236599,31.773402],[35.236584,31.773426],[35.236552,31.77344],[35.236529,31.773456],[35.236505,31.773477],[35.236482,31.773492],[35.236451,31.773501],[35.236421,31.773509],[35.236391,31.773506],[35.236354,31.773502],[35.236317,31.773499],[35.23628,31.773495],[35.236244,31.773491],[35.236208,31.773488],[35.236179,31.77348],[35.236151,31.773466],[35.236122,31.773452],[35.236101,31.773439],[35.23608,31.77342],[35.236059,31.773401],[35.236045,31.773383],[35.236038,31.773359],[35.236038,31.773331],[35.236038,31.773302],[35.236038,31.773274],[35.236039,31.773251],[35.236039,31.773222],[35.236039,31.773194],[35.236039,31.773165],[35.236046,31.773143],[35.236061,31.77312],[35.236089,31.773105],[35.236104,31.773088],[35.236133,31.773072],[35.236155,31.77305],[35.236177,31.773028],[35.236199,31.773005],[35.236214,31.772976],[35.236214,31.772946],[35.236215,31.772922],[35.236215,31.772892],[35.2362,31.772867],[35.236178,31.772849],[35.236171,31.772836],[35.236171,31.7728],[35.236172,31.772776],[35.236172,31.772746],[35.236179,31.772722],[35.236202,31.772704],[35.236224,31.772674],[35.236224,31.772644],[35.236202,31.772631],[35.236173,31.772612],[35.236151,31.772588],[35.236143,31.772575],[35.236129,31.772545],[35.236129,31.772502],[35.236129,31.772477],[35.23613,31.772441],[35.236108,31.772429],[35.236093,31.772404],[35.236094,31.772367],[35.236108,31.772343],[35.236131,31.772318],[35.236161,31.77228],[35.236184,31.772255],[35.236199,31.772224],[35.236207,31.772205],[35.236222,31.772167],[35.236238,31.772141],[35.236253,31.772122],[35.236238,31.772097],[35.236224,31.772078],[35.236209,31.772053],[35.236201,31.772022],[35.236201,31.771997],[35.236202,31.771965],[35.236202,31.77194],[35.236187,31.771921],[35.236164,31.771896],[35.236135,31.771878],[35.236105,31.771873],[35.236075,31.771861],[35.236068,31.771836],[35.236068,31.771811],[35.23606,31.77178],[35.236053,31.771761],[35.236046,31.771729],[35.236039,31.771703],[35.236031,31.771678],[35.236017,31.771652],[35.235994,31.771647],[35.235965,31.771635],[35.235928,31.771617],[35.235899,31.771599],[35.235884,31.77158],[35.235869,31.771541],[35.235862,31.771522],[35.235847,31.77149],[35.235832,31.771458],[35.235825,31.771432],[35.235824,31.771399],[35.235824,31.771366],[35.235824,31.771339],[35.235824,31.771313],[35.235802,31.771287],[35.235779,31.771268],[35.23575,31.771256],[35.23572,31.771257],[35.235691,31.771258],[35.235661,31.771259],[35.235632,31.77126],[35.235603,31.771267],[35.235573,31.771281],[35.235544,31.771295],[35.235508,31.77131],[35.235487,31.771324],[35.235451,31.771338],[35.235422,31.771346],[35.235386,31.771348],[35.235351,31.77135],[35.235322,31.771351],[35.235294,31.771353],[35.235273,31.771354],[35.235231,31.771356],[35.235195,31.771357],[35.235167,31.771358],[35.235145,31.771358],[35.235095,31.771359],[35.235067,31.77136],[35.235031,31.771361],[35.235003,31.771361],[35.234975,31.771362],[35.234939,31.771363],[35.234911,31.771363],[35.234876,31.771358],[35.234847,31.771352],[35.234825,31.771346],[35.234789,31.771327],[35.234767,31.771314],[35.234744,31.771295],[35.234714,31.771269],[35.234684,31.771244],[35.234661,31.771218],[35.234639,31.771199],[35.234609,31.771179],[35.234579,31.77116],[35.234549,31.771147],[35.234533,31.771121],[35.234531,31.771095],[35.23453,31.771062],[35.234529,31.771037],[35.234549,31.770992],[35.234549,31.770966],[35.234562,31.770934],[35.234561,31.770908],[35.23456,31.770883],[35.23456,31.770851],[35.234559,31.770818],[35.234558,31.770799],[35.234572,31.770773],[35.234593,31.770753],[35.23462,31.770707],[35.234648,31.770673],[35.234668,31.77064],[35.23469,31.770639]],"Siloam Channel":[[35.236692,31.773178],[35.236678,31.77316],[35.236657,31.773142],[35.236635,31.773124],[35.236614,31.7731],[35.236593,31.773082],[35.236586,31.773058],[35.236587,31.773033],[35.236587,31.773014],[35.236587,31.772983],[35.236588,31.772952],[35.236588,31.772915],[35.236589,31.772896],[35.236589,31.772877],[35.236589,31.77284],[35.23659,31.772815],[35.23659,31.772777],[35.236583,31.772746],[35.236576,31.772727],[35.236568,31.772695],[35.236569,31.772657],[35.236569,31.772639],[35.236569,31.772601],[35.23657,31.772563],[35.23657,31.772538],[35.236571,31.772493],[35.236571,31.772468],[35.236572,31.772436],[35.236572,31.772411],[35.236573,31.772392],[35.23655,31.772366],[35.236527,31.772328],[35.236512,31.77229],[35.236512,31.772277],[35.236505,31.772233],[35.236497,31.772195],[35.23649,31.772176],[35.236475,31.772138],[35.236459,31.772112],[35.23646,31.772068],[35.23646,31.772029],[35.236453,31.77201],[35.236445,31.771965],[35.236446,31.77194],[35.236438,31.771889],[35.236439,31.77185],[35.236423,31.771818],[35.236401,31.771787],[35.236385,31.771775],[35.236355,31.77173],[35.236333,31.771691],[35.236311,31.771666],[35.236303,31.771646],[35.236281,31.771601],[35.236251,31.771563],[35.236236,31.771537],[35.236221,31.771511],[35.236191,31.771493],[35.236168,31.771468],[35.236146,31.771442],[35.236131,31.771417],[35.236093,31.771392],[35.236071,31.771373],[35.236056,31.771341],[35.236033,31.771316],[35.235996,31.771284],[35.235966,31.771253],[35.235936,31.771221],[35.235928,31.771209],[35.235898,31.771163],[35.235861,31.771151],[35.235831,31.771132],[35.235808,31.771113],[35.235778,31.771094],[35.235749,31.771081],[35.235734,31.771069],[35.235696,31.771043],[35.235674,31.771024],[35.235636,31.771025],[35.235621,31.771012],[35.235592,31.770993],[35.235569,31.770967],[35.235546,31.770935],[35.235531,31.770922],[35.235494,31.770903],[35.235464,31.770884],[35.235434,31.770858],[35.235404,31.770839],[35.235374,31.770834],[35.235345,31.770828],[35.235308,31.770817],[35.235278,31.770811],[35.235248,31.770799],[35.235226,31.77078],[35.235203,31.770761],[35.235181,31.770742],[35.235018,31.770624]],"Solomon's Porch":[[35.236975,31.780037],[35.237544,31.776198]],"Tunnel Western Retaining Wall":[[35.233718,31.7802],[35.234232,31.777899]]}},P=[{title:`Regions of Israel`,art:`hills`,center:[35.25,32.24,2.65],sheets:[1,0],stops:[[`Dan`,`From Dan to Beersheba`,`Find Dan near the springs in the far north. Now follow the highlands south to Beersheba. The two towns became shorthand for the whole settled land, a span of roughly 150 miles.`,`Judges 20:1`,3.1],[`Joppa`,`Cross the land from west to east`,`Start on the Mediterranean at Joppa. Moving east, a traveler leaves the flat coast, climbs through the foothills, crosses the high spine and descends into the Jordan Rift. On the far side, the land rises again into Transjordan.`,`Deuteronomy 11:10–11`,1.55],[`Megiddo`,`A bridge between continents`,`Trace the road from the Egyptian frontier up the plain to Megiddo. Mountains force traffic through a few passes here. A town controlling one of those gaps could influence traders and armies far beyond its walls.`,`Isaiah 9:1`,1.8]],quiz:[`Traveling east from the coast toward Jerusalem, what do you reach before the high ridge?`,[`The Jordan Rift`,`The Shephelah`,`The Golan`],1,`The Shephelah forms the belt of low hills between the coast and the Judean ridge.`]},{title:`Coastal Plain`,art:`coast`,center:[34.81,32.18,1.99],sheets:[2],stops:[[`Gaza`,`The southern gateway`,`The coastal road from Egypt enters Philistia near Gaza. Look for the other four Philistine centers: Ashkelon and Ashdod near the sea, Gath and Ekron farther inland. Samson carried the gates of Gaza toward Hebron.`,`Judges 16:1–3`,.74],[`Joppa`,`A port for the hill country`,`Timber for the temple came by sea to Joppa, then crossed the hills to Jerusalem. Jonah used the same port to set out in the opposite direction. Follow the inland road to the mouth of the Aijalon Valley.`,`2 Chronicles 2:16 · Jonah 1:3`,.84],[`Aphek`,`A narrow way around the springs`,`The Yarkon headwaters blocked easy travel across the Plain of Sharon. Aphek stood where traffic could slip between the springs and the hills. This helps explain why armies gathered here.`,`1 Samuel 4:1`,.54],[`Caesarea`,`A harbor built for Rome`,`Herod built a harbor and city on the open coast of Sharon. Caesarea became a seat of Roman government. Paul was brought here from Jerusalem and eventually appealed to Caesar.`,`Acts 23:23–35 · 25:11`,.78],[`Acco`,`Around the Carmel headland`,`Look south to where Carmel reaches the sea. North of the ridge, the Plain of Asher offered fertile soil and natural harbors. Acco appears as Ptolemais on Paul’s journey south from Tyre.`,`Acts 21:7`,.82]],quiz:[`What funneled traffic inland toward Aphek?`,[`The Yarkon headwaters`,`The Dead Sea cliffs`,`The snows of Hermon`],0,`The road skirted the wet ground by passing close to the hills.`]},{title:`Shephelah`,art:`hills`,center:[34.99,31.74,.56],sheets:[3],stops:[[`Gezer`,`Five ways into Judah`,`From north to south the Aijalon, Sorek, Elah, Guvrin and Lachish valleys open into the foothills. Gezer watched the mouth of the Aijalon, the easiest approach to the Benjamin Plateau.`,`1 Kings 9:15–17`,.64],[`Beth Shemesh`,`Follow the cart up the Sorek`,`Beth Shemesh looked down on the east–west valley and the north–south road linking the foothills. The cart carrying the ark came here from Philistia, to a border town overlooking the fields.`,`1 Samuel 6:8–15`,.31],[`Socoh`,`Read the battlefield`,`Find Gath at the western end of the Elah Valley. The Philistines camped between Socoh and Azekah. With forces on opposing slopes, the open ground below became the setting for David’s encounter with Goliath.`,`1 Samuel 17:1–3`,.33],[`Lachish`,`Guard the southern approach`,`The southernmost of the five valleys led inland toward Hebron. Fortified Lachish stood across that approach. When Sennacherib invaded Judah, he sent a force from here to Jerusalem.`,`2 Kings 18:13–17`,.5]],quiz:[`Which valley links Gath, Azekah and Socoh?`,[`Sorek`,`Aijalon`,`Elah`],2,`The Philistine approach from Gath led up the Elah toward the hills south of Jerusalem.`]},{title:`Hill Country of Judah`,art:`hills`,center:[35.18,31.71,.69],sheets:[4,5],stops:[[`Hebron`,`Walk the watershed`,`This high plateau guarded the Ridge Route from the south. Staying on the spine spared travelers repeated descents into deep valleys. Hebron was David’s first capital before he moved to Jerusalem.`,`2 Samuel 2:1–11`,.7],[`Bethlehem`,`Along the ridge to Bethlehem`,`Follow the road north from Hebron past the pools to Bethlehem, about six miles south of Jerusalem. Ruth gleaned in fields here, and Samuel came here to anoint David.`,`Ruth 2:1–3 · 1 Samuel 16:1–13`,.36],[`Ramah`,`A crossroads on the plateau`,`North of Jerusalem the land opens onto the Benjamin Plateau. Locate Gibeon to the west, Mizpah to the north, Geba to the east and Gibeah to the south. Baasha’s fortifications at Ramah threatened movement through this junction.`,`1 Kings 15:16–22`,.16],[`Michmash`,`A pass between cliffs`,`Look across the gorge toward Geba. A narrow crossing tied the two sides together. Jonathan and his armor-bearer climbed toward the Philistine outpost between two rocky crags.`,`1 Samuel 14:4–14`,.095]],quiz:[`Why follow the watershed when traveling north from Hebron?`,[`To reach a seaport`,`To avoid crossing deep side valleys`,`To stay below sea level`],1,`The ridge runs north–south, while deep valleys cut across the approaches from either side.`]},{title:`Hill Country of Samaria`,art:`hills`,center:[35.26,32.16,.72],sheets:[4],stops:[[`Bethel`,`Where the ridge fades`,`North of this small plateau the watershed becomes less distinct. Travelers tend to follow natural depressions through the hills of Ephraim. The precise identification of Bethel is debated; the atlas preserves both course pins.`,`Genesis 12:8`,.35],[`Shiloh`,`Off the main road`,`Find Shiloh east of the main north–south corridor. Its sheltered position provided a setting for the tabernacle. Judges gives unusually precise directions using Bethel, Shechem and Lebonah.`,`Joshua 18:1 · Judges 21:19`,.36],[`Shechem`,`Two mountains, one assembly`,`Mount Ebal rises to the north and Mount Gerizim to the south. Picture the tribes assembled on opposite sides as the law was read. The gap also connected routes through the central hills.`,`Joshua 8:30–35`,.15],[`Samaria`,`A capital on a hill`,`Omri purchased a hill and moved the capital here from Tirzah. From this position the city overlooked routes toward the coast and north toward the Dothan Pass. Herod later rebuilt it as Sebaste.`,`1 Kings 16:23–24`,.45]],quiz:[`Which heights frame Shechem?`,[`Ebal and Gerizim`,`Tabor and Carmel`,`Hermon and Gilboa`],0,`Ebal stands north of the city and Gerizim south of it.`]},{title:`Esdraelon & Jezreel`,art:`hills`,center:[35.32,32.61,.69],sheets:[6],stops:[[`Mount Carmel`,`A ridge across the road`,`Carmel reaches the Mediterranean, separating the plains of Dor and Acco. Turn southeast along the ridge to see the barrier facing anyone traveling north. Elijah confronted the prophets of Baal on Carmel.`,`1 Kings 18:19–40`,.71],[`Megiddo`,`Control the pass`,`The Via Maris came through this gap to enter the broad Jezreel Valley. Josiah tried to intercept Pharaoh Neco here. A small pass could determine the course of a campaign between empires.`,`2 Kings 23:29–30`,.55],[`Mount Tabor`,`When a plain becomes a trap`,`Tabor stands at the northern edge of the valley. Barak descended from the mountain toward the Kishon. In the wet season the level, fertile valley floor could flood, making the ground treacherous for chariots.`,`Judges 4:12–16 · 5:21`,.48],[`Beth-shean`,`The eastern gate`,`Follow the Harod Valley southeast from Jezreel. At its opening into the Jordan Rift, Beth-shean commands movement in several directions. After the battle on Gilboa, Saul’s body was displayed on its wall.`,`1 Samuel 31:8–13`,.52]],quiz:[`Why did armies compete for Megiddo?`,[`It supplied the Jordan springs`,`It contained a natural harbor`,`It guarded the pass into Jezreel`],2,`The international route narrowed through Carmel before opening into the valley.`]},{title:`Galilee & Golan`,art:`galilee`,center:[35.49,32.94,.89],sheets:[7],stops:[[`Nazareth`,`Above the great valley`,`Nazareth sits in the hills on the northern rim of Esdraelon. Look for the parallel ridges and valleys of Lower Galilee. Here east–west travel was often easier than a direct trip north.`,`Luke 4:16–30`,.47],[`Mount Arbel`,`Down to the lake`,`The Via Maris turned around the Horns of Hittim and approached the lake near Arbel’s cliffs. The drop from the hills to a lake below sea level is one key to the sudden storms in the Gospel accounts.`,`Mark 4:35–41`,.4],[`Capernaum`,`A base on the northern shore`,`Capernaum became a center of Jesus’ ministry. Find the shoreline villages nearby. In Mark’s account a crowded house here prompted four men to lower their friend through the roof.`,`Matthew 4:12–17 · Mark 2:1–12`,.28],[`Hippos`,`Look back from the east`,`Across the lake a steep slope rises toward the Golan. Hippos occupied an isolated hill above the eastern shore. Compare this setting with the narrow fishing plain around Magdala opposite.`,`Mark 5:1–20`,.34]],quiz:[`Which landscape favored east–west travel through Lower Galilee?`,[`A chain of desert wells`,`Parallel valleys between ridges`,`The coastal dunes`],1,`The valleys run across the district between the ridges.`]},{title:`Jordan Rift`,art:`rift`,center:[35.55,32.18,2.65],sheets:[8],stops:[[`Hula Basin`,`Begin at the springs`,`Streams and springs below Mount Hermon fed wetlands behind a natural basalt dam. The small lake shown here recalls Hula before its drainage in the 1950s. Some wetlands have since been restored.`,`Deuteronomy 3:8–9`,.76],[`Jordan River`,`A winding descent`,`Follow the river south from the Sea of Galilee. The broad valley floor is the Ghor. Within it lies the Zor, a much narrower floodplain tangled with vegetation. Notice how much farther the river travels than a straight line would suggest.`,`Joshua 3:14–17`,1.22],[`Jericho`,`An oasis below the hills`,`Springs fed the City of Palms near the crossing into Canaan. Joshua’s story centers on the older settlement. A short distance southwest, the later city and Herod’s winter estates lay near the road up to Jerusalem.`,`Joshua 6 · Luke 19:1–10`,.49],[`Ein Gedi`,`Water in the cliffs`,`A freshwater oasis interrupts the barren western shore of the Dead Sea. The combination of springs, steep cliffs and caves helps explain why David could hide here while fleeing Saul.`,`1 Samuel 24:1–3`,.51]],quiz:[`What is the Zor?`,[`The river’s lower floodplain`,`A pass through Carmel`,`The whole valley floor`],0,`The Ghor is the wider valley floor. The Zor follows the meanders of the river within it.`]},{title:`Negev & Wilderness`,art:`desert`,center:[34.35,30.02,4.14],sheets:[9],stops:[[`Gerar`,`At the edge of the plain`,`Gerar guarded the western approach to the biblical Negev. The open lowlands linked desert traders with the routes to Egypt. Water and grazing rights shaped Isaac’s dealings with his neighbors.`,`Genesis 26:12–22`,.78],[`Beersheba`,`A covenant at a well`,`The Negev received little rain, and runoff quickly escaped. At Beersheba a dispute over a well led to an agreement between Abraham and Abimelech. Think of a well as an anchor for both settlement and travel.`,`Genesis 21:25–32`,.81],[`Arad`,`The eastern approach`,`Arad stood toward the eastern end of this southern corridor. Look at the descent toward the Dead Sea and the wilderness stretching to the south. Israel encountered the king of Arad approaching from that direction.`,`Numbers 21:1–3`,.79],[`Kadesh-barnea?`,`At the threshold`,`The course map places Kadesh near the wildernesses of Zin and Paran. The question mark preserves uncertainty about the exact site. Here the scouts brought back their report about the land.`,`Numbers 13:25–26 · 20:1`,2.2]],quiz:[`Why were wells and catchment basins crucial in the Negev?`,[`The Nile flooded each summer`,`The lake was too deep`,`Rain was scarce and runoff rapid`],2,`Stored rain and groundwater made longer stays possible in the dry southern corridor.`]},{title:`Jerusalem`,art:`jerusalem`,center:[35.234,31.776,.022],sheets:[10,11],stops:[[`Jerusalem`,`A capital off the ridge`,`Look just east of the main ridge road. The Hinnom Valley wraps around the west and south, and the Kidron lies to the east. Between them, David captured the Jebusite stronghold and made it his capital.`,`2 Samuel 5:6–10`,.029],[`Ophel Excavations`,`Find the original city`,`The early settlement occupied a narrow spur south of the Temple Mount. Look east for the spring below the ridge. A defensible hill mattered, but so did a reliable way to reach water.`,`2 Samuel 5:7–9`,.013],[`Gihon Spring`,`Bring water inside`,`The spring supplied early Jerusalem. Follow the blue trace of Hezekiah’s Tunnel from the spring toward Siloam. Moving water through solid rock helped secure the supply in time of siege.`,`2 Kings 20:20 · 2 Chronicles 32:30`,.009],[`Pool of Siloam`,`At the foot of the city`,`The tunnel carried water toward the lower end of the city. Centuries later, John tells of a man sent to wash at Siloam. Look back uphill to see the distance between the pool and the temple precinct.`,`John 9:1–7`,.019],[`Temple Mount`,`Build a level platform`,`A higher hill north of the original city became the temple site. Massive retaining walls made a broad level platform possible. Find the Western Wall and Robinson’s Arch near its southwest corner.`,`2 Chronicles 3:1`,.012],[`Mount of Olives`,`Cross the Kidron`,`Look west across the deep valley to the temple platform. The road from Bethany approached Jerusalem over this ridge. Descending the slope, travelers faced the city across the Kidron.`,`Luke 19:29–44 · John 18:1`,.027]],quiz:[`Which valley separates the Temple Mount from the Mount of Olives?`,[`Hinnom`,`Kidron`,`Elah`],1,`The Kidron follows the eastern side of the city. Hinnom curves around the west and south.`]},{title:`Climate & Water`,art:`rift`,center:[35.42,32.2,2.7],sheets:[1,8],stops:[[`Mount Hermon`,`Read the rainfall gradient`,`Start high in the north, where snow and rain feed the headwaters of the Jordan. The notes offer a rule of thumb: rainfall generally decreases as you go south, east or down in elevation.`,`Deuteronomy 11:11–17`,1.25],[`Jericho`,`From wet ridge to dry rift`,`Compare Jerusalem on the ridge to Jericho down in the rift. Rainfall drops sharply on the eastern descent. Jericho’s springs changed where people could live and grow food.`,`Deuteronomy 34:3`,.6],[`Hezekiah's Tunnel`,`A shaft or a tunnel?`,`The notes distinguish two ways of accessing underground water. A shaft reaches vertically down to the supply, while a tunnel moves water horizontally. Compare Warren’s Shaft with the winding tunnel from the Gihon.`,`2 Kings 20:20`,.008]],quiz:[`Which structure moves spring water horizontally?`,[`A tunnel`,`A shaft`,`A well`],0,`A tunnel can carry water across a hill to a secure collection point.`]}],ne={"Abraham's Hill":`The course marks a hill between Bethel and Ai to illustrate where Abraham pitched his tent and built an altar. The precise location is uncertain. See Genesis 12:8.`,"Bethel B":`An alternate proposed location of Bethel. Compare the two pins on the plateau north of Ramah with the road toward Ai.`,"Church of Beatitudes":`A hillside church overlooking the northern shore of Galilee commemorates the Sermon on the Mount. The exact setting of the sermon is unknown.`,"Church of the Nativity":`The church in Bethlehem preserves the traditional location of Jesus’ birth. Compare Luke 2:4–7 with the approach along the ridge from Jerusalem.`,"Ein Prat":`A spring in the deeply cut gorge east of the Benjamin Plateau. Follow the descent toward Jericho to see how the wilderness interrupts travel.`,Ephrath:`One proposed northern setting for Ephrath. Compare the traditional association with Bethlehem to the south in Genesis 35:19.`,"Rachel's Tomb A":`The northern of the two proposed burial locations on the course map. Consider the references to Benjamin and Ramah in 1 Samuel 10:2 and Jeremiah 31:15.`,"Rachel's Tomb B":`The traditional site near Bethlehem. The two course pins invite comparison of Genesis 35:19 with the references to Benjamin and Ramah.`,Ijon:`A northern town near the approaches to the upper Jordan. It appears with Dan and Abel-beth-maacah in the account of Ben-hadad’s campaign in 1 Kings 15:20.`,Kursi:`A church and monastery on the eastern shore commemorate the Gospel account of the herd of pigs. Several locations have been proposed for the event.`,"Rosh Pinna":`Near the southern end of the Hula Basin, a basalt barrier held back the waters of the upper Jordan, helping create the lake and marshes.`,Tabgha:`Springs along the northern shore attracted fish. The area is traditionally associated with the calling of the fishermen and the feeding of the multitude.`,"The Pass":`The course pin marks the narrow passage near Michmash. Compare the rocky sides of the crossing described in 1 Samuel 14:4–5.`,Achzib:`A small northern harbor beyond Acco. Judges 1:31 lists it among the towns whose inhabitants Asher did not drive out.`,"Ai (El-Maqatir)":`Khirbet el-Maqatir is one proposed site of Ai, east of Bethel. Compare its position with the alternative at et-Tell and the approach from Jericho in Joshua 7–8.`,"Ai (Et-Tell)":`Et-Tell is one of the proposed sites of Ai. Both course pins lie on the eastern side of the Bethel Plateau overlooking the approach from the rift.`,Aijalon:`At the eastern end of the valley the road turned toward the ridge of Beth-horon. The valley appears in Joshua’s appeal for the moon to stand still in Joshua 10:12.`,Alexandrium:`The ruins of a hilltop fortress above the Jordan Valley illustrate how rulers could watch the routes from the rift into the hills of Samaria.`,"Baal-hazor":`High ground between Ophrah and Shiloh overlooked an approach to the plateau. Absalom held his sheep-shearing feast here in 2 Samuel 13:23.`,"Bet Kerem Valley":`This valley along the northern edge of Lower Galilee forms a natural east–west corridor below the hills of Upper Galilee.`,"Bet Netofa Valley":`A broad, nearly level basin between the ridges of Lower Galilee. Find Hannathon near its western approach.`,"Beth Horon Lower":`The lower town watched the climb from the Aijalon Valley. The two Beth-horons guarded the route between the plain and Gibeon.`,"Beth Horon Upper":`From the upper town the road continued toward the Benjamin Plateau. Imagine the descent toward the plain during the pursuit in Joshua 10:10–11.`,Bezek:`This site overlooks approaches between the hill country and the Jordan. Saul mustered his forces at Bezek before crossing to relieve Jabesh-gilead in 1 Samuel 11.`,"Cove of the Sower":`The course pin identifies a cove near Capernaum where rising ground could have seated a crowd listening to a teacher in a boat. Compare Mark 4:1–9.`,Dor:`A sheltered coastal settlement on the narrow plain below Carmel. Its position gave access to the sea but limited the ways inland.`,Emmaus:`One proposed location of the village in Luke 24:13–35. The pin lies near the western approach to the Aijalon Valley; the identification remains debated.`,Endor:`North of the Philistine camp at Shunem, on the far side of Moreh. Saul had to get around the enemy to consult the medium here in 1 Samuel 28.`,Eshtaol:`The town overlooked the connection between the Sorek and Aijalon valleys. Samson was buried between Eshtaol and Zorah according to Judges 16:31.`,Gamala:`A narrow neck of land joined this steep settlement to the Golan plateau. Its natural defenses helped the inhabitants resist Rome until AD 67.`,Gergesa:`A proposed setting for the encounter with the demon-possessed men on the eastern shore. Compare the steep slopes above the lake with Matthew 8:28–34.`,Hannathon:`An important town at the western approach to the Bet Netofa Valley. Roads across Lower Galilee converged in this area.`,"Hill of Moreh":`A prominent hill within the Jezreel plain. Compare Shunem on the southern slope with Nain on the northern side and Endor to the northeast.`,Ibleam:`This town guarded the opening of a pass from the hills of Samaria into Jezreel. Ahaziah fled this way in 2 Kings 9:27.`,Jokneam:`A town beside a break in the Carmel ridge. Its location guarded the approach into the Jezreel plain and the route toward the Kishon.`,Jotapata:`A fortified town in Lower Galilee where Josephus commanded resistance to Rome during the Jewish revolt.`,"Kammon Ridge":`One of the east–west ridges across Lower Galilee. Compare its orientation with the Bet Kerem and Sakhnin valleys on either side.`,"Kedesh Naphtali":`A northern town in the hills west of the Hula Basin. Deborah summoned Barak from Kedesh in Judges 4:6.`,"Kiriath-Jearim":`A hill town on the approach from the west. The ark came here from Beth Shemesh and remained for many years. See 1 Samuel 6:21–7:2.`,"Ladder of Tyre":`Rocky coastal headlands interrupt the easy passage north from Acco toward Tyre, forcing the road to climb above the shore.`,Lebonah:`A landmark near the point where the clear watershed route gives way to valleys farther north. Judges 21:19 uses it to locate Shiloh.`,Lod:`Known as Lydda in Acts, this inland junction linked the port of Joppa with roads toward the hills. Peter traveled from here to Joppa in Acts 9:32–39.`,Maresha:`This town watched both the Guvrin Valley and the road linking the valleys of the Shephelah. Asa met an invading force nearby in 2 Chronicles 14.`,"Moresheth Gath":`A town of the foothills associated with the prophet Micah. Several neighboring towns appear in the wordplay of Micah 1:10–16.`,"Mount Merom":`The high northern peak commonly called Mount Meron. The notes distinguish the mountain from the uncertain location of the waters of Merom in Joshua 11.`,Nain:`On the north side of Moreh, Jesus met a widow’s funeral procession in Luke 7:11–17. Compare Elisha’s encounter across the hill at Shunem.`,"Nebi Samwil":`A high lookout northwest of Jerusalem traditionally associated with Samuel. The site commands views of the Benjamin Plateau.`,Ophrah:`One proposed site of Gideon’s hometown, near the western end of Moreh. Distinguish it from the Ophrah east of the Bethel Plateau.`,"Ophrah / Ephraim":`The eastern edge of the hills overlooks the wilderness. The notes connect this district with the town where Jesus withdrew in John 11:54.`,"Ramah Ridge":`This Galilean ridge is distinct from the town of Ramah in Benjamin. Look for the long valleys running in parallel through Lower Galilee.`,Rehob:`Located south of Beth-shean, Rehob occupied the Jordan Valley near the opening of the eastern gateway into Jezreel.`,"Sakhnin Valley":`One of several east–west depressions between the ridges of Lower Galilee. Contrast this pattern with the north–south spine of Judah.`,"Sha'arayim":`A proposed location near the Elah Valley. The road of Shaaraim figures in the account of the Philistine retreat toward Gath and Ekron in 1 Samuel 17:52.`,Shimron:`On the northern edge of Esdraelon, this town stood where the open plain meets the ridges of Lower Galilee.`,Shunem:`The Philistines gathered on this side of Moreh opposite Saul’s forces on Gilboa. Elisha also stayed here with the family described in 2 Kings 4.`,"Solomon's Pools":`A series of large reservoirs near Bethlehem that fed aqueducts toward Jerusalem. The traditional name does not establish their date.`,Taanach:`The town and pass southeast of Megiddo controlled another entry to the valley. The song of Deborah places a battle nearby in Judges 5:19.`,Timnah:`A town in the Sorek Valley below Zorah. Samson traveled down to Timnah to seek a Philistine bride in Judges 14.`,"Turan Ridge":`The ridge separates the Turan and Bet Netofa valleys. Trace its direction to understand east–west travel through Lower Galilee.`,"Turan Valley":`A natural route through Lower Galilee between the Nazareth and Turan ridges, leading toward the western approach to the lake.`,Zorah:`Samson’s family lived near this town above the Sorek Valley. The road led down toward Timnah and the Philistine plain.`,"Akel Dama":`The Field of Blood. A burial area south of Jerusalem is traditionally associated with the potter’s field of Matthew 27:7–8.`,"Barclay's Gate":`A lower entrance through the western retaining wall. An internal stairway led up to the temple platform.`,Baths:`Ritual immersion pools near the southern approaches allowed worshipers to wash before entering the temple precinct.`,"Burnt House":`A house on the Western Hill whose remains bear evidence of the Roman destruction of Jerusalem in AD 70.`,"Caiaphus' Tomb":`A burial complex south of Jerusalem associated with the family of Caiaphas, near the Hill of Evil Counsel.`,Cardo:`Remains of the main north–south street of late Roman and Byzantine Jerusalem. Trace its alignment north toward Damascus Gate.`,"Ch. of Dormitian":`The Dormition Abbey stands on the hill now called Mount Zion, near the traditional locations of the Upper Room and David’s Tomb.`,"Ch. of St. Peter & Stairs":`The church of St. Peter in Gallicantu commemorates Peter’s denial. Ancient steps nearby follow the slope toward the lower city.`,"Citadel of David":`Despite the traditional name, the citadel near Jaffa Gate is associated with the defenses of Herod’s palace, not the early City of David.`,"Damascus Gate":`A northern entrance to the Old City built over an earlier Roman gate. Beyond it the road heads north along the ridge.`,"Dome of the Spirit":`A small structure north of the Dome of the Rock. Some proposals place the sanctuary here, but the precise location is disputed.`,"Double Gate":`One of the southern approaches traditionally called the Huldah Gates. Stairs and a passage carried visitors up from the Ophel.`,"Dung Gate":`An opening in the present southern wall leading toward the Western Wall and the excavations below the temple platform.`,"Eastern Gate":`Also called the Golden Gate. This entrance faces the Mount of Olives across the Kidron Valley and occupies the site of an earlier gate.`,"El Aqsa":`The Al-Aqsa prayer hall stands at the southern end of the platform. Use it as a landmark for the southern wall and gates.`,"Essene's Gate":`A proposed location for the ancient gate on the southwest edge of the city, well outside the line of the present wall.`,"Hill of Evil Counsel":`A height south of the city across the Hinnom Valley. Its name reflects a tradition about the plot against Jesus.`,Fosse:`A defensive ditch cut across the northern approach to the temple precinct, where the surrounding terrain offered less protection.`,Gabbatha:`One proposed location for the pavement where Pilate sat in judgment. The identification with Herod’s palace is debated. See John 19:13.`,"Gordon's Calvary":`A rocky escarpment near the Garden Tomb proposed as an alternative to the traditional site of Golgotha at the Holy Sepulcher.`,"Herod's Gate":`A gate in the present northern wall, close to its northeastern corner. The modern name does not date it to Herod’s reign.`,"Herod's Palace":`A palace complex on the Western Hill by the towers near Jaffa Gate. The notes consider this a possible setting for the trial before Pilate.`,"Herodian Arch":`The course marks an arch on the eastern approach to the temple platform. Compare Robinson’s Arch on the western side.`,"Herodian Quarter":`Excavated residences on the Western Hill reveal the layout and furnishings of prosperous houses in the late Second Temple period.`,"Herodian Tower":`A tower at the northeastern corner of the platform watched an approach to the temple precinct.`,"Hezekiah's (Tower) Pool":`A large reservoir inside the western part of the Old City. Distinguish it from the Pool of Siloam at the end of Hezekiah’s Tunnel.`,"Hill of Offense":`This slope lies across the Kidron from the early city. Tradition associates it with the high places described in 1 Kings 11.`,"Hippodrome?":`The pin marks a proposed location for a Roman racecourse. Its position is uncertain, as the question mark on the course map indicates.`,"IHLS Cemetary / Bath":`The course pin identifies remains on the southwest hill near an ancient city entrance. Ritual baths may have served people entering the city.`,"Israelite Tower":`Remains of defenses in the Western Hill district help trace Jerusalem’s expansion and fortifications before the Babylonian destruction.`,"Jaffa Gate":`The western approach to the city opens toward the ridge road and the route to Joppa. The Transverse Valley begins near here.`,"King's Gardens":`A cultivated area near the lower end of the city, supplied by water carried along the eastern slope from the Gihon.`,"Moat and Pool":`A defensive cut near the northwestern corner of the temple enclosure. Locate it beside the Antonia fortress.`,"Mohammed's Pillar":`A landmark on the eastern wall. The course draws attention to a slight change in the wall’s alignment as evidence of an earlier extension.`,"New Gate":`A relatively recent entrance at the northwestern corner of the Old City giving access to the Christian Quarter.`,Nob:`The course suggests a possible location of Nob near Mount Scopus. The exact site of the priestly town in 1 Samuel 21 is not established.`,"Pool of Israel":`A former pool north of the temple precinct, possibly related to the water supply for purification.`,"Ramp (west)":`A western approach from the southern gates toward the platform. Compare the alignment of the Double Gate below.`,"Ramp (east)":`An eastern approach from the southern gates. The gates and rising passages accommodated visitors entering the temple precinct.`,"Serpent's Pool":`A reservoir in the upper Hinnom Valley west of the city. Notice how the valley bends around the Western Hill.`,"Siloam Channel":`An older watercourse along the eastern slope from the Gihon toward the gardens. Compare its path with the winding route through the hill.`,"Single Gate":`A later opening at the southeastern end of the southern wall. Distinguish it from the Second Temple approaches farther west.`,"Solomon's Palace":`A proposed location of the royal complex between the earliest city and the temple hill. The pin represents an identification, not a surveyed footprint.`,"Solomon's Porch":`The eastern colonnade overlooking the Kidron. John 10:23 describes Jesus walking here during the Feast of Dedication.`,"Solomon's Quarry":`A large underground quarry near the northern wall. Its name is traditional; stone may have been taken here for later building projects.`,"Solomon's Stables":`Vaulted structures below the southeastern platform. The traditional name is misleading, and the original date and function are debated.`,"South (Royal) Stoa":`A long portico along the southern side of the temple platform associated with commercial and administrative activity.`,"St. Andrew's Tombs":`Tombs on the far side of the Hinnom Valley help show where burial areas lay outside the ancient city.`,"St. Etienne":`Rock-cut tombs near this monastery north of the Old City preserve examples of First Temple period burial architecture.`,"Stairs and Retaining Wall":`Steps up to the present raised platform. The course notes discuss whether the bottom stones preserve part of an earlier retaining wall.`,"Stairs First Century":`A broad stepped approach on the south side of the temple precinct, leading worshipers up toward the gates.`,"Stephen's (Lion's) Gate":`The present Lions’ Gate opens east just north of the Temple Mount. The road descends toward the Kidron Valley.`,"Straight Joint":`A visible seam between sections of masonry on the eastern wall helps trace the southward enlargement of the platform.`,"Theater?":`The course places a possible Roman entertainment venue near the southern part of the city. Its identification remains uncertain.`,"Third/Fourth Wall":`Remains north of the present Old City have been linked with ancient outer defenses. The date and identification of the line are debated.`,"Triple Gate":`A southern entrance into the temple precinct, paired with the Double Gate farther west. Rising passages led toward the platform.`,"Warren's Gate":`A former entrance in the western retaining wall, now reached through the excavation tunnel running alongside it.`,"Wilson's Arch":`The arch supported an elevated approach across the central valley from the Western Hill to the temple enclosure.`,"Zion Gate":`A gate in the present southern wall leading onto the hill now called Mount Zion. Compare this name with the earlier use for the City of David.`,"Mount Scopus":`A high point northeast of the city with a broad view across the temple platform. The course considers nearby Nob a possible identification.`,"Transverse Valley":`This small lateral valley runs from the vicinity of Jaffa Gate toward the central valley, dividing the Western Hill.`,Zarephath:`A Phoenician town between Tyre and Sidon. During a drought Elijah stayed here with a widow and her son in 1 Kings 17:8–24.`,Gadara:`A city of the Decapolis near the Yarmuk. Its name helps explain the regional term Gadarenes in Matthew 8:28.`,"Rabbath Ammon":`The capital of Ammon on the plateau east of the Jordan. David’s army besieged the city in 2 Samuel 11–12.`,Heshbon:`A highland town east of the Dead Sea. Numbers 21 describes it as the capital of Sihon, king of the Amorites.`,Medeba:`A town on the plateau east of the Dead Sea, overlooking the open country described as the plain of Medeba in Joshua 13.`,Dibon:`A major town of Moab north of the Arnon gorge. The Mesha inscription was discovered here in the nineteenth century.`,Aroer:`A settlement on the northern rim of the Arnon gorge. The river below formed an important boundary in Transjordan.`,"Ramoth-gilead":`A contested stronghold east of the Jordan. Ahab and Jehoshaphat campaigned here in 1 Kings 22. Its exact site is debated.`,"Jabesh-gilead":`A town east of the Jordan whose men recovered the bodies of Saul and his sons from Beth-shean across the valley in 1 Samuel 31.`,Succoth:`A proposed location near the lower Jabbok. Genesis 33:17 describes Jacob building shelters for his livestock here.`},re=[[`Temple Mount`,35.23555,31.77858,!0],[`Western Hill`,35.23003,31.7741,!0],[`Tyropoeon Valley`,35.23335,31.77596,!0],[`Mount Scopus`,35.2446,31.7929,!0],[`Transverse Valley`,35.2304,31.77675,!0],[`Sea of Galilee`,35.59,32.804],[`Dead Sea`,35.48,31.5],[`Jordan River`,35.557,32.19],[`Mediterranean Sea`,34.16,32.43],[`Jabbok`,35.76,32.16],[`Arnon`,35.82,31.46],[`Yarmuk`,35.75,32.7],[`Kishon`,35.13,32.64],[`Yarkon`,34.84,32.103],[`Sidon`,35.37,33.56],[`Zarephath`,35.293,33.453],[`Damascus`,36.306,33.514],[`Gadara`,35.68,32.65],[`Rabbath Ammon`,35.932,31.952],[`Heshbon`,35.807,31.8],[`Medeba`,35.793,31.716],[`Dibon`,35.775,31.498],[`Aroer`,35.813,31.474],[`Ramoth-gilead`,36.013,32.5],[`Jabesh-gilead`,35.627,32.401],[`Succoth`,35.621,32.196],[`Mount Gilboa`,35.414,32.504],[`Mount Nebo`,35.726,31.767],[`Elah Valley`,34.954,31.682],[`Aijalon Valley`,34.983,31.856],[`Sorek Valley`,34.949,31.765],[`Guvrin Valley`,34.88,31.616],[`Lachish Valley`,34.795,31.554]],ie=[`Damascus|Rabbath Ammon|Heshbon|Medeba|Dibon|Aroer|Mount Nebo|Ramoth-gilead|Jabesh-gilead|Succoth`,`Acco|Achzib|Aphek|Ashdod|Ashkelon|Caesarea|Dor|Ekron|Gath|Gaza|Joppa|Ladder of Tyre|Lod|Tyre|Sidon|Zarephath|Yarkon|Mediterranean Sea`,`Adullam|Aijalon|Azekah|Beth Horon Lower|Beth Horon Upper|Beth Shemesh|Emmaus|Eshtaol|Gezer|Lachish|Maresha|Moresheth Gath|Sha’arayim|Socoh|Timnah|Zorah|Elah Valley|Aijalon Valley|Sorek Valley|Guvrin Valley|Lachish Valley`,`Church of the Nativity|Ein Prat|Ephrath|Rachel's Tomb A|Rachel's Tomb B|The Pass|Bethlehem|Geba|Gibeah|Gibeon|Hebron|Herodium|Kiriath-Jearim|Michmash|Mizpah|Nebi Samwil|Ramah|Solomon's Pools|Tekoa`,`Abraham's Hill|Bethel B|Ai (El-Maqatir)|Ai (Et-Tell)|Baal-hazor|Bethel|Bezek|Dothan|Jacob's Well|Lebonah|Mount Ebal|Mount Gerizim|Ophrah / Ephraim|Samaria|Shechem|Shiloh|Tirzah`,`Beth-shean|Endor|Hill of Moreh|Ibleam|Jezreel|Jokneam|Megiddo|Mount Carmel|Mount Tabor|Nain|Ophrah|Rehob|Shunem|Taanach|Mount Gilboa|Kishon`,`Church of Beatitudes|Kursi|Tabgha|Bet Kerem Valley|Bet Netofa Valley|Bethsaida|Cana|Capernaum|Chorazin|Cove of the Sower|Gamala|Gath Hepher|Gennesaret|Gergesa|Hannathon|Hippos|Horns of Hittim|Jotapata|Kammon Ridge|Kedesh Naphtali|Magdala|Mount Arbel|Mount Merom|Nazareth|Ramah Ridge|Sakhnin Valley|Sepphoris|Shimron|Tiberias|Turan Ridge|Turan Valley|Zefat|Sea of Galilee|Gadara`,`Ijon|Rosh Pinna|Abel-beth-maacah|Alexandrium|Caesarea Philippi|Dan|Ein Gedi|Hazor|Hula Basin|Jericho|Jericho (NT)|Masada|Mount Hermon|Qumran|Dead Sea|Jordan River|Jabbok|Arnon|Yarmuk`,`Arad|Beersheba|Gerar|Kadesh-barnea?`,`Jerusalem`].map(e=>e.replace(`’`,`'`).split(`|`)),ae={Jerusalem:[`On a ridge between the Kidron and Hinnom valleys, David made Jerusalem his capital. Solomon built the temple on the higher hill to the north.`,`2 Samuel 5:6–10`,`2 Chronicles 3:1`],"Sea of Galilee":[`The Jordan feeds this freshwater lake below sea level. Steep hills funnel sudden winds onto the water, where fishing villages once lined the shore.`,`Mark 4:35–41`],"Dead Sea":[`The Jordan ends in this deep, enclosed basin. Water escapes by evaporation, leaving salts behind. Springs along the western cliffs supported isolated oases.`,`Genesis 14:3`],"Mediterranean Sea":[`The western boundary of the land. Its open coastline offered few natural harbors, making ports such as Joppa especially important for inland cities.`,`Numbers 34:6`],"Jordan River":[`From the springs below Hermon, the Jordan flows through Galilee to the Dead Sea. Its meandering floodplain made east–west crossings difficult.`,`Joshua 3:14–17`],Nazareth:[`The Galilean town where Jesus grew up sits among hills overlooking the Jezreel Valley. The northern rim of the plain rises steeply here.`,`Luke 4:16–30`],Bethlehem:[`A town on the watershed ridge south of Jerusalem. Ruth gleaned in its fields, David was anointed here, and Luke records it as the birthplace of Jesus.`,`Ruth 2:1–3`,`Luke 2:4–7`],Jericho:[`Springs sustain this oasis near the Jordan crossing. The ancient mound at Tell es-Sultan marks the settlement associated with Rahab and the conquest.`,`Joshua 6:1–25`],"Jericho (NT)":[`The later settlement lay southwest of the earlier mound, near the ascent to Jerusalem. Herod built a winter palace here. Luke recounts Jesus meeting Zacchaeus in Jericho.`,`Luke 19:1–10`],Capernaum:[`This fishing village on the northern shore became a center of Jesus’ ministry. He taught in its synagogue and healed a paralytic lowered through a roof.`,`Mark 1:21–28`,`Mark 2:1–12`],"Caesarea Philippi":[`At the foot of Hermon a spring flows from a limestone cliff near ancient Banias. In this district Peter identified Jesus as the Messiah.`,`Matthew 16:13–20`],"Mount Hermon":[`Snowmelt and springs below this high northern massif supply the headwaters of the Jordan. The streams converge in the Hula Basin.`,`Psalm 133:3`],"Mount Ebal":[`The northern wall of the pass at Shechem. Joshua built an altar here, opposite Mount Gerizim.`,`Joshua 8:30–35`],"Mount Gerizim":[`The mountain south of Shechem was associated with covenant blessing and later became the Samaritan center of worship.`,`Deuteronomy 11:29`,`John 4:20`],"Mount Gilboa":[`This ridge forms the southeastern edge of Jezreel. The spring of Harod rises at its base. Saul and his sons died on its slopes.`,`1 Samuel 31:1–6`],"Mount Nebo":[`From the plateau east of the Dead Sea, the land falls away toward the Jordan Valley. Deuteronomy describes Moses looking across the land from here.`,`Deuteronomy 34:1–4`],Jabbok:[`This eastern tributary cuts a deep course through Gilead. Jacob sent his family across the ford before wrestling through the night.`,`Genesis 32:22–32`],Arnon:[`A deep gorge cuts westward across the Moabite plateau to the Dead Sea. The river marked a boundary in Israel’s wilderness journey.`,`Numbers 21:13`],Yarmuk:[`A major tributary from the east, the Yarmuk enters the Jordan just south of the Sea of Galilee. Its gorge separates the Golan from Gilead.`],Kishon:[`This stream drains the northwestern Jezreel Valley toward the sea beside Carmel. The song of Deborah recalls the torrent sweeping away the enemy.`,`Judges 5:21`],Yarkon:[`Springs near Aphek feed this river across Sharon. Wet ground along its course channeled ancient northbound traffic toward the headwaters.`],"Elah Valley":[`The route from Gath led up the Elah toward the ridge south of Jerusalem. Near Socoh, armies faced each other from opposite slopes.`,`1 Samuel 17:1–3`],"Aijalon Valley":[`The easiest approach from Joppa to the Benjamin Plateau climbed out of this valley by the way of Beth-horon.`,`Joshua 10:10–12`],"Sorek Valley":[`This passage between the coast and the hills was Samson’s country. Timnah, Zorah and Beth Shemesh overlook its course.`,`Judges 16:4`],"Guvrin Valley":[`This foothill valley crosses the north–south route near Maresha, connecting the coastal approaches with the highlands.`,`2 Chronicles 14:9–10`],"Lachish Valley":[`The southernmost of the five main valleys of the Shephelah offered a way inland from Gaza toward Hebron.`],Dan:[`Formerly Laish, this settlement gave its name to the northern limit of Israel. Springs nearby feed the upper Jordan. Jeroboam placed a royal sanctuary here.`,`Judges 18:27–29`,`1 Kings 12:28–30`],Bethsaida:[`A fishing settlement near the Jordan’s entry into the lake. John identifies it as the hometown of Philip, Andrew and Peter. Its exact site is debated.`,`John 1:44`],Cana:[`A town in the hills of Lower Galilee associated with the wedding at which Jesus turned water into wine. Several locations have been proposed.`,`John 2:1–11`],Tiberias:[`Herod Antipas founded this city on the western shore near hot springs. The lake also came to be called the Sea of Tiberias.`,`John 6:1`],Magdala:[`A lakeside settlement just north of Tiberias, at the edge of the Gennesaret plain. Its name is traditionally associated with Mary Magdalene.`],Gennesaret:[`A fertile plain along the northwestern shore. The disciples landed here after crossing the lake.`,`Matthew 14:34–36`],Chorazin:[`The hillside settlement north of Capernaum is named alongside Bethsaida in Jesus’ warning to the towns of Galilee.`,`Matthew 11:21`],"Gath Hepher":[`The town of Jonah lies among the low ridges north of Nazareth, inland from the route to the coast.`,`2 Kings 14:25`],"Horns of Hittim":[`Two peaks of an extinct volcano rise above the western approach to Galilee. The international road detoured around them toward Arbel.`],Sepphoris:[`This urban center in Lower Galilee oversaw regional commerce and government in the Roman period. Nazareth lies a short distance south.`],Zefat:[`Also called Safed, this prominent hilltop in Upper Galilee illustrates how far a hill city can be seen.`,`Matthew 5:14`],Hazor:[`This large city overlooked the route along the western side of the Hula Basin. A center of resistance to Joshua, it was later fortified by Solomon.`,`Joshua 11:10`,`1 Kings 9:15`],"Abel-beth-maacah":[`An approach to the international highway from the north. Here a wise woman negotiated with Joab during Sheba’s revolt.`,`2 Samuel 20:14–22`],Tyre:[`An important Phoenician port. Hiram supplied David with cedar and skilled builders for his palace in Jerusalem.`,`2 Samuel 5:11`],Sidon:[`A Phoenician harbor north of Tyre. Its coastal district included Zarephath, where Elijah stayed during the drought.`,`1 Kings 17:8–16`],Damascus:[`An oasis beyond the mountains to the northeast. The roads leading through Galilee connected the coast and Egypt with this center of Aram.`,`Acts 9:1–9`],Ashdod:[`The Philistines brought the ark here from Ebenezer and placed it in the temple of Dagon. Ashdod lay on the southern coastal corridor.`,`1 Samuel 5:1–8`],Ashkelon:[`A principal port of the five Philistine city-states. Its coastal location linked the inland plain to maritime trade.`,`Judges 14:19`],Ekron:[`The last Philistine city to receive the ark before it was sent east toward Beth Shemesh.`,`1 Samuel 5:10–12`],Gath:[`Goliath’s hometown stood at the mouth of the Elah Valley, controlling a way into the foothills of Judah.`,`1 Samuel 17:4`],Jezreel:[`An elevated site commanding the eastern reach of the valley. Naboth’s vineyard stood near the royal residence of Ahab.`,`1 Kings 21:1–3`],Dothan:[`This pass connects Samaria with the valley to the north. Joseph’s brothers sold him to a passing caravan near here.`,`Genesis 37:17–28`],Tirzah:[`The early northern capital stood northeast of Shechem, near a valley descending toward the Jordan. Omri moved the capital to Samaria.`,`1 Kings 16:23–24`],"Jacob's Well":[`At the eastern entrance to the pass below Gerizim, Jesus spoke with a Samaritan woman about water and worship.`,`John 4:5–26`],Gibeon:[`The western approach to the Benjamin Plateau passed this city. Its inhabitants made a treaty with Joshua by presenting themselves as distant travelers.`,`Joshua 9:3–15`],Gibeah:[`A high site on the ridge north of Jerusalem, guarding the southern approach to the Benjamin Plateau. It was Saul’s home.`,`1 Samuel 10:26`],Geba:[`Across the ravine from Michmash, Geba guarded the eastern approach to the Benjamin Plateau.`,`1 Samuel 13:16`],Mizpah:[`A northern defense of the Benjamin Plateau. Asa fortified it with material taken from Ramah.`,`1 Kings 15:22`],Azekah:[`This stronghold overlooked the Elah Valley near the Philistine camp and guarded a crossroads into Judah.`,`1 Samuel 17:1`],Adullam:[`A site at the eastern end of the Elah Valley. David took refuge in a cave nearby when fleeing Saul.`,`1 Samuel 22:1–2`],Tekoa:[`A fortified town on the wilderness side of the Judean ridge. The prophet Amos worked among its shepherds.`,`Amos 1:1`],Herodium:[`A palace fortress built by Herod the Great southeast of Bethlehem. Its distinctive cone rises at the edge of the wilderness.`],Qumran:[`Beside the northwestern shore of the Dead Sea, caves near this settlement preserved manuscripts known today as the Dead Sea Scrolls.`],Masada:[`An isolated rock plateau overlooking the western shore of the Dead Sea. Herod built palaces and fortifications here. It later became a last stronghold against Rome.`],"Hinnom Valley":[`A deep valley separating Jerusalem from the watershed road. It runs south along the western side of the city, then bends east below the southern hill.`,`2 Kings 23:10`],"Kidron Valley":[`The deep valley east of the Old City separates the temple platform from the Mount of Olives. Jesus crossed it on the way to the garden.`,`John 18:1`],"Western Hill":[`The city expanded west onto this hill. Its traditional name Mount Zion should be distinguished from earlier biblical uses of Zion.`],"Tyropoeon Valley":[`This central depression separated the western hill from the eastern ridge and descended toward Siloam. Later building has obscured much of the valley.`],"Western Wall":[`The exposed retaining wall belongs to the great platform built around the Temple Mount. Other portions continue beneath the present streets.`],"Dome of the Rock":[`An early Islamic shrine on the raised platform of the Temple Mount. Its position is a useful landmark for studying the earlier precinct.`],"Pool of Bethesda":[`The pools lay north of the temple precinct near the Sheep Gate. John describes a healing beside a pool with five covered walkways.`,`John 5:1–9`],"Robinson's Arch":[`Remains of an elevated entrance near the southwest corner of the temple platform, approached from the central valley below.`],"Warren's Shaft":[`A vertical passage in the water system above the Gihon. Its connection with the capture of the Jebusite city has been debated.`,`2 Samuel 5:8`],"Broad Wall":[`A substantial defensive wall on the Western Hill, associated with the expansion of Jerusalem in Hezekiah’s time.`],"Garden Tomb":[`A rock-cut tomb north of the Old City. It is one of the proposed locations associated with Jesus’ burial; the identification is disputed.`],"Ch. of the Holy Sepulcher":[`The traditional location of the crucifixion and burial of Jesus. Compare the site with the proposed line of the ancient city wall.`,`John 19:17–20`],Antonia:[`This fortress at the northwestern corner of the temple enclosure allowed a garrison to watch the precinct and reach its courts.`,`Acts 21:31–35`]},oe=P.flatMap(e=>e.stops),F=[`Mediterranean Sea`,`Sea of Galilee`,`Jordan River`,`Dead Sea`,`Jabbok`,`Arnon`,`Yarmuk`,`Kishon`,`Yarkon`],I=[...te.places,...re].map(([e,t,n,r=!1])=>{let i=r?9:ie.findIndex(t=>t.includes(e));if(i<0)throw Error(`No region for ${e}`);let a=oe.find(t=>t[0]===e),o=F.includes(e)?`water`:/^(Mount |Hill of |Horns of )|Ridge$/.test(e)?`mountain`:/Valley$|Basin$/.test(e)?`valley`:r?`site`:`place`,s=e===`Jerusalem`?`Hill Country of Judah`:r?`Jerusalem`:i===0?`Transjordan`:P[i].title,c=ae[e]||a&&[a[2],a[3]];return{name:e,x:t,y:n,city:r,lesson:i,type:o,region:s,description:c?.[0]||ne[e],refs:c?.slice(1)??[]}}),L=Object.fromEntries(I.map(e=>[e.name,e])),se=te.lines,ce=e=>e.name===`Jerusalem`||e.city?`jerusalem`:P[e.lesson].art,le={data:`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`,size:257,step:24},ue=(e,t)=>[(e-35.2355)*94650,(31.778-t)*111e3],de=(e,t,n)=>Math.min(n,Math.max(t,e)),fe=(e,t,n)=>e+(t-e)*n,pe=(e,t)=>{let[n,r]=ue(e,t);return n>-1180&&n<1270&&r>-970&&r<1280},me;function he(e,t){me||=new DataView(Uint8Array.from(atob(le.data),e=>e.charCodeAt(0)).buffer);let n=le.size,r=de(e/le.step+(n-1)/2,0,n-1.001),i=de(t/le.step+(n-1)/2,0,n-1.001),a=Math.floor(r),o=Math.floor(i),s=(o*n+a)*2,c=e=>fe(me.getInt16(e,!0),me.getInt16(e+2,!0),r-a);return fe(c(s),c(s+n*2),i-o)/4}var ge=.12,_e=(e,t,n=0)=>{let[r,i]=[(e-25)*Math.cos(ge)-t*Math.sin(ge),(e-25)*Math.sin(ge)+t*Math.cos(ge)];return Math.abs(r)<144+n&&Math.abs(i+16)<243+n},et=[[`Temple Mount`,250,1.08,.34,43],[`Antonia`,255,2.51,.5,26],[`Pool of Bethesda`,190,2.42,.55,2],[`Herod's Palace`,350,1.14,.48,10],[`Western Hill`,430,-.57,.5,15],[`Western Wall`,170,-.94,.24,10],[`Ophel Excavations`,330,1.07,.58,7],[`Gihon Spring`,190,1.37,.34,5],[`Pool of Siloam`,210,.53,.38,5],[`Kidron Valley`,530,.78,.4,15],[`Mount of Olives`,620,1.6,.26,12],[`Hinnom Valley`,485,-.3,.47,5]].map(([e,t,n,r,i])=>{let a=L[e],[o,s]=ue(a.x,a.y);return{name:e,x:o,z:s,y:he(o,s)+i,range:t,yaw:n,pitch:r,description:a.description}}),tt={name:`City overview`,x:-100,z:80,y:18,range:1020,yaw:1.02,pitch:.47},nt=[[`Via Maris`,2,[32.5,31.04,33.3,31.14,34.12,31.27,34.39,31.46,34.5,31.56,34.55,31.66,34.658,31.756,34.72,31.83,34.84,31.91,34.886,31.946,34.932,32.104,34.98,32.27,35.015,32.397,35.038,32.49,35.107,32.53,35.135,32.56,35.184,32.585,35.27,32.617,35.35,32.666,35.401,32.748,35.421,32.816,35.49,32.835,35.54,32.868,35.574,32.881,35.55,32.95,35.568,33.019,35.6,33.05,35.63,33.128,35.65,33.25,35.69,33.246,35.77,33.236,35.86,33.184,36.06,33.25,36.306,33.514]],[`Ridge Route`,4,[34.841,31.245,34.97,31.335,35.044,31.39,35.075,31.474,35.111,31.525,35.126,31.59,35.153,31.66,35.168,31.69,35.201,31.706,35.207,31.74,35.221,31.77,35.224,31.8,35.231,31.823,35.232,31.854,35.217,31.885,35.239,31.927,35.223,31.98,35.25,32.023,35.242,32.071,35.267,32.12,35.282,32.213,35.241,32.25,35.192,32.277,35.216,32.338,35.238,32.413,35.292,32.445,35.33,32.557,35.35,32.666]],[`Way of Beth-horon`,3,[34.753,32.054,34.842,31.995,34.886,31.946,34.92,31.859,35.03,31.837,35.084,31.895,35.112,31.886,35.145,31.871,35.186,31.846,35.232,31.854,35.264,31.857,35.285,31.846,35.352,31.827,35.434,31.854,35.49,31.84,35.565,31.835,35.651,31.82,35.807,31.8]],[`Shephelah Connection`,3,[34.92,31.859,34.94,31.816,34.986,31.775,34.976,31.751,34.937,31.701,34.91,31.634,34.898,31.593,34.851,31.567,34.79,31.516,34.72,31.4]],[`Coast Road`,2,[34.658,31.756,34.71,31.932,34.753,32.054,34.8,32.105,34.85,32.174,34.875,32.324,34.893,32.499,34.917,32.616,34.973,32.79,34.973,32.828,35.027,32.813,35.068,32.825,35.089,32.921,35.102,33.048,35.153,33.09,35.206,33.267,35.293,33.453,35.37,33.56]],[`Jezreel Valley road`,6,[35.068,32.825,35.108,32.754,35.109,32.664,35.184,32.585,35.33,32.557,35.395,32.55,35.503,32.504,35.577,32.496,35.671,32.502,35.805,32.465,36.013,32.5]],[`Negev route`,9,[34.39,31.46,34.507,31.408,34.607,31.382,34.696,31.297,34.841,31.245,34.998,31.231,35.126,31.281,35.173,31.262,35.235,31.187,35.317,31.05,35.43,30.99,35.627,30.987]],[`Guvrin approach`,3,[34.55,31.66,34.702,31.648,34.89,31.619,34.971,31.591,35.111,31.525]],[`Lachish approach`,3,[34.39,31.46,34.624,31.521,34.851,31.567,34.958,31.527,35.111,31.525]],[`Sorek approach`,3,[34.658,31.756,34.85,31.779,34.911,31.785,34.976,31.751,35.04,31.773,35.127,31.766,35.221,31.77]],[`Elah approach`,3,[34.55,31.66,34.848,31.702,34.937,31.701,34.976,31.681,35.075,31.679,35.168,31.69]],[`Lower Galilee crossing`,7,[35.089,32.921,35.183,32.863,35.258,32.786,35.279,32.754,35.362,32.764,35.422,32.816]],[`Dothan Pass`,6,[35.238,32.413,35.22,32.46,35.221,32.522,35.184,32.585]],[`Route to the rift`,5,[34.932,32.104,35.071,32.164,35.151,32.228,35.282,32.213,35.338,32.287,35.419,32.253,35.496,32.191,35.621,32.196]]],R={"Via Maris":`Follow the international highway from Egypt to Gaza, past the springs at Aphek and through the pass at Megiddo. From the Jezreel Valley it turns toward Galilee, Hazor and the road to Damascus.`,"Ridge Route":`The watershed ridge linked Hebron, Bethlehem and the Benjamin Plateau. Travelers could follow the high spine north without repeatedly descending into the deep side valleys.`,"Way of Beth-horon":`From Joppa the road crossed the Aijalon Valley, climbed past the two Beth-horons and reached Gibeon on the Benjamin Plateau. Joshua 10 describes a pursuit down this steep approach.`,"Shephelah Connection":`A north–south road linked the five east–west valleys of the foothills. Towns at the junctions could guard both travel along the hills and approaches into Judah.`,"Coast Road":`A coastal alternative to the inland trunk road. Trace its course past Joppa and Caesarea, then notice the detour around the headland of Carmel before Acco.`,"Jezreel Valley road":`The valley links the Plain of Acco in the northwest with the Jordan crossing by Beth-shean in the southeast. Look for the passes where northbound roads enter the valley.`,"Negev route":`The open southern corridor ran from the coast through Gerar and Beersheba toward Arad. Wells and seasonal runoff helped support trade with the desert and Egypt.`,"Guvrin approach":`This valley linked the southern coastal plain with the Judean hills. Near Maresha it crossed the north–south road through the foothills.`,"Lachish approach":`From Gaza this southern route led past fortified Lachish toward the high plain at Hebron. A force approaching Judah from the southwest had to reckon with Lachish.`,"Sorek approach":`Follow the Sorek from the lowlands past Timnah and Beth Shemesh. Farther east, broken ridges complicated the ascent toward Jerusalem.`,"Elah approach":`This road from Gath to the hills below Bethlehem crossed the valley where David met Goliath. Find Azekah and Socoh on the way inland.`,"Lower Galilee crossing":`East–west valleys across Lower Galilee allowed travelers to cross from the plain near Acco toward the lake without climbing every ridge.`,"Dothan Pass":`The road out of Samaria turns north through the Dothan area toward Jezreel. Compare the caravan journey in Genesis 37:17–28.`,"Route to the rift":`An east–west passage through the hills converged on Shechem, then continued past Tirzah toward the Jordan. Notice how valley openings break up the highlands.`},rt=[[`Jordan River`,[35.69,33.246,35.646,33.223,35.631,33.189,35.611,33.169,35.622,33.101,35.614,33.054,35.628,32.999,35.614,32.969,35.631,32.932,35.618,32.884]],[`Jordan River`,[35.575,32.717,35.562,32.681,35.565,32.643,35.556,32.61,35.57,32.586,35.562,32.521,35.578,32.473,35.561,32.43,35.574,32.388,35.561,32.343,35.567,32.293,35.547,32.252,35.557,32.19,35.549,32.151,35.563,32.087,35.536,32.043,35.55,32.002,35.535,31.963,35.548,31.913,35.538,31.873,35.55,31.838,35.536,31.779]],[`Jordan River`,[35.653,33.249,35.631,33.189]],[`Jordan River`,[35.57,33.52,35.603,33.38,35.58,33.278,35.611,33.169]],[`Yarmuk`,[35.563,32.643,35.59,32.651,35.624,32.681,35.663,32.688,35.724,32.71,35.802,32.687,35.911,32.729,36.029,32.713,36.13,32.601]],[`Jabbok`,[35.557,32.19,35.62,32.191,35.681,32.167,35.76,32.177,35.856,32.198,35.945,32.185,36.03,32.149,36.112,32.095,36.028,32.061,35.98,32.01,35.932,31.952]],[`Arnon`,[35.564,31.459,35.648,31.478,35.727,31.441,35.813,31.463,35.892,31.422,35.936,31.466,36.012,31.481,36.12,31.447]],[`Yarkon`,[34.771,32.1,34.8,32.092,34.836,32.11,34.889,32.116,34.932,32.104]],[`Kishon`,[35.031,32.819,35.082,32.764,35.108,32.696,35.157,32.661,35.193,32.647,35.256,32.59,35.293,32.565]],[`Sorek Valley`,[34.703,31.932,34.79,31.882,34.85,31.827,34.946,31.777,35.007,31.755,35.105,31.752,35.161,31.79,35.2,31.79]]],it=[35.22778,31.7766,35.22633,31.7794,35.22957,31.78129,35.2302,31.781,35.23381,31.78299,35.23628,31.78329,35.23704,31.7808,35.23722,31.77891,35.23769,31.77594,35.23644,31.7753,35.23413,31.77481,35.23236,31.7741,35.22976,31.77291,35.2281,31.77275,35.22778,31.7766],at=[35.23386,31.7802,35.23704,31.78057,35.23769,31.77594,35.23458,31.77585,35.23386,31.7802],z=[[35.2232,31.786,35.224,31.78,35.226,31.775,35.22617,31.77229,35.22728,31.76924,35.23,31.768,35.23438,31.7681,35.23715,31.76703,35.24,31.764],[35.231,31.794,35.237,31.787,35.23967,31.78307,35.23882,31.77968,35.23879,31.77637,35.23721,31.77344,35.23767,31.77023,35.23715,31.76703,35.24,31.764,35.26,31.758],[35.22957,31.78129,35.23184,31.77852,35.23335,31.77596,35.23412,31.77281,35.23487,31.77041,35.23715,31.76703],[35.22778,31.7766,35.2304,31.77675,35.23335,31.77596],[35.2322,31.783,35.23592,31.78156,35.239,31.78045]],ot=(e,t,n)=>Math.min(n,Math.max(t,e)),B=`Jerusalem.Jericho.Bethlehem.Nazareth.Capernaum.Beersheba.Hebron.Joppa.Caesarea.Megiddo.Shechem.Gaza.Dan.Samaria.Beth-shean.Tyre.Ashkelon.Acco.Ein Gedi.Masada.Bethel.Ashdod.Rabbath Ammon.Hazor.Lachish.Medeba.Tiberias.Arad.Dothan.Ramoth-gilead.Gath.Shiloh.Jezreel.Mount Carmel.Mount Nebo.Mount Hermon.Kadesh-barnea?.Damascus.Sidon.Dibon.Heshbon.Zarephath.Gadara`.split(`.`),V=e=>e.name===`Mount Carmel`?10.5:e.name===`Mount Tabor`?22.5:B.includes(e.name)?B.indexOf(e.name):e.refs.length?80:120,st=[...I].sort((e,t)=>V(e)-V(t)),ct=[`Tyre`,`Acco`,`Joppa`,`Caesarea`,`Gaza`,`Ashdod`,`Ashkelon`,`Dor`,`Achzib`,`Sidon`,`Zarephath`,`Samaria`,`Nazareth`,`Masada`,`Ein Gedi`,`Bethel`,`Hebron`,`Bethlehem`,`Tiberias`,`Megiddo`,`Mount Carmel`,`Lachish`,`Dan`,`Hazor`,`Qumran`],lt=[[`GALILEE`,35.32,33.023,6,-9],[`GOLAN`,35.934,33.07,6,0],[`SAMARIA`,35.221,32.112,4,0],[`JUDAH`,35.125,31.402,3,-7],[`NEGEV`,34.996,31.085,8,0],[`GILEAD`,35.96,32.364,0,0],[`MOAB`,35.914,31.321,0,0],[`AMMON`,36.205,32.05,0,0],[`PHILISTIA`,34.627,31.541,1,-33],[`COASTAL PLAIN`,34.927,32.272,1,-77],[`SHEPHELAH`,34.87,31.696,2,-70],[`JEZREEL VALLEY`,35.34,32.56,5,12],[`BASHAN`,36.33,32.833,0,0],[`EDOM`,35.67,30.668,0,0],[`SINAI`,33.697,28.79,8,0],[`SHUR`,33.22,30.48,8,0],[`PARAN`,34.26,29.92,8,0],[`ZIN`,34.75,30.79,8,0],[`LEBANON`,35.683,33.7,0,0],[`SYRIA`,36.817,33.495,0,0],[`JUDEAN WILDERNESS`,35.306,31.582,3,-72],[`BENJAMIN PLATEAU`,35.212,31.866,3,-8],[`UPPER GALILEE`,35.35,33.035,6,-8],[`LOWER GALILEE`,35.305,32.846,6,0],[`SHARON`,34.917,32.29,1,-75],[`HILL COUNTRY OF JUDAH`,35.132,31.609,3,-70]],ut={"COASTAL PLAIN":[390,970],SHEPHELAH:[580,1900],"JEZREEL VALLEY":[540,2400],"JUDEAN WILDERNESS":[1050,3600],"BENJAMIN PLATEAU":[2200,11e3],GALILEE:[0,780],"UPPER GALILEE":[780,3500],"LOWER GALILEE":[780,3500],SHARON:[970,3900],"HILL COUNTRY OF JUDAH":[1500,5800]},dt=[`Dead Sea`,`Sea of Galilee`,`Jordan River`,`Mediterranean Sea`],ft=new Map,pt=class{constructor(e,t){this.canvas=e,this.ctx=e.getContext(`2d`),this.events=t,this.layers={places:!0,mountains:!0,regions:!0,water:!0,routes:!0,relief:!0},this.selected=L.Jerusalem,this.width=this.height=0,this.draw=this.draw.bind(this),this.overview=this.image(`/overview.webp`),this.ship=this.image(`/ship.svg`),this.resize(),this.home(!0),this.listen(),new ResizeObserver(()=>this.resize()).observe(e),document.fonts.ready.then(()=>this.invalidate())}image(e){let t=new Image;return t.onload=()=>this.invalidate(),t.src=i(e),t}resize(){let{width:e,height:t}=this.canvas.getBoundingClientRect();if(!e||!t)return;let n=this.atHome;this.width=e,this.height=t,this.dpr=Math.min(2.5,devicePixelRatio),this.canvas.width=Math.round(e*this.dpr),this.canvas.height=Math.round(t*this.dpr),n?this.home(!0):this.invalidate()}get mobile(){return this.width<760}get sx(){return this.scale*.91}get minScale(){return Math.min(this.height/6.3,this.width/3.3)}get focus(){return this.mobile?[this.width/2,this.height*(document.body.classList.contains(`panel-open`)?.31:.48)]:[(this.width+Math.min(365,this.width*.32))*.5,this.height*.5]}home(e=!1){let t=this.mobile?Math.max(272,this.height/2.33):Math.min(Math.max(277,this.height/2.39),this.width/2.82),n=this.mobile?0:Math.min(this.width*.105,140);this.fly(35.23-n/(t*.91),this.mobile?31.779-this.height*.19/t:32.192,t,e),this.atHome=!0}go(e,t,n,r=!1){let[i,a]=this.focus,o=ot(Math.min(this.height,this.mobile?this.width*1.4:(this.width-328)*1.42)/n,this.minScale,34e4);this.fly(e-(i-this.width/2)/(.91*o),t+(a-this.height/2)/o,o,r)}showRoute(e){let t=nt.find(([t])=>t===e.name)[2],n=t.filter((e,t)=>t%2==0),r=t.filter((e,t)=>t%2!=0),i=Math.min(...n),a=Math.max(...n),o=Math.min(...r),s=Math.max(...r),[c,l]=this.focus,u=this.mobile?this.width:this.width-Math.min(365,this.width*.32),d=Math.min(u*.8/(a-i),this.height*(this.mobile?.38:.82)/(s-o));this.fly((a+i)/2-(c-this.width/2)/(.91*d),(o+s)/2+(l-this.height/2)/d,d)}reveal(e,t=!1){let[n,r]=this.project(e.x,e.y);if(!t&&n>(this.mobile?48:394)&&n<this.width-118&&r>92&&r<this.height*(this.mobile?.51:.89))return;let i=this.scale;t&&(i=e.city?76e3:e.type===`water`?Math.max(660,Math.min(1750,i)):Math.max(1050,Math.min(3800,i)));let[a,o]=this.focus;this.fly(e.x-(a-this.width/2)/(.91*i),e.y+(o-this.height/2)/i,i)}fly(e,t,n,r=!1){this.atHome=!1,cancelAnimationFrame(this.tween),this.events.hideTip();let i=performance.now(),a=this.x,o=this.y,s=this.scale,c=r||!s||matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:610,l=r=>{let u=c?ot((r-i)/c,0,1):1,d=u*u*(3-2*u);this.scale=u===1?n:s*(n/s)**+d,this.x=u===1?e:a+(e-a)*d,this.y=u===1?t:o+(t-o)*d,this.invalidate(),u<1&&(this.tween=requestAnimationFrame(l))};l(i)}project(e,t){return[(e-this.x)*this.sx+this.width/2,(this.y-t)*this.scale+this.height/2]}world(e,t){return[this.x+(e-this.width/2)/this.sx,this.y-(t-this.height/2)/this.scale]}invalidate(){this.frame||=requestAnimationFrame(this.draw)}zoom(e,t=this.width/2,n=this.height/2){this.interrupt();let[r,i]=this.world(t,n);if(e>1&&this.scale*e>=125e3&&pe(r,i)&&this.events.enterCity(r,i))return!0;this.scale=ot(this.scale*e,this.minScale,34e4),this.x=r-(t-this.width/2)/this.sx,this.y=i+(n-this.height/2)/this.scale,this.invalidate()}interrupt(){cancelAnimationFrame(this.tween),this.atHome=!1,this.events.hideTip()}pan(e,t){this.interrupt(),this.x-=e/this.sx,this.y+=t/this.scale,this.invalidate()}listen(){let e=this.canvas,t=new Map,n,r=!1,i=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]},a=()=>{let[e,n]=t.values();return[Math.hypot(e[0]-n[0],e[1]-n[1]),(e[0]+n[0])/2,(e[1]+n[1])/2]};e.onwheel=e=>{e.preventDefault(),this.zoom(Math.exp(-ot(e.deltaY*(e.deltaMode?18:1),-270,270)*.0026),...i(e))},e.onpointerdown=a=>{a.button===0&&(e.setPointerCapture(a.pointerId),this.interrupt(),n=i(a),t.set(a.pointerId,n),r=t.size>1,e.style.cursor=`grabbing`)},e.onpointermove=o=>{let s=i(o),c=t.get(o.pointerId);if(!c){if(o.pointerType===`touch`)return;let t=this.hit(...s);e.style.cursor=t?`pointer`:`grab`,this.events.hover(t,...s)}else if(t.size===2){let[e,n,r]=a();t.set(o.pointerId,s);let[i,c,l]=a();if(this.zoom(i/(e||1),n,r)){t.clear();return}this.pan(c-n,l-r)}else!r&&Math.hypot(s[0]-n[0],s[1]-n[1])<4||(r=!0,this.pan(s[0]-c[0],s[1]-c[1]),t.set(o.pointerId,s))},e.onpointerup=n=>{t.has(n.pointerId)&&(t.delete(n.pointerId),e.style.cursor=`grab`,r||this.events.click(this.hit(...i(n))))},e.onpointercancel=e=>t.delete(e.pointerId),e.onpointerleave=()=>this.events.hideTip(),e.ondblclick=e=>this.zoom(1.85,...i(e)),e.onkeydown=e=>{let t={ArrowLeft:[65,0],ArrowRight:[-65,0],ArrowUp:[0,65],ArrowDown:[0,-65]}[e.key];t&&(this.pan(...t),e.preventDefault()),[`+`,`=`].includes(e.key)&&this.zoom(1.6),e.key===`-`&&this.zoom(.625)}}hit(e,t){let n=this.hits?.find(({box:[n,r,i,a]})=>e>=n&&e<=i&&t>=r&&t<=a);if(n)return n.item;if(this.paths){for(let[n,r]of this.paths)if(this.ctx.isPointInStroke(n,e*this.dpr,t*this.dpr))return r}}background(){let e=this.ctx,[t,n]=this.project(32,35),r=this.scale,i=6*this.sx,a=r*8;if(e.fillStyle=`#e7d7b4`,e.fillRect(0,0,this.width,this.height),this.overview.naturalWidth){if(e.save(),this.layers.relief||(e.filter=`saturate(.3) brightness(1.12)`),e.drawImage(this.overview,t,n,i,a),t>0&&e.drawImage(this.overview,0,0,2,this.overview.height,0,n,t+1,a),t+i<this.width&&e.drawImage(this.overview,this.overview.width-2,0,2,this.overview.height,t+i-1,n,this.width-t-i+1,a),r>590)for(let t=32;t<38;t++)for(let n=28;n<=35;n++){let[i,a]=this.project(t,n);if(i>this.width||a>this.height||i+this.sx<0||a+r<0)continue;let o=`/relief/${t}-${n}.webp`;ft.has(o)||ft.set(o,this.image(o));let s=ft.get(o);s.naturalWidth&&e.drawImage(s,i,a,this.sx+.25,r+.25)}if(e.restore(),r>9500){let[t,n]=this.project(35.2,31.81);t<this.width&&t+this.sx*.07>0&&n<this.height&&n+r*.07>0&&(this.local??=this.image(`/jerusalem.webp`),this.local.naturalWidth&&(e.save(),e.globalAlpha=ot((r-9500)/8e3,0,1),e.drawImage(this.local,t,n,.07*this.sx,.07*r),e.restore()))}}}stroke(e,t,n,r=[],i=!0,a){let o=this.ctx,s=new Path2D,c=[];for(let t=0;t<e.length;t+=2)c.push(this.project(e[t],e[t+1]));s.moveTo(...c[0]);for(let e=1;e<c.length;e++){let[t,n]=c[e],r=c[e+1];i&&r?s.quadraticCurveTo(t,n,(t+r[0])/2,(n+r[1])/2):s.lineTo(t,n)}return a&&(o.fillStyle=a,o.fill(s)),o.strokeStyle=t,o.lineWidth=n,o.setLineDash(r),o.stroke(s),o.setLineDash([]),s}geography(){let e=this.scale,t=this.ctx;if(this.layers.water&&e<21e3)for(let[t,n]of rt){let r=t===`Jordan River`,i=[];for(let e=0;e<n.length-2;e+=2){let[t,r,a,o]=n.slice(e,e+4),s=Math.ceil(Math.hypot(a-t,o-r)*135);for(let n=0;n<s;n++){let c=n/s,l=n+e*37;i.push(t+(a-t)*c+.0045*Math.sin(l*2.74),r+(o-r)*c+.0034*Math.cos(l*1.8))}}let a=ot(e/260,1,3)*(r?2.05:1.04);this.stroke(i,`#faf3d485`,a+1.35);let o=this.stroke(i,r?`#3586a0`:`#558e9c`,a);this.paths.push([o,L[t]])}if(this.layers.routes&&e<14500)for(let[t,n,r]of nt){let i=this.route?.name===t;if(!i&&e<520&&[`Sorek approach`,`Elah approach`,`Guvrin approach`,`Lachish approach`,`Dothan Pass`,`Lower Galilee crossing`].includes(t))continue;let a=i?4:ot(e/215,1.5,2.4);this.stroke(r,i?`#fff8dc`:`#fff1cd99`,a+1.6);let o=this.stroke(r,i?`#b03210`:`#a54f2dee`,a,i?[]:[5.4,4.1]);this.paths.push([o,{name:t,lesson:n-1,route:!0,description:R[t]}])}if(e>1e4){for(let t of z)this.stroke(t,`#8e764138`,e*85e-5),this.stroke(t,`#725c3699`,1.25,[4,4]);if(this.stroke(it,`#67462d`,4,[],!1,`#ffecca88`),this.stroke(at,`#75573e`,2.5,[],!1,`#e3bd86cc`),this.layers.routes)for(let e of[[35.22957,31.78129,35.23105,31.77915,35.23106,31.77499,35.231,31.77366],[35.22778,31.77659,35.2311,31.77665,35.2344,31.77693],[35.23105,31.77915,35.23378,31.7795,35.23417,31.78005],[35.23381,31.78299,35.23417,31.78005,35.23704,31.7808,35.2397,31.78062,35.24666,31.78125],[35.22633,31.7794,35.2297,31.77858,35.2311,31.77865],[35.23413,31.77481,35.23458,31.77585,35.2344,31.77693]])this.stroke(e,`#fbf0d7`,5,[],!1),this.stroke(e,`#ad663d`,1.8,[5,3],!1);for(let e of[`Pool of Israel`,`Pool of Bethesda`,`Pool of Siloam`,`Hezekiah's (Tower) Pool`,`Serpent's Pool`,`Moat and Pool`]){let{x:t,y:n}=L[e],r=26e-5,i=37e-5;this.stroke([t-r,n+i,t+r,n+i,t+r,n-i,t-r,n-i,t-r,n+i],`#4a7677`,1.3,[],!1,`#8ebcc4`)}for(let e of[`Damascus Gate`,`Jaffa Gate`,`Eastern Gate`,`Dung Gate`,`New Gate`,`Herod's Gate`,`Zion Gate`,`Stephen's (Lion's) Gate`]){let{x:n,y:r}=L[e],[i,a]=this.project(n,r);t.fillStyle=`#f8dcab`,t.strokeStyle=`#79512d`,t.lineWidth=2,t.fillRect(i-6,a-6,12,12),t.strokeRect(i-6,a-6,12,12)}for(let[e,t]of Object.entries(se)){let n=e.includes(`Hezekiah`)||e.includes(`Channel`);(!n||this.layers.water)&&this.stroke(t.flat(),n?`#377f99`:`#865e40`,2.4,[],!1)}}if(this.ship.naturalWidth&&e>160&&e<850){let[n,r]=this.project(34.19,32.74),i=ot(e*.31,66,138);t.save(),t.globalAlpha=.81,t.drawImage(this.ship,n-i/2,r-i*.4,i,i*.737),t.restore()}}intersects(e){return this.occupied.some(t=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1])}label(e,t,n,{size:r=15,font:i=`Atlas`,weight:a=600,color:o=`#302d24`,spacing:s=0,angle:c=0,italic:l=!1,halo:u=`#fff4d8ee`,line:d=3.3,align:f=`center`,force:p=!1,allow:m=!1,item:h,gap:g=2}={}){if(t<-180||t>this.width+180||n<-140||n>this.height+140)return;let _=this.ctx;_.font=`${l?`italic `:``}${a} ${r}px ${i}`,_.letterSpacing=s+`px`;let v=_.measureText(e).width,y=c*Math.PI/180,b=t+(f===`center`?0:f===`left`?1:-1)*v/2,x=(Math.abs(v*Math.cos(y))+Math.abs(r*Math.sin(y)))/2+g,S=(Math.abs(v*Math.sin(y))+Math.abs(r*Math.cos(y)))/2+g,C=[b-x,n-S,b+x,n+S];return!p&&this.intersects(C)?!1:(m||this.occupied.push(C),h&&this.hits.push({box:C,item:h}),_.save(),_.translate(t,n),_.rotate(y),_.textAlign=f,_.textBaseline=`middle`,_.fillStyle=o,d&&(_.lineWidth=d,_.strokeStyle=u,_.strokeText(e,0,0)),_.fillText(e,0,0),_.restore(),!0)}regional(){let e=this.scale,t=this.width>=1050;if(this.layers.water&&e<5e3)for(let n of dt){let r=L[n],[i,a]=this.project(r.x,r.y);if(r!==this.selected){if(n===`Mediterranean Sea`){if(e<255||e>750||!t||document.body.classList.contains(`panel-open`)&&i<435)continue;[i,a]=this.project(34.25,32.35);for(let[t,n]of[`Mediterranean`,`Sea`].entries())this.label(n,i,a+t*33,{size:ot(e*.061,21,28),weight:500,italic:!0,color:`#245f75`,line:0,spacing:2.5,item:r})}else n===`Sea of Galilee`?(e<920&&(i+=e*.081+55),this.label(n,i,a,{size:e<740?16:20,italic:!0,weight:600,color:`#256580`,halo:e<920?`#fff4d8ce`:`#c5e3dc`,line:3,item:r})):n===`Dead Sea`?this.label(n,i,a,{angle:-78,size:ot(e*.049,14,23),italic:!0,spacing:1.7,color:`#174f63`,halo:`#aed6d6`,line:2,item:r}):e>235&&this.label(n,i+17,a+2,{angle:-87,size:15,italic:!0,spacing:1,color:`#23657b`,halo:`#fff3d1`,line:3,item:r})}}if(this.layers.regions){for(let[t,n,r,i,a]of lt){let[o,s]=ut[t]||[0,1900];if(e<o||e>s)continue;let[c,l]=this.project(n,r),u=t.length>=9?13:ot(e*.05,15,25);this.label(t,c,l,{size:u,weight:650,color:i===0?`#846540`:`#4a5231`,spacing:t.length>=9?2.4:4,halo:`#fff0ca8a`,line:2.5,angle:a,item:{name:t,lesson:i,regional:!0}})}if(this.layers.water&&e>305&&e<2800)for(let t of[`Yarmuk`,`Arnon`,`Jabbok`,`Kishon`,`Yarkon`]){let n=L[t];if(n===this.selected||e<660&&[`Kishon`,`Yarkon`].includes(t))continue;let[r,i]=this.project(n.x,n.y);this.label(t,r+22,i-19,{size:13.5,italic:!0,color:`#356d79`,weight:500,angle:-10,halo:`#fff3d1`,line:2.6,item:n})}}}pin(e,t){let n=this.ctx;n.save(),n.translate(e,t);for(let[e,t]of[[20,`#a5371926`],[12,`#b14c253d`]])n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.fillStyle=t,n.fill();n.shadowColor=`#54220c50`,n.shadowBlur=5,n.shadowOffsetY=2,n.fillStyle=`#bd4d27`,n.strokeStyle=`#fff9e9`,n.lineWidth=2.5,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-2,-4,-16,-16,-16,-26),n.arc(0,-26,16,Math.PI,2*Math.PI),n.bezierCurveTo(16,-16,2,-4,0,0),n.fill(),n.stroke(),n.shadowBlur=0,n.shadowOffsetY=0,n.fillStyle=`#fff7de`,n.beginPath(),n.arc(0,-26,6,0,Math.PI*2),n.fill(),n.restore()}markers(){let e=this.scale,t=this.ctx,n=this.selected;if(n){let[t,r]=this.project(n.x,n.y);this.pin(t,r),this.hits.push({box:[t-18,r-46,t+18,r+7],item:n}),this.occupied.push([t-18,r-46,t+18,r+6]);let i=t>this.width-178;this.label(n.name,t+(i?-22:22),r-(n.name===`Jerusalem`&&e<330?5:10),{weight:740,size:22,color:`#892f18`,halo:`#fff3d6`,line:4.6,align:i?`right`:`left`,force:!0,item:n})}this.regional();for(let r of st){let i=V(r),a=r.type===`mountain`;if((a?!this.layers.mountains:!this.layers.places)||r===n||r.type===`water`||r.city&&e<12300||r.name===`Jerusalem`&&e>15e3||e<185&&i>16||e<245&&i>25||e<480&&i>46||e<670&&i>90&&!a||e<890&&r.type===`valley`)continue;let[o,s]=this.project(r.x,r.y);if(o<-6||s<-6||o>this.width+6||s>this.height+6)continue;let c=[o-5,s-5,o+5,s+5];if(this.intersects(c)&&!(r.name===`Jericho`&&n?.name===`Jerusalem`&&e>=275))continue;let l=i<16||r.city&&r.refs.length,u=l?16.5:e<525?14.5:15,d=ct.includes(r.name)?-1:1,f=r.name===`Jericho`&&e<610?[[0,-16],[d*10,0],[-d*10,0]]:[[d*10,0],[-d*10,0],[0,-17],[0,17]],p=!1;for(let[t,n]of f){let i=a&&e<600?r.name.replace(`Mount `,`Mt. `):r.name;if(p=this.label(i,o+t,s+n,{align:t===0?`center`:t>0?`left`:`right`,weight:l?705:600,size:u,italic:a||r.type===`valley`,halo:`#fff3d7`,line:3.6,item:r,gap:1.7}))break}!p&&i>=30&&e<1050&&!a||(this.occupied.push(c),this.hits.push({box:[o-9,s-9,o+9,s+9],item:r}),t.save(),t.translate(o,s),t.strokeStyle=`#fff8df`,t.fillStyle=`#463728`,t.lineWidth=2,t.beginPath(),a?(t.moveTo(-7,5),t.lineTo(0,-7),t.lineTo(7,5),t.closePath()):t.arc(0,0,l?5.1:4.1,0,Math.PI*2),t.stroke(),t.fill(),l&&!a&&(t.fillStyle=`#fff2cf`,t.beginPath(),t.arc(0,0,1.8,0,Math.PI*2),t.fill()),t.restore())}}draw(){this.frame=0,this.hits=[],this.occupied=[],this.paths=[];let e=this.ctx;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.lineJoin=`round`,e.lineCap=`round`;let t=Math.min(3,this.width/(2*this.sx)),n=Math.min(4,this.height/(2*this.scale));this.x=ot(this.x,32+t,38-t),this.y=ot(this.y,27+n,35-n),this.background(),this.geography(),this.markers(),e.lineWidth=10;let r=this.sx/(111.32*Math.cos(this.y*Math.PI/180)),i=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,25,50,100,200,500].filter(e=>e*r<107).at(-1)||.01;this.events.scale(i*r,i>=1?i+` km`:i*1e3+` m`)}},mt=1e3,ht=1001,gt=1002,_t=1003,en=1004,tn=1005,nn=1006,rn=1007,an=1008,on=1009,sn=1010,cn=1011,ln=1012,un=1013,dn=1014,fn=1015,pn=1016,mn=1017,hn=1018,gn=1020,_n=35902,er=35899,tr=1021,nr=1022,rr=1023,ir=1026,ar=1027,or=1028,sr=1029,cr=1030,lr=1031,ur=1033,dr=33776,fr=33777,pr=33778,mr=33779,hr=35840,gr=35841,_r=35842,ei=35843,ti=36196,ni=37492,ri=37496,ii=37488,ai=37489,oi=37490,si=37491,ci=37808,li=37809,ui=37810,di=37811,fi=37812,pi=37813,mi=37814,hi=37815,gi=37816,_i=37817,ea=37818,ta=37819,na=37820,ra=37821,ia=36492,aa=36494,oa=36495,sa=36283,ca=36284,la=36285,ua=36286,da=2300,fa=2301,pa=2302,ma=2303,ha=2400,ga=2401,_a=2402,eo=3200,to=`srgb`,no=`srgb-linear`,ro=`linear`,io=`srgb`,ao=7680,oo=35044,so=2e3;function co(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var lo={};function uo(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fo(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=fo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=fo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function po(...e){let t=e.join(` `);t in lo||(lo[t]=!0,H(...e))}var mo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ho=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},go=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_o=Math.PI/180,es=180/Math.PI;function ts(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(go[e&255]+go[e>>8&255]+go[e>>16&255]+go[e>>24&255]+`-`+go[t&255]+go[t>>8&255]+`-`+go[t>>16&15|64]+go[t>>24&255]+`-`+go[n&63|128]+go[n>>8&255]+`-`+go[n>>16&255]+go[n>>24&255]+go[r&255]+go[r>>8&255]+go[r>>16&255]+go[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function ns(e,t,n){return(1-n)*e+n*t}function rs(e){return 2**Math.floor(Math.log2(e))}function is(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},as=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ss.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ss.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return os.copy(this).projectOnVector(e),this.sub(os)}reflect(e){return this.sub(os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},os=new K,ss=new as,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return po(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cs.makeScale(e,t)),this}rotate(e){return po(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cs.makeRotation(-e)),this}translate(e,t){return po(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cs=new q,ls=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),us=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:no,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ds(e.r),e.g=ds(e.g),e.b=ds(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fs(e.r),e.g=fs(e.g),e.b=fs(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ro:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[no]:{primaries:t,whitePoint:r,transfer:ro,toXYZ:ls,fromXYZ:us,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:to},outputColorSpaceConfig:{drawingBufferColorSpace:to}},[to]:{primaries:t,whitePoint:r,transfer:io,toXYZ:ls,fromXYZ:us,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:to}}}),e}();function ds(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fs(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ps,ms=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=co(`canvas`)),ps.width=e.width,ps.height=e.height;let t=ps.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=co(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ds(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ds(t[e]/255)*255):t[e]=ds(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hs=0,gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hs++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_s(r[t].image)):e.push(_s(r[t]))}else e=_s(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _s(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ms.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var ec=0,tc=new K,nc=class e extends ho{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ht,i=ht,a=nn,o=an,s=rr,c=on,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=ts(),this.name=``,this.source=new gs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mt:e.x-=Math.floor(e.x);break;case ht:e.x=e.x<0?0:1;break;case gt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mt:e.y-=Math.floor(e.y);break;case ht:e.y=e.y<0?0:1;break;case gt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nc.DEFAULT_IMAGE=null,nc.DEFAULT_MAPPING=300,nc.DEFAULT_ANISOTROPY=1;var rc=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends ho{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rc(0,0,e,t),this.scissorTest=!1,this.viewport=new rc(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nc({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ac=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oc=class extends nc{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sc=class extends nc{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cc=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lc.setFromMatrixColumn(e,0).length(),i=1/lc.setFromMatrixColumn(e,1).length(),a=1/lc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dc,e,fc)}lookAt(e,t,n){let r=this.elements;return hc.subVectors(e,t),hc.lengthSq()===0&&(hc.z=1),hc.normalize(),pc.crossVectors(n,hc),pc.lengthSq()===0&&(Math.abs(n.z)===1?hc.x+=1e-4:hc.z+=1e-4,hc.normalize(),pc.crossVectors(n,hc)),pc.normalize(),mc.crossVectors(hc,pc),r[0]=pc.x,r[4]=mc.x,r[8]=hc.x,r[1]=pc.y,r[5]=mc.y,r[9]=hc.y,r[2]=pc.z,r[6]=mc.z,r[10]=hc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lc.set(r[0],r[1],r[2]).length(),o=lc.set(r[4],r[5],r[6]).length(),s=lc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),uc.copy(this);let c=1/a,l=1/o,u=1/s;return uc.elements[0]*=c,uc.elements[1]*=c,uc.elements[2]*=c,uc.elements[4]*=l,uc.elements[5]*=l,uc.elements[6]*=l,uc.elements[8]*=u,uc.elements[9]*=u,uc.elements[10]*=u,t.setFromRotationMatrix(uc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=so,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=so,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lc=new K,uc=new cc,dc=new K(0,0,0),fc=new K(1,1,1),pc=new K,mc=new K,hc=new K,gc=new cc,_c=new as,el=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};el.DEFAULT_ORDER=`XYZ`;var tl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},nl=0,rl=new K,il=new as,al=new cc,ol=new K,sl=new K,cl=new K,ll=new as,ul=new K(1,0,0),dl=new K(0,1,0),fl=new K(0,0,1),pl={type:`added`},ml={type:`removed`},hl={type:`childadded`,child:null},gl={type:`childremoved`,child:null},_l=!0,eu=!0,tu=class e extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nl++}),this.uuid=ts(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new el,r=new as,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cc},normalMatrix:{value:new q}}),this.matrix=new cc,this.matrixWorld=new cc,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=eu,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return il.setFromAxisAngle(e,t),this.quaternion.multiply(il),this}rotateOnWorldAxis(e,t){return il.setFromAxisAngle(e,t),this.quaternion.premultiply(il),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return rl.copy(e).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(al.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?al.lookAt(sl,ol,this.up):al.lookAt(ol,sl,this.up),this.quaternion.setFromRotationMatrix(al),r&&(al.extractRotation(r.matrixWorld),il.setFromRotationMatrix(al),this.quaternion.premultiply(il.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),hl.child=e,this.dispatchEvent(hl),hl.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ml),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),al.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),al.multiply(e.parent.matrixWorld)),e.applyMatrix4(al),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),hl.child=e,this.dispatchEvent(hl),hl.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,cl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,ll,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return po(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){po(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return po(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),eu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){po(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),eu=e}};tu.DEFAULT_UP=new K(0,1,0);var nu=class extends tu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ru={type:`move`},iu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ru)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},au={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ou={h:0,s:0,l:0},su={h:0,s:0,l:0};function cu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=to){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=cu(i,r,e+1/3),this.g=cu(i,r,e),this.b=cu(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=to){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=to){let n=au[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=to){return J.workingToColorSpace(lu.copy(this),e),Math.round(W(lu.r*255,0,255))*65536+Math.round(W(lu.g*255,0,255))*256+Math.round(W(lu.b*255,0,255))}getHexString(e=to){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(lu.copy(this),t);let n=lu.r,r=lu.g,i=lu.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(lu.copy(this),t),e.r=lu.r,e.g=lu.g,e.b=lu.b,e}getStyle(e=to){J.workingToColorSpace(lu.copy(this),e);let t=lu.r,n=lu.g,r=lu.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ou),this.setHSL(ou.h+e,ou.s+t,ou.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ou),e.getHSL(su),ou.s===0&&(ou.h=su.h),su.s===0&&(su.h=ou.h);let n=ns(ou.h,su.h,t),r=ns(ou.s,su.s,t),i=ns(ou.l,su.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lu=new Y;Y.NAMES=au;var uu=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},du=class extends tu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new el,this.environmentIntensity=1,this.environmentRotation=new el,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fu=new K,pu=new K,mu=new K,hu=new K,gu=new K,_u=new K,ed=new K,td=new K,nd=new K,rd=new K,id=new rc,ad=new rc,od=new rc,sd=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fu.subVectors(e,t),r.cross(fu);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fu.subVectors(r,t),pu.subVectors(n,t),mu.subVectors(e,t);let a=fu.dot(fu),o=fu.dot(pu),s=fu.dot(mu),c=pu.dot(pu),l=pu.dot(mu),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hu)!==null&&hu.x>=0&&hu.y>=0&&hu.x+hu.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hu)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hu.x),s.addScaledVector(a,hu.y),s.addScaledVector(o,hu.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return id.setScalar(0),ad.setScalar(0),od.setScalar(0),id.fromBufferAttribute(e,t),ad.fromBufferAttribute(e,n),od.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(id,i.x),a.addScaledVector(ad,i.y),a.addScaledVector(od,i.z),a}static isFrontFacing(e,t,n,r){return fu.subVectors(n,t),pu.subVectors(e,t),fu.cross(pu).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fu.subVectors(this.c,this.b),pu.subVectors(this.a,this.b),fu.cross(pu).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gu.subVectors(r,n),_u.subVectors(i,n),td.subVectors(e,n);let s=gu.dot(td),c=_u.dot(td);if(s<=0&&c<=0)return t.copy(n);nd.subVectors(e,r);let l=gu.dot(nd),u=_u.dot(nd);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gu,a);rd.subVectors(e,i);let f=gu.dot(rd),p=_u.dot(rd);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_u,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ed.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ed,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gu,a).addScaledVector(_u,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ud.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ud.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ud.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ud):ud.fromBufferAttribute(r,t),ud.applyMatrix4(e.matrixWorld),this.expandByPoint(ud);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),dd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),dd.copy(e.boundingBox)),dd.applyMatrix4(e.matrixWorld),this.union(dd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ud),ud.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ef),tf.subVectors(this.max,ef),fd.subVectors(e.a,ef),pd.subVectors(e.b,ef),md.subVectors(e.c,ef),!of(af,fd,pd,md,tf)))return!1;hd.subVectors(pd,fd),gd.subVectors(md,pd),_d.subVectors(fd,md);let t=[0,-hd.z,hd.y,0,-gd.z,gd.y,0,-_d.z,_d.y,hd.z,0,-hd.x,gd.z,0,-gd.x,_d.z,0,-_d.x,-hd.y,hd.x,0,-gd.y,gd.x,0,-_d.y,_d.x,0];return of(t,fd,pd,md,tf)?(nf.crossVectors(hd,gd),t=[nf.x,nf.y,nf.z],of(t,fd,pd,md,tf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ud).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ud).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ld[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ld[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ld[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ld[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ld[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ld[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ld[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ld[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ld)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ld=[new K,new K,new K,new K,new K,new K,new K,new K],ud=new K,dd=new cd,fd=new K,pd=new K,md=new K,hd=new K,gd=new K,_d=new K,ef=new K,tf=new K,nf=new K,rf=new K,af=[1,0,0,0,1,0,0,0,1];function of(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rf.fromArray(e,a);let o=i.x*Math.abs(rf.x)+i.y*Math.abs(rf.y)+i.z*Math.abs(rf.z),s=t.dot(rf),c=n.dot(rf),l=r.dot(rf);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var sf=new K,cf=new G,lf=0,uf=class extends ho{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=oo,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e===void 0?void 0:is(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cf.fromBufferAttribute(this,t),cf.applyMatrix3(e),this.setXY(t,cf.x,cf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sf.fromBufferAttribute(this,t),sf.applyMatrix3(e),this.setXYZ(t,sf.x,sf.y,sf.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sf.fromBufferAttribute(this,t),sf.applyMatrix4(e),this.setXYZ(t,sf.x,sf.y,sf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sf.fromBufferAttribute(this,t),sf.applyNormalMatrix(e),this.setXYZ(t,sf.x,sf.y,sf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sf.fromBufferAttribute(this,t),sf.transformDirection(e),this.setXYZ(t,sf.x,sf.y,sf.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=is(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=is(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},df=class extends uf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ff=class extends uf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pf=class extends uf{constructor(e,t,n){super(new Float32Array(e),t,n)}},mf=new cd,hf=new K,gf=new K,_f=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mf.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hf.subVectors(e,this.center);let t=hf.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hf,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hf.copy(e.center).add(gf)),this.expandByPoint(hf.copy(e.center).sub(gf)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ep=0,tp=new cc,np=new tu,rp=new K,ip=new cd,ap=new cd,op=new K,sp=new K,cp=new K,lp=class e extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ts(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ff:df)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tp.makeRotationFromQuaternion(e),this.applyMatrix4(tp),this}rotateX(e){return tp.makeRotationX(e),this.applyMatrix4(tp),this}rotateY(e){return tp.makeRotationY(e),this.applyMatrix4(tp),this}rotateZ(e){return tp.makeRotationZ(e),this.applyMatrix4(tp),this}translate(e,t,n){return tp.makeTranslation(e,t,n),this.applyMatrix4(tp),this}scale(e,t,n){return tp.makeScale(e,t,n),this.applyMatrix4(tp),this}lookAt(e){return np.lookAt(e),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rp).negate(),this.translate(rp.x,rp.y,rp.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new pf(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ip.setFromBufferAttribute(n),this.morphTargetsRelative?(sp.addVectors(this.boundingBox.min,ip.min),cp.addVectors(this.boundingBox.max,ip.max),this.boundingBox.expandByPoint(sp),this.boundingBox.expandByPoint(cp)):(this.boundingBox.expandByPoint(ip.min),this.boundingBox.expandByPoint(ip.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _f);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(ip.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ap.setFromBufferAttribute(n),this.morphTargetsRelative?(sp.addVectors(ip.min,ap.min),cp.addVectors(ip.max,ap.max),ip.expandByPoint(sp),ip.expandByPoint(cp)):(ip.expandByPoint(ap.min),ip.expandByPoint(ap.max))}ip.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)op.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(op));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)op.fromBufferAttribute(a,t),o&&(rp.fromBufferAttribute(e,t),op.add(rp)),r=Math.max(r,n.distanceToSquared(op))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new uf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new uf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)op.fromBufferAttribute(e,t),op.normalize(),e.setXYZ(t,op.x,op.y,op.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uf(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},up=new K,dp=new K,fp=new q,pp=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=up.subVectors(n,t).cross(dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(up),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fp.getNormalMatrix(e),r=this.coplanarPoint(up).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mp=0,hp=class extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ts(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pp().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gp=new K,_p=new K,em=new K,tm=new K,nm=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gp)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gp.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gp.copy(this.origin).addScaledVector(this.direction,t),gp.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_p.copy(e).add(t).multiplyScalar(.5),em.copy(t).sub(e).normalize(),tm.copy(this.origin).sub(_p);let i=e.distanceTo(t)*.5,a=-this.direction.dot(em),o=tm.dot(this.direction),s=-tm.dot(em),c=tm.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_p).addScaledVector(em,d),f}intersectSphere(e,t){if(e.radius<0)return null;gp.subVectors(e.center,this.origin);let n=gp.dot(this.direction),r=gp.dot(gp)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gp)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,P=1/w,ne=T-ee*D,re=E-te*D,ie=O-ee*A,ae=k-te*A,oe=j-ee*N,F=M-te*N,I=oe*ae-F*ie,L=ne*F-re*oe,se=ie*re-ae*ne;if(r){if(I<0||L<0||se<0)return null}else if((I<0||L<0||se<0)&&(I>0||L>0||se>0))return null;let ce=I+L+se;if(ce===0)return null;let le=P*(I*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rm=class extends hp{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new el,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},im=new cc,am=new nm,om=new _f,sm=new K,cm=new K,lm=new K,um=new K,dm=new K,fm=new K,pm=new K,mm=new G,hm=new G,gm=new G,_m=new rc,eh=new rc,th=new K,nh=new K,rh=class extends tu{constructor(e=new lp,t=new rm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){eh.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_m.fromBufferAttribute(a[e],t),o?eh.addScaledVector(_m,r):eh.addScaledVector(_m.sub(n),r))}n.add(eh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),om.copy(n.boundingSphere),om.applyMatrix4(i),am.copy(e.ray).recast(e.near),om.containsPoint(am.origin)===!1&&(am.intersectSphere(om,sm)===null||am.origin.distanceToSquared(sm)>(e.far-e.near)**2)||(im.copy(i).invert(),am.copy(e.ray).applyMatrix4(im),(n.boundingBox===null||am.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,am)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ih(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ih(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ih(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ih(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ih(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cm),e.getVertexAttribute(`position`,c,lm),e.getVertexAttribute(`position`,l,um);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nh.copy(s),nh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nh);return c<n.near||c>n.far?null:{distance:c,point:nh.clone(),object:e}}(e,t,n,r,cm,lm,um,th);if(u){let t=new K;sd.getBarycoord(th,cm,lm,um,t),i&&(e.getVertexAttribute(`uv`,s,mm),e.getVertexAttribute(`uv`,c,hm),e.getVertexAttribute(`uv`,l,gm),u.uv=new G().addScaledVector(mm,t.x).addScaledVector(hm,t.y).addScaledVector(gm,t.z)),a&&(e.getVertexAttribute(`uv1`,s,mm),e.getVertexAttribute(`uv1`,c,hm),e.getVertexAttribute(`uv1`,l,gm),u.uv1=new G().addScaledVector(mm,t.x).addScaledVector(hm,t.y).addScaledVector(gm,t.z)),o&&(e.getVertexAttribute(`normal`,s,dm),e.getVertexAttribute(`normal`,c,fm),e.getVertexAttribute(`normal`,l,pm),u.normal=new K().addScaledVector(dm,t.x).addScaledVector(fm,t.y).addScaledVector(pm,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};sd.getNormal(cm,lm,um,n.normal),u.face=n,u.barycoord=t}return u}var ah=class extends nc{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_t,l=_t,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oh=class extends uf{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sh=new cc,ch=new cc,lh=[],uh=new cd,dh=new cc,fh=new rh,ph=new _f,mh=class extends rh{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cd),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sh),uh.copy(e.boundingBox).applyMatrix4(sh),this.boundingBox.union(uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _f),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sh),ph.copy(e.boundingSphere).applyMatrix4(sh),this.boundingSphere.union(ph)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fh.geometry=this.geometry,fh.material=this.material,fh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ph.copy(this.boundingSphere),ph.applyMatrix4(n),e.ray.intersectsSphere(ph)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sh),ch.multiplyMatrices(n,sh),fh.matrixWorld=ch,fh.raycast(e,lh);for(let e=0,n=lh.length;e<n;e++){let n=lh[e];n.instanceId=i,n.object=this,t.push(n)}lh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ah(new Float32Array(r*this.count),r,this.count,or,fn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hh=new _f,gh=new G(.5,.5),_h=new K,eg=class{constructor(e=new pp,t=new pp,n=new pp,r=new pp,i=new pp,a=new pp){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=so,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hh.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hh.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hh)}intersectsSprite(e){return hh.center.set(0,0,0),hh.radius=.7071067811865476+gh.distanceTo(e.center),hh.applyMatrix4(e.matrixWorld),this.intersectsSphere(hh)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_h.x=r.normal.x>0?e.max.x:e.min.x,_h.y=r.normal.y>0?e.max.y:e.min.y,_h.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_h)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tg=new cc,ng=class e{constructor(){this.coordinateSystem=so,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new eg),n[e].setFromProjectionMatrix(tg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new eg),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rg=class extends nc{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ig=class extends nc{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ag=class extends nc{constructor(e,t,n=dn,r,i,a,o=_t,s=_t,c,l=ir,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},og=class extends ag{constructor(e,t=dn,n=301,r,i,a=_t,o=_t,s,c=ir){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sg=class extends nc{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cg=class e extends lp{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new pf(c,3)),this.setAttribute(`normal`,new pf(l,3)),this.setAttribute(`uv`,new pf(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lg=class e extends lp{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new pf(u,3)),this.setAttribute(`normal`,new pf(d,3)),this.setAttribute(`uv`,new pf(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ug=class e extends lg{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dg=class e extends lp{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new pf(i,3)),this.setAttribute(`normal`,new pf(i.slice(),3)),this.setAttribute(`uv`,new pf(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fg=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new cc;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function pg(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mg=new K,hg=new K,gg=new pg,_g=new pg,e_=new pg,t_=class extends fg{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hg.subVectors(n[0],n[1]).add(n[0]),s=hg);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(mg.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=mg),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gg.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_g.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),e_.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gg.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_g.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),e_.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gg.calc(o),_g.calc(o),e_.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},n_=class e extends dg{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},r_=class e extends lp{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new pf(p,3)),this.setAttribute(`normal`,new pf(m,3)),this.setAttribute(`uv`,new pf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},i_=class e extends lp{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new pf(p,3)),this.setAttribute(`normal`,new pf(m,3)),this.setAttribute(`uv`,new pf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function a_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(s_(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(s_(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function o_(e){let t={};for(let n=0;n<e.length;n++){let r=a_(e[n]);for(let e in r)t[e]=r[e]}return t}function s_(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function c_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var l_={clone:a_,merge:o_},u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,f_=class extends hp{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=a_(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cc().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},p_=class extends f_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},m_=class extends hp{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new el,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},h_=class extends hp{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=eo,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},g_=class extends hp{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function __(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e1(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var t1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},n1=class extends t1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ha,endingEnd:ha}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ga:i=e,o=2*t-n;break;case _a:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ga:a=e,s=2*n-t;break;case _a:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},r1=class extends t1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},i1=class extends t1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},a1=class extends t1{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=c1(n,t,g,y,r);i[p]=o1(x,o,_,b,m)}return i}};function o1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function s1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function c1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=o1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=s1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var l1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=__(t,this.TimeBufferType),this.values=__(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:__(e.times,Array),values:__(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e1(e.settings)&&(n.settings={inTangents:__(e.settings.inTangents,Array),outTangents:__(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new a1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break;case ma:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;e1(this.settings)&&(u1(this.settings.inTangents,e),u1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e1(this.settings)&&(d1(this.settings.inTangents,e),d1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pa,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e1(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function u1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function d1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}l1.prototype.ValueTypeName=``,l1.prototype.TimeBufferType=Float32Array,l1.prototype.ValueBufferType=Float32Array,l1.prototype.DefaultInterpolation=fa;var f1=class extends l1{constructor(e,t,n){super(e,t,n)}};f1.prototype.ValueTypeName=`bool`,f1.prototype.ValueBufferType=Array,f1.prototype.DefaultInterpolation=da,f1.prototype.InterpolantFactoryMethodLinear=void 0,f1.prototype.InterpolantFactoryMethodSmooth=void 0;var p1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}};p1.prototype.ValueTypeName=`color`;var m1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}};m1.prototype.ValueTypeName=`number`;var h1=class extends t1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)as.slerpFlat(i,0,a,c-o,a,c,s);return i}},g1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new h1(this.times,this.values,this.getValueSize(),e)}};g1.prototype.ValueTypeName=`quaternion`,g1.prototype.InterpolantFactoryMethodSmooth=void 0;var _1=class extends l1{constructor(e,t,n){super(e,t,n)}};_1.prototype.ValueTypeName=`string`,_1.prototype.ValueBufferType=Array,_1.prototype.DefaultInterpolation=da,_1.prototype.InterpolantFactoryMethodLinear=void 0,_1.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}};e0.prototype.ValueTypeName=`vector`;var t0={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(n0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!n0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function n0(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var r0=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},i0=class{constructor(e){this.manager=e===void 0?r0:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};i0.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var a0=new WeakMap,o0=class extends i0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=t0.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=a0.get(a);e===void 0&&(e=[],a0.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=co(`img`);function s(){l(),t&&t(this);let n=a0.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}a0.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),t0.remove(`image:${e}`);let n=a0.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}a0.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),t0.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},s0=class extends i0{constructor(e){super(e)}load(e,t,n,r){let i=new nc,a=new o0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},c0=class extends tu{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},l0=class extends c0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(tu.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},u0=new cc,d0=new K,f0=new K,p0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new cc,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eg,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new rc(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;d0.setFromMatrixPosition(e.matrixWorld),t.position.copy(d0),f0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(f0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){u0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(u0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(u0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},m0=new K,h0=new as,g0=new K,_0=class extends tu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cc,this.projectionMatrix=new cc,this.projectionMatrixInverse=new cc,this.coordinateSystem=so,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(m0,h0,g0),g0.x===1&&g0.y===1&&g0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(m0,h0,g0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(m0,h0,g0),g0.x===1&&g0.y===1&&g0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(m0,h0,g0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ev=new K,tv=new G,nv=new G,rv=class extends _0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ev.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ev.x,ev.y).multiplyScalar(-e/ev.z),ev.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ev.x,ev.y).multiplyScalar(-e/ev.z)}getViewSize(e,t){return this.getViewBounds(e,tv,nv),t.subVectors(nv,tv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},iv=class extends _0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},av=class extends p0{constructor(){super(new iv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ov=class extends c0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(tu.DEFAULT_UP),this.updateMatrix(),this.target=new tu,this.shadow=new av}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sv=-90,cv=1,lv=class extends tu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rv(sv,cv,e,t);r.layers=this.layers,this.add(r);let i=new rv(sv,cv,e,t);i.layers=this.layers,this.add(i);let a=new rv(sv,cv,e,t);a.layers=this.layers,this.add(a);let o=new rv(sv,cv,e,t);o.layers=this.layers,this.add(o);let s=new rv(sv,cv,e,t);s.layers=this.layers,this.add(s);let c=new rv(sv,cv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uv=class extends rv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dv=RegExp(`[\\[\\]\\.:\\/]`,`g`),fv=`[^\\[\\]\\.:\\/]`,pv=`((?:WC+[\\/:])*)`.replace(`WC`,fv),mv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fv),hv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fv),gv=RegExp(`^`+pv+`([^\\[\\]:\\/]+)?`+mv+hv+`$`),_v=[`material`,`materials`,`bones`,`map`],ey=[`__proto__`,`constructor`,`prototype`],ty=class{constructor(e,t,n){let r=n||ny.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ny=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dv,``)}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_v.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ey.includes(r)||ey.includes(n.objectIndex)||ey.includes(i)||ey.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ry(e,t,n,r){let i=function(e){switch(e){case on:case sn:return{byteLength:1,components:1};case ln:case cn:case pn:return{byteLength:2,components:1};case mn:case hn:return{byteLength:2,components:4};case dn:case un:case fn:return{byteLength:4,components:1};case _n:case er:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case tr:return e*t;case or:case sr:return e*t/i.components*i.byteLength;case cr:case lr:return e*t*2/i.components*i.byteLength;case nr:return e*t*3/i.components*i.byteLength;case rr:case ur:return e*t*4/i.components*i.byteLength;case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gr:case ei:return Math.max(e,16)*Math.max(t,8)/4;case hr:case _r:return Math.max(e,8)*Math.max(t,8)/2;case ti:case ni:case ii:case ai:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ri:case oi:case si:case ci:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case li:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ui:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case di:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pi:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _i:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ea:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ta:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case na:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ra:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ia:case aa:case oa:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sa:case ca:return Math.ceil(e/4)*Math.ceil(t/4)*8;case la:case ua:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ny.Composite=ty,ny.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ny.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ny.prototype.GetterByBindingType=[ny.prototype._getValue_direct,ny.prototype._getValue_array,ny.prototype._getValue_arrayElement,ny.prototype._getValue_toArray],ny.prototype.SetterByBindingTypeAndVersioning=[[ny.prototype._setValue_direct,ny.prototype._setValue_direct_setNeedsUpdate,ny.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ny.prototype._setValue_array,ny.prototype._setValue_array_setNeedsUpdate,ny.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ny.prototype._setValue_arrayElement,ny.prototype._setValue_arrayElement_setNeedsUpdate,ny.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ny.prototype._setValue_fromArray,ny.prototype._setValue_fromArray_setNeedsUpdate,ny.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function iy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ay(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},oy=class extends ac{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rg(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cg(5,5,5),i=new f_({name:`CubemapFromEquirect`,uniforms:a_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rh(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=nn),new lv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lv(1,10,null),this._boxMesh=new rh(new cg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cy(e,t,n){return new oy(e,{minFilter:an,generateMipmaps:t,type:pn,colorSpace:no,depthBuffer:n})}function ly(e,t,n){return new f_({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function uy(e){return ly(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dy(e){return ly(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fy=256,py=256,my=512,hy=class{constructor(e){this._cubeMapGenerator=new sy(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(rs(6/i),16),fy),o=Math.min(2*a,py),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cy(a,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ly(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rs(n),py),my);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cy(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},gy={basic:{uniforms:o_([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:o_([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:o_([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:o_([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:o_([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:o_([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:o_([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:o_([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:o_([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:o_([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:o_([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:o_([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:o_([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};gy.physical={uniforms:o_([gy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var _y={r:0,b:0,g:0},e2=new cc,t2=new q;t2.set(-1,0,0,0,1,0,0,0,1);function n2(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hy(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(_y,c_(e)),n.buffers.color.setClear(_y.r,_y.g,_y.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rh(new cg(1,1,1),new f_({name:`BackgroundCubeMaterial`,uniforms:a_(gy.backgroundCube.uniforms),vertexShader:gy.backgroundCube.vertexShader,fragmentShader:gy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(t2),l.material.toneMapped=J.getTransfer(i.colorSpace)!==io,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rh(new r_(2,2),new f_({name:`BackgroundMaterial`,uniforms:a_(gy.background.uniforms),vertexShader:gy.background.vertexShader,fragmentShader:gy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==io,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function r2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function i2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function a2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function o2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pp,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var s2=256,c2=3,l2=20,u2=256,d2=16,f2=3,p2=new K,m2=new Y,h2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sy(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=p2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(m2));let h=new lv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(s2,rs(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?s2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cy(e,!1,!1),n=Math.log2(e)-c2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cy(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ly(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ly(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/d2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-f2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(u2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ly(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function g2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new h2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new h2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new oy(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&po(`WebGLRenderer: `+e+` extension not supported.`),t}}}function e4(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ff:df)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function t4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function n4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function r4(e,t,n){let r=new WeakMap,i=new rc;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new oc(h,p,m,u);g.type=fn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function i4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var a4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function o4(e,t,n,r,i,a){let o=new ac(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lp;u.setAttribute(`position`,new pf([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new pf([0,2,0,0,2,0],2));let d=new p_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new rh(u,d),p=new iv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ac(t,n,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new ac(t,n,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ag(t,n),a===!0&&(l.format=ar,l.type=gn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=a4[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var s4=new nc,c4=new ag(1,1),l4=new og(1),u4=new oc,d4=new sc,f4=new rg,p4=[],m4=[],h4=new Float32Array(16),g4=new Float32Array(9),_4=new Float32Array(4);function e3(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=p4[i];if(a===void 0&&(a=new Float32Array(i),p4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t3(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n3(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r3(e,t){let n=m4[t];n===void 0&&(n=new Int32Array(t),m4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t3(n,t))return;e.uniform2fv(this.addr,t),n3(n,t)}}function o3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t3(n,t))return;e.uniform3fv(this.addr,t),n3(n,t)}}function s3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t3(n,t))return;e.uniform4fv(this.addr,t),n3(n,t)}}function c3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t3(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n3(n,t)}else{if(t3(n,r))return;_4.set(r),e.uniformMatrix2fv(this.addr,!1,_4),n3(n,r)}}function l3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t3(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n3(n,t)}else{if(t3(n,r))return;g4.set(r),e.uniformMatrix3fv(this.addr,!1,g4),n3(n,r)}}function u3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t3(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n3(n,t)}else{if(t3(n,r))return;h4.set(r),e.uniformMatrix4fv(this.addr,!1,h4),n3(n,r)}}function d3(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t3(n,t))return;e.uniform2iv(this.addr,t),n3(n,t)}}function p3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t3(n,t))return;e.uniform3iv(this.addr,t),n3(n,t)}}function m3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t3(n,t))return;e.uniform4iv(this.addr,t),n3(n,t)}}function h3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t3(n,t))return;e.uniform2uiv(this.addr,t),n3(n,t)}}function _3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t3(n,t))return;e.uniform3uiv(this.addr,t),n3(n,t)}}function e6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t3(n,t))return;e.uniform4uiv(this.addr,t),n3(n,t)}}function t6(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t6(c4):s4,n.setTexture2D(t||a,i)}function r6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||d4,i)}function i6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t6(l4):f4,n.setTextureCube(t||a,i)}function a6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||u4,i)}function o6(e,t){e.uniform1fv(this.addr,t)}function s6(e,t){let n=e3(t,this.size,2);e.uniform2fv(this.addr,n)}function c6(e,t){let n=e3(t,this.size,3);e.uniform3fv(this.addr,n)}function l6(e,t){let n=e3(t,this.size,4);e.uniform4fv(this.addr,n)}function u6(e,t){let n=e3(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d6(e,t){let n=e3(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f6(e,t){let n=e3(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p6(e,t){e.uniform1iv(this.addr,t)}function m6(e,t){e.uniform2iv(this.addr,t)}function h6(e,t){e.uniform3iv(this.addr,t)}function g6(e,t){e.uniform4iv(this.addr,t)}function _6(e,t){e.uniform1uiv(this.addr,t)}function eb(e,t){e.uniform2uiv(this.addr,t)}function tb(e,t){e.uniform3uiv(this.addr,t)}function nb(e,t){e.uniform4uiv(this.addr,t)}function rb(e,t,n){let r=this.cache,i=t.length,a=r3(n,i),o;t3(r,a)||(e.uniform1iv(this.addr,a),n3(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t6(c4):s4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ib(e,t,n){let r=this.cache,i=t.length,a=r3(n,i);t3(r,a)||(e.uniform1iv(this.addr,a),n3(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||d4,a[e])}function ab(e,t,n){let r=this.cache,i=t.length,a=r3(n,i),o;t3(r,a)||(e.uniform1iv(this.addr,a),n3(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t6(l4):f4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ob(e,t,n){let r=this.cache,i=t.length,a=r3(n,i);t3(r,a)||(e.uniform1iv(this.addr,a),n3(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||u4,a[e])}var sb=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return i3;case 35664:return a3;case 35665:return o3;case 35666:return s3;case 35674:return c3;case 35675:return l3;case 35676:return u3;case 5124:case 35670:return d3;case 35667:case 35671:return f3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return h3;case 36294:return g3;case 36295:return _3;case 36296:return e6;case 35678:case 36198:case 36298:case 36306:case 35682:return n6;case 35679:case 36299:case 36307:return r6;case 35680:case 36300:case 36308:case 36293:return i6;case 36289:case 36303:case 36311:case 36292:return a6}}(t.type)}},cb=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return o6;case 35664:return s6;case 35665:return c6;case 35666:return l6;case 35674:return u6;case 35675:return d6;case 35676:return f6;case 5124:case 35670:return p6;case 35667:case 35671:return m6;case 35668:case 35672:return h6;case 35669:case 35673:return g6;case 5125:return _6;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return ob}}(t.type)}},lb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ub=/(\w+)(\])?(\[|\.)?/g;function db(e,t){e.seq.push(t),e.map[t.id]=t}function fb(e,t,n){let r=e.name,i=r.length;for(ub.lastIndex=0;;){let a=ub.exec(r),o=ub.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){db(n,l===void 0?new sb(s,e,t):new cb(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lb(s),db(n,e)),n=e}}}var pb=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fb(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mb(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hb=37297,gb=0,_b=new q;function e8(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var t8={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},n8=new K;function r8(e){return e!==``}function i8(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a8(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o8=/^[ \t]*#include +<([\w\d./]+)>/gm;function s8(e){return e.replace(o8,c8)}function c8(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return s8(n)}var l8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u8(e){return e.replace(l8,d8)}function d8(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function f8(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var p8={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},m8={302:`ENVMAP_MODE_REFRACTION`},h8={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function g8(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return p8[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:m8[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:h8[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(r8).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r8).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r8).join(`
`)).length>0&&(g+=`
`)):(h=[f8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(r8).join(`
`),g=[f8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=t8[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){J._getMatrix(_b,J.workingColorSpace,e);let t=`mat3( ${_b.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case ro:return[t,`LinearTransferOETF`];case io:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(n8),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${n8.x.toFixed(4)}, ${n8.y.toFixed(4)}, ${n8.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(r8).join(`
`)),o=s8(o),o=i8(o,n),o=a8(o,n),s=s8(s),s=i8(s,n),s=a8(s,n),o=u8(o),s=u8(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mb(i,i.VERTEX_SHADER,v),x=mb(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=e8(i,b,`vertex`),n=e8(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pb(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hb)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _8=0,ex=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tx(e),t.set(e,n)),n}},tx=class{constructor(e){this.id=_8++,this.code=e,this.usedTimes=0}};function nx(e,t,n,r,i,a){let o=new tl,s=new ex,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=gy[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,rt=me&&!!i.iridescenceMap,it=me&&!!i.iridescenceThicknessMap,at=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,ot=!!i.specularMap,B=!!i.specularColorMap,V=!!i.specularIntensityMap,st=ge&&!!i.transmissionMap,ct=ge&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ht.length-1:null,envMapSize:re?ht[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:L,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:he,sheenColorMap:at,sheenRoughnessMap:z,specularMap:ot,specularColorMap:B,specularIntensityMap:V,transmission:ge,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=gy[t];n=l_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new g8(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rx(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ix(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ax(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ox(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ix),r.length>1&&r.sort(t||ax),i.length>1&&i.sort(t||ax)}}}function sx(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ox,e.set(t,[i])):n>=r.length?(i=new ox,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var lx=0;function ux(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dx(e){let t=new cx,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new cc,o=new cc;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ux);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lx++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fx(e){let t=new dx(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function px(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fx(e),t.set(n,[a])):r>=i.length?(a=new fx(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gx=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],_x=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],e5=new cc,t5=new K,n5=new K;function r5(e,t,n){let r=new eg,i=new G,a=new G,o=new rc,s=new h_,c=new g_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new f_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:mx,fragmentShader:hx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lp;m.setAttribute(`position`,new uf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new rh(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ac(i.x,i.y,{format:cr,type:pn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ag(i.x,i.y,fn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ir,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t}else l.isPointLight?(d.map=new oy(i.x),d.map.depthTexture=new og(i.x,dn)):(d.map=new ac(i.x,i.y),d.map.depthTexture=new ag(i.x,i.y,dn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ir,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=nn,d.map.depthTexture.magFilter=nn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t5.setFromMatrixPosition(l.matrixWorld),e.position.copy(t5),n5.copy(e.position),n5.add(gx[t]),e.up.copy(_x[t]),e.lookAt(n5),e.updateMatrixWorld(),n.makeTranslation(-t5.x,-t5.y,-t5.z),e5.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(e5,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ac(i.x,i.y,{format:cr,type:pn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i5(e,t){let n=new function(){let t=!1,n=new rc,r=null,i=new rc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new rc().fromArray(te),re=new rc().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),oe(e.CULL_FACE),se(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a5(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):co(`canvas`)}function v(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ro:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=de(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ar,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[mt]:e.REPEAT,[ht]:e.CLAMP_TO_EDGE,[gt]:e.MIRRORED_REPEAT},P={[_t]:e.NEAREST,[en]:e.NEAREST_MIPMAP_NEAREST,[tn]:e.NEAREST_MIPMAP_LINEAR,[nn]:e.LINEAR,[rn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&po(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_t,s=s!==1003&&s!==1006&&a.mipmaps.length>0?en:_t),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=de(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ar,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ry(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ry(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=fe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=fe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)L(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?L(i.__webglFramebuffer[0],t,0):L(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=F,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function o5(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new f_({vertexShader:s5,fragmentShader:c5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rh(new r_(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u5=class extends ho{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l5,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new rv;T.viewport=new rc;let E=new rv;E.viewport=new rc;let D=[T,E],O=new uv,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new iu,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new iu,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new iu,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ar:ir,a=_.stencil?gn:dn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ac(d.textureWidth,d.textureHeight,{format:rr,type:on,depthTexture:new ag(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ac(f.framebufferWidth,f.framebufferHeight,{format:rr,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=es*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,P=new iy;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new rv,o.layers.enable(n),o.viewport=new rc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sg,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},d5=new cc,f5=new q;f5.set(-1,0,0,0,1,0,0,0,1);function p5(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f5),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,c_(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m5(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g5=null,_5=class{constructor(e={}){let{canvas:t=function(){let e=co(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ur,lr,sr]),g=new Set([on,dn,ln,gn,mn,hn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=to;let j=0,M=0,N=null,ee=-1,te=null,P=new rc,ne=new rc,re=null,ie=new Y(0),ae=0,oe=t.width,F=t.height,I=1,L=null,se=null,ce=new rc(0,0,oe,F),le=new rc(0,0,oe,F),ue=!1,de=new eg,fe=new ng,pe=!1,me=!1,he=new cc,ge=new K,_e=new rc,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return N===null?I:1}let R=n;function rt(e,n){return t.getContext(e,n)}let it,at,z,ot,B,V,st,ct,lt,ut,dt,ft,pt,mt,gt,_t,en,tn,rn,sn,cn,un,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,tr,!1),t.addEventListener(`webglcontextrestored`,nr,!1),t.addEventListener(`webglcontextcreationerror`,rr,!1),R===null){let t=`webgl2`;if((R=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_n()}catch(e){throw t.removeEventListener(`webglcontextlost`,tr,!1),t.removeEventListener(`webglcontextrestored`,nr,!1),t.removeEventListener(`webglcontextcreationerror`,rr,!1),U(`WebGLRenderer: `+e.message),e}function _n(){it=new _2(R),it.init(),cn=new o5(R,it),at=new a2(R,it,e,cn),z=new i5(R,it),at.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),ot=new n4(R),B=new rx,V=new a5(R,it,z,B,at,cn,ot),st=new g2(T),ct=new ay(R),un=new r2(R,ct),lt=new e4(R,ct,ot,un),ut=new i4(R,lt,ct,un,ot),tn=new r4(R,at,V),gt=new o2(B),dt=new nx(T,st,it,at,un,gt),ft=new p5(T,B),pt=new sx,mt=new px(it),en=new n2(T,st,z,ut,p,s),_t=new r5(T,ut,at),fn=new m5(R,ot,at,z),rn=new i2(R,it,ot),sn=new t4(R,it,ot),ot.programs=dt.programs,T.capabilities=at,T.extensions=it,T.properties=B,T.renderLists=pt,T.shadowMap=_t,T.state=z,T.info=ot}m!==1009&&(w=new o4(m,t.width,t.height,o,r,i));let er=new u5(T,R);function tr(e){e.preventDefault(),uo(`WebGLRenderer: Context Lost.`),E=!0}function nr(){uo(`WebGLRenderer: Context Restored.`),E=!1;let e=ot.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;_n(),ot.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function rr(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ir(e){let t=e.target;t.removeEventListener(`dispose`,ir),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function ar(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ni(e,t,r),e.side=0,e.needsUpdate=!0,ni(e,t,r),e.side=2):ni(e,t,r)}this.xr=er,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){er.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*I,F*I).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(P.copy(ce).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(ne.copy(le).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){L=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tr,!1),t.removeEventListener(`webglcontextrestored`,nr,!1),t.removeEventListener(`webglcontextcreationerror`,rr,!1),w!==null&&w.dispose(),en.dispose(),pt.dispose(),mt.dispose(),V.dispose(),B.dispose(),st.dispose(),ut.dispose(),lt.dispose(),un.dispose(),fn.dispose(),dt.dispose(),er.dispose(),er.removeEventListener(`sessionstart`,dr),er.removeEventListener(`sessionend`,fr),pr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=et),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=st.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==te)){let t=e===te&&r.id===ee;gt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ti(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ni(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):ni(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&tn.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(g5===null&&(g5=new ah(h5,16,16,cr,pn),g5.name=`DFG_LUT`,g5.minFilter=nn,g5.magFilter=nn,g5.wrapS=ht,g5.wrapT=ht,g5.generateMipmaps=!1,g5.needsUpdate=!0),g5)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ft.refreshFogUniforms(j,a),ft.refreshMaterialUniforms(j,r,I,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}pb.upload(R,ri(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pb.upload(R,ri(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,w),fn.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=lt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=ct.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*nt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ct.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=mt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=gt.init(this.clippingPlanes,me))===!0&&gt.setGlobalState(this.clippingPlanes,t),D!==null&&_t.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ar(o,n,t,e),r.add(o)}else ar(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let or=null;function dr(){pr.stop()}function fr(){pr.start()}let pr=new iy;function mr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=ut.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ut.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mr(i[e],t,n,r)}function hr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&gt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(P.copy(r)),i.length>0&&_r(i,t,n),a.length>0&&_r(a,t,n),o.length>0&&_r(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function gr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ac(1,1,{generateMipmaps:!0,type:e?pn:on,minFilter:an,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),tt&&en.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&gt.setGlobalState(T.clippingPlanes,r),_r(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ei(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _r(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ei(o,t,n,s,l,c)}}function ei(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ti(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ni(e,t,n){t.isScene!==!0&&(t=et);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ir),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ii(e,s),d}else s.uniforms=dt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),ii(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ti(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ri(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pb.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ii(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ai(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}pr.setAnimationLoop(function(e){or&&or(e)}),typeof self<`u`&&pr.setContext(self),this.setAnimationLoop=function(e){or=e,er.setAnimationLoop(e),e===null?pr.stop():pr.start()},er.addEventListener(`sessionstart`,dr),er.addEventListener(`sessionend`,fr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=er.enabled===!0&&er.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),er.enabled===!0&&er.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(er.cameraAutoUpdate===!0&&er.updateCamera(t),t=er.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=mt.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,so,t.reversedDepth),me=this.localClippingEnabled,pe=gt.init(this.clippingPlanes,me),b=pt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,er.enabled===!0&&er.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mr(e,t,-1/0,T.sortObjects)}mr(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(L,se),(tt=er.enabled===!1||er.isPresenting===!1||er.hasDepthSensing()===!1)&&en.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&gt.beginShadows();let i=x.state.shadowsArray;if(_t.render(i,e,t),pe===!0&&gt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gr(n,r,e,i[t]);tt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hr(b,e,n,n.viewport)}}else r.length>0&&gr(n,r,e,t),tt&&en.render(e),hr(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),un.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),pe===!0&&gt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,z.viewport(P),z.scissor(ne),z.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(ce).multiplyScalar(I).round(),ne.copy(le).multiplyScalar(I).round(),re=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(P),z.scissor(ne),z.setScissorTest(re),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ai(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=ai(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return so}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},e7=0xe7c893,t7=0xffebbf,Q=0xffe5b6,n7=0xb47746,r7=0xe6a433,i7=5191721,a7=[0xd7b47d,0xe6c590,0xeacb99,0xcfa675,0xd7ad79,0xefcf98,0xd0ac83],o7=[0xecce9e,0xd7b78a,0xb77247,0xe7c696,0xd2a267],s7=[6910008,7829308,6317618,8159812,9407044,5463350],c7=[[[-930,-2010],[-627,-905],[-553,-375],[-462,-181],[-418,129],[-391,339],[-393,508],[-272,754],[-153,848],[-67,850]],[[-1810,540],[-1050,354],[-730,162],[-466,144],[-310,130],[-115,122]],[[-660,810],[-573,605],[-416,473],[-240,369],[-115,265],[8,244],[93,297],[103,446],[42,566],[-55,765],[-67,850]],[[-220,-1580],[-215,-745],[-221,-488],[-200,-272],[-180,-110],[-152,22],[-160,188],[-104,306],[-119,563],[-71,831],[3,1050],[191,1391]],[[-553,-375],[-214,-446],[40,-447],[163,-380],[262,-239],[312,-99],[489,-85],[662,-215],[1056,-361],[1757,-438]],[[-815,-5],[-582,-19],[-472,-116],[-216,-138]],[[-746,587],[-500,394],[-375,339],[-176,224]],[[-965,-1869],[-980,-515],[-1149,-46],[-1300,562],[-998,977],[-630,1055],[-67,1114],[229,1512]],[[-442,-1842],[199,-876],[339,-505],[313,-90],[277,205],[153,521],[142,772],[21,1085],[320,1453],[1741,2050]],[[1039,-1762],[903,-1300],[1031,-827],[1056,-361],[824,11],[530,455],[418,865],[737,1560]]],l7=[[-158,-201],[-353,-220],[-536,-347],[-640,-261],[-739,-91],[-752,147],[-785,366],[-740,629],[-641,809],[-365,848],[-171,890],[-38,891],[47,761],[69,597],[118,480],[124,337],[193,224]];function u7(e,t,n){let r=1/0;for(let i=1;i<n.length;i++){let[a,o]=n[i-1],s=n[i][0]-a,c=n[i][1]-o,l=de(((e-a)*s+(t-o)*c)/(s*s+c*c),0,1);r=Math.min(r,(e-a-s*l)**2+(t-o-c*l)**2)}return Math.sqrt(r)}function d7(e,t){let n=!1;for(let r=0,i=l7.length-1;r<l7.length;i=r++){let[a,o]=l7[r],[s,c]=l7[i];o>t!=c>t&&e<(s-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function f7(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#baac9b`,t.fillRect(0,0,512,512);for(let e=0;e<12;e++)for(let n=-1;n<=6;n++){let r=(n+e%2*.5)*512/6,i=e*512/12,a=229+Math.round(Math.sin(n*54+e*7)*14);t.fillStyle=`rgb(${a},${a},${a})`,t.fillRect(r+1,i+1,84,41),t.fillStyle=`#fafafa`,t.fillRect(r+1,i+1,84,1.7)}let n=new ig(e);n.wrapS=n.wrapT=mt,n.anisotropy=2;let r=new m_({vertexColors:!0,map:n});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      vec3 dims = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      vec2 metres = vec2(abs(normal.x)>.5 ? dims.z : dims.x, abs(normal.y)>.5 ? dims.z : dims.y);
      vMapUv = uv*metres/13.0;`)},r}var p7=[`w`,`a`,`s`,`d`,`q`,`e`,`arrowleft`,`arrowright`,`arrowup`,`arrowdown`,`shift`],m7=[`w`,`a`,`s`,`d`,`q`,`e`],h7=()=>matchMedia(`(max-width: 759px)`).matches,g7=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,_7=(e,t,n,r=``)=>`<button class="${r}" type="button" title="${t}" aria-label="${t}" data-camera="${e}">${n}</button>`,e9=class{constructor(e,t,n){this.root=e,this.onBack=n,this.keys=new Set,this.touches=new Map,this.labels=!0,this.step=this.step.bind(this);let r=(e,n,r,i)=>_7(e,n,t(r,19),i);e.innerHTML=`<canvas tabindex="0" aria-label="3D Jerusalem. Drag to orbit, scroll to zoom or choose Fly and move with WASD. Escape returns to the map."></canvas>
      <div class="city-labels">${et.map((e,t)=>_7(`site-`+t,e.name,e.name,`city-label`)).join(``)}</div>
      <div class="city-top">
        ${_7(`back`,`Back to 2D map`,`${t(`back`)}2D map`,`float city-back`)}
        <div class="city-title"><h2>Jerusalem</h2><span>Late Second Temple era · Illustrative model</span></div>
        <div class="city-options">
          ${_7(`sights`,`Choose a viewpoint`,`${t(`pin`)}<span>Viewpoints</span>${t(`down`,15)}`,`float`)}
          ${r(`labels`,`Show or hide site labels`,`eye`,`float`)}
          ${r(`help`,`3D navigation help`,`help`,`float`)}
        </div>
      </div>
      <div class="city-menu float" hidden>${[tt,...et].map((e,n)=>_7(n?`site-`+(n-1):`reset`,e.name,t(n?`pin`:`compass`,16)+e.name)).join(``)}</div>
      <section class="city-info float" hidden>${r(`close`,`Close description`,`x`,`round`)}<h3></h3><p></p></section>
      <section class="city-help float" hidden>${r(`close`,`Close help`,`x`,`round`)}<h3>Move through Jerusalem</h3><p><b>Orbit</b> · Drag to turn, right-drag or Shift-drag to pan. Pinch or scroll to change distance. Zoom out past the city to return to the map.</p><p><b>Fly</b> · Drag to look around. Double-click or double-tap the landscape to glide down to it. Move with <b>W A S D</b>, ascend with <b>E</b> and descend with <b>Q</b>. Hold Shift to go faster. On touch screens, hold the direction buttons.</p><p>Select a label to approach a landmark. Use the arrow keys to look around, + / − to zoom, or Esc to return.</p><p>Landforms use modern elevation data. The temple, walls, homes and gardens are interpretive, not verified reconstructions.</p></section>
      <div class="city-mode float">${_7(`orbit`,`Orbit`,t(`orbit`)+`Orbit`)}${_7(`fly`,`Fly`,t(`fly`)+`Fly`)}</div>
      <div class="city-hint"></div>
      <div class="city-zoom">${r(`reset`,`Reset to city overview`,`reset`,`float`)}<div class="float">${r(`plus`,`Zoom closer`,`plus`)}${r(`minus`,`Zoom farther`,`minus`)}</div></div>
      <div class="flight-pad" hidden>${[`Forward`,`Left`,`Back`,`Right`,`Down`,`Up`].map((e,n)=>_7(`move-`+m7[n],e,t([`arrow`,`back`,`arrow`,`arrow`,`down`,`down`][n]),`float`)).join(``)}</div>`,this.canvas=e.querySelector(`canvas`),this.markers=Array.from(e.querySelectorAll(`.city-label`)),this.camera=new rv(46,1,.55,1e4),this.scene=new du,this.ready=!1,this.listen(),this.observer=new ResizeObserver(()=>{this.active&&this.resize()}),this.observer.observe(e)}setup(){let e=this.canvas.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});return e?(this.renderer=new _5({canvas:this.canvas,context:e,antialias:!0,alpha:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.sky=function(e){e.background=new Y(0xf4dfbd),e.fog=new uu(0xe8d4b8,373e-6);let t=new rh(new i_(8800,36,18),new f_({side:1,depthWrite:!1,vertexShader:`varying vec3 direction;void main(){ direction=position; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 direction;
      void main(){vec3 ray=normalize(direction);float t=smoothstep(-.11,.4,ray.y);
      vec3 hue=mix(vec3(.94,.84,.72), vec3(.32,.62,.78), pow(t,.42));
      hue+=vec3(.12,.083,.031)*pow(max(0.,dot(ray,normalize(vec3(-.55,.19,-.66)))),16.);
      float a=atan(ray.x,ray.z);
      float ridge=.025+.019*sin(12.*a)+.012*cos(23.*a)+.004*sin(66.*a)+.002*cos(132.*a);
      float hills=1.-smoothstep(ridge-.002,ridge+.002,ray.y);
      hue=mix(hue,vec3(.78,.74,.64),hills*.64);
      float nearRidge=-.008+.025*cos(7.*a)+.009*sin(29.*a)+.003*sin(84.*a);
      hue=mix(hue,vec3(.87,.78,.67),1.-smoothstep(nearRidge-.003,nearRidge+.003,ray.y));
      gl_FragColor=vec4(hue,1.);}`}));t.renderOrder=2,t.frustumCulled=!1,e.add(t),e.add(new l0(0xe0edff,0xf5d2af,1.36));let n=new ov(0xffe3b8,3.44);return n.position.set(870,940,-1040),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-1410,right:1120,top:1230,bottom:-1250,near:50,far:3370}),n.shadow.camera.updateProjectionMatrix(),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.45,n.shadow.bias=-1e-4,n.shadow.radius=1.1,e.add(n),t}(this.scene),this.clearance=function(e,t){{let n=t,r=new r_(6144,6144,256,256).rotateX(-Math.PI/2),a=r.attributes.position;for(let e=0;e<a.count;e++)a.setY(e,he(a.getX(e),a.getZ(e)));r.computeVertexNormals();let o=new m_({color:0xd8b682}),s=new rh(r,o);s.receiveShadow=!0,e.add(s),new s0().load(i(`/hills.webp`),e=>{e.colorSpace=to,e.anisotropy=4,o.map=e,o.color.set(0xffffff),o.needsUpdate=!0,n()});let c=new m_({color:0xebcb96,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),l=[],u=[];c7.forEach((e,t)=>{let n=new t_(e.map(([e,t])=>new K(e,0,t))),r=Math.ceil(n.getLength()/6),i=t<5?5:3;for(let e=0;e<=r;e++){let{x:t,z:a}=n.getPoint(e/r),o=n.getTangent(e/r),s=l.length/3;for(let e of[-1,1]){let n=t+e*i*o.z,r=a-e*i*o.x;l.push(n,he(n,r)+.38,r)}e&&u.push(s-2,s-1,s,s-1,s+1,s)}});let d=new lp;d.setAttribute(`position`,new pf(l,3)),d.setIndex(u),d.computeVertexNormals();let f=new rh(d,c);f.receiveShadow=!0,e.add(f)}let{frame:n,finish:r,clearance:a}=function(e){let t={block:new cg,column:new lg(.45,.5,1,9),tree:new n_(.5,0),spire:new ug(.5,1,7),dome:new i_(.5,12,5,0,Math.PI*2,0,Math.PI/2)},n=new Map,r=new tu,i=new Int16Array(121e4).fill(-999),a=(e,t)=>Math.floor((e+1300)/2)+1100*Math.floor((t+1e3)/2);function o(e,t,r,o,s,c,l,u,d=0){if(n.has(e)||n.set(e,[]),n.get(e).push([t,r,o,s,c,l,u,d]),e!==`block`||s<3||l<3||c<.6)return;let f=Math.ceil((Math.max(s,l)*.72+1)/2)*2,p=Math.cos(d),m=Math.sin(d);for(let e=-f;e<=f;e+=2)for(let n=-f;n<=f;n+=2){if(Math.abs(e*p-n*m)>s/2+1||Math.abs(e*m+n*p)>l/2+1)continue;let u=a(t+e,o+n);i[u]=Math.max(i[u],Math.ceil(r+c/2))}}return{frame:function(e,t,n=0){let r=Math.cos(n),i=Math.sin(n);return(a,s,c,l,u,d,f,p=`block`,m=0)=>o(p,e+r*a+i*c,s+(p===`dome`?0:u*.5),t-i*a+r*c,l,u,d,f,n+m)},finish:function(){let i=new m_({vertexColors:!0});for(let[a,o]of n){let n=t[a],s=n.attributes.position,c=[];for(let e=0;e<s.count;e++){let t=de(.87+s.getY(e)*(a===`tree`?.44:.28),.55,1);c.push(t,t,t)}n.setAttribute(`color`,new pf(c,3));let l=new mh(n,a===`block`?f7():i,o.length);o.forEach(([e,t,n,i,a,o,s,c],u)=>{r.position.set(e,t,n),r.rotation.y=c,r.scale.set(i,a,o),r.updateMatrix(),l.setMatrixAt(u,r.matrix),l.setColorAt(u,new Y(s))}),l.castShadow=l.receiveShadow=!0,e.add(l)}n.clear()},clearance:(e,t)=>Math.max(he(e,t),e>-1300&&e<900&&t>-1e3&&t<1200?i[a(e,t)]:-999)}}(e),o=713;function s(){return((o=Math.imul(o,1664525)+0x3c6ef35f|0)>>>0)/4294967296}let c=e=>e[Math.floor(s()*e.length)],l=n(0,0);{let e=n(25,0,ge);e(0,-54,-16,288,72,486,e7);for(let t=0;t<27;t++){let n=[0xe4c69a,0xd4b78e,0xe9cda5,0xdabe8f][t%4];e(0,16-t*2.2,-16,288.65,2.09,486.65,n)}e(0,17,-16,291,2,489,Q);for(let t of[-1,1]){e(t*142,19,-16,4,12,486,e7),e(t*135,31,-16,19,1.5,488,Q),e(t*135,32.5,-16,18,1.4,488,n7);for(let n=0;n<79;n++)e(t*127,19,-250+n*6,1.95,12,1.95,t7,`column`);let n=t===1;e(0,19,-16+t*241,287,12,4,e7),e(0,31,-16+t*(n?224:234),289,1.6,n?40:20,Q),e(0,32.6,-16+t*(n?224:234),288,n?3.5:1.25,n?38:19,n7);for(let r=-20;r<=20;r++)e(r*6,19,-16+t*(n?205:226),2.1,12,2.1,t7,`column`)}for(let t=0;t<3;t++)for(let n of[-1,1])e(n*(125-t),19,-16,1.3,1.1-t*.33,450,Q),e(0,19,n*(194-t)-5,248,1.1-t*.33,1.3,Q);for(let t of[-1,1]){e(t*113,19,-16,1,.12,376,n7),e(0,19,-16+t*188,227,.12,1,n7);for(let n=0;n<=38;n++)e(t*127,19,-245+n*12,3.1,1.8,3.1,Q);for(let n=0;n<21;n++)e(t*144.25,19,-246+n*23,1.6,12,3,Q)}for(let t=-16;t<=16;t++)e(t*7.1,19,175,1.9,12,1.9,t7,`column`);e(0,31,175,238,1.1,3,Q);for(let t=-9;t<=9;t++)e(t*15,36.1,208,.55,.25,38,0xdd9558);for(let t of[-1,1]){e(t*135,33.9,-16,1.2,.6,488,0xba683a);for(let n=-12;n<=12;n++)e(t*135,33.9,n*19-16,18,.27,.38,0xd9935e)}for(let t=-108;t<=108;t+=36)e(t,19,227,4,13,2,Q),e(t,19,-259,4,13,2,Q);for(let[t,n]of[[-35,2],[49,3]]){for(let r=0;r<n;r++)e(t+r*6,1,227.6,4.5,9,1,i7),e(t+r*6,10,227.6,4.6,4.6,1,i7,`dome`,Math.PI/2);for(let n=0;n<27;n++)e(t+4,-29,229+n*1.45,34,31-n*.8,1.6,Q)}e(0,19,-44,207,3,148,e7),e(0,22,-44,205,1,146,t7);for(let t=0;t<10;t++)e(104+t*1.4,19,-44,1.45,4-t*.36,38,t7);for(let t of[-1,1]){e(0,23,-44+t*68,201,10,7,e7),e(0,33,-44+t*68,204,1.75,9,Q);for(let n=-12;n<=12;n++)e(n*7.6,23,-44+t*62,1.4,10,1.4,t7,`column`);e(98,23,-44+t*40,7,10,55,e7),e(98,33,-44+t*40,10,2,57,Q),e(96,23,-44+t*13,14,19,10,t7),e(96,42,-44+t*13,15,2,11,r7),e(20,23,-44+t*39,5,12,53,Q)}e(96,39,-44,15,4,29,t7),e(-97,23,-44,8,11,140,Q),e(20,23,-44,6,17,26,e7),e(23,23,-44,1,14,16,r7),e(-44,23,-44,90,5,100,Q),e(-46,28,-44,64,27,51,t7),e(-46,55,-44,65,2,52,r7),e(-46,57,-44,58,8,46,Q),e(-46,65,-44,60,2,48,r7),e(-22,28,-44,18,47,68,0xffefcb);for(let t of[-1,1]){e(-48,28,-44+t*27,60,22,7,e7);for(let n=0;n<9;n++)e(-74+n*6,41,-44+t*30.6,2.3,6,1,i7);for(let n=0;n<3;n++){let r=-44+t*(15+n*7);e(-12.5,28,r,3.6,38,3.6,r7,`column`),e(-12.5,65,r,4.6,2,4.6,r7)}}e(-12.5,28,-44,2,36,25,r7),e(-11.4,28,-44,1,32,19,i7),e(-10.8,28,-44,1,26,14,0xc38932);for(let t of[67,71,75])e(-22,t,-44,21,2,71,r7);for(let t=0;t<=21;t++)e(-13,77,-77+t*3.14,1,3,1,r7,`spire`);for(let t=0;t<11;t++)e(2+t,23,-44,1.04,5-t*.43,46,t7);e(3,28,-7,14,5,14,e7),e(3,33,-7,16,1,16,0x9b653e);for(let t of[-1,1]){for(let n=0;n<5;n++)e(-10.9,30+n*4.8,-44+t*3.55,.45,3.55,5.55,0xe5a137);e(-11,69,-44+t*15,1.2,1.2,27,0xd49432),e(23,36,-44+t*8,2,1,11,r7),e(21,38,-44+t*11,9,1.5,6,Q);for(let n=0;n<=17;n++)e(-89+n*10.5,34.8,-44+t*68,1.1,1.2,8,e7);for(let n=-18;n<=18;n++)e(n*6,19,-44+t*79,.75,2.25,.75,e7);e(0,20.5,-44+t*79,217,.6,.65,Q),e(108,19,-44+t*50,.9,2.1,60,Q)}for(let t=0;t<14;t++)e(24+t,23,-44,1.1,4.4-t*.29,32,Q)}function u(e,t,r,i,a){let o=n(e,t,a);o(0,i-48,0,r,48,r,e7),o(0,i-2,0,r+1.6,2.5,r+1.6,Q);for(let e of[-1,1])for(let t=-2;t<=2;t++)o(e*(r/2-.8),i+.5,t*r/5,2,2.3,r*.1,e7),o(t*r/5,i+.5,e*(r/2-.8),r*.1,2.3,2,e7),Math.abs(t)<2&&(o(e*(r/2+.1),i-9,t*r/4,.35,4,1,i7),o(t*r/4,i-9,e*(r/2+.1),1,4,.35,i7))}for(let e=1;e<l7.length;e++){let[t,r]=l7[e-1],[i,a]=l7[e],o=-Math.atan2(a-r,i-t),s=Math.hypot(i-t,a-r),l=Math.ceil(s/10);for(let e=0;e<l;e++){let d=fe(t,i,(e+.5)/l),f=fe(r,a,(e+.5)/l),p=he(d,f),m=n(d,f,o);m(0,p-8,0,s/l+.2,23,6,c(a7)),m(0,p+14,0,s/l+.3,2,7.5,Q);for(let e=-1;e<=1;e++)m(e*s/(l*3),p+16,0,1.7,2,6,e7);e%9==0&&u(d,f,15,p+24,o)}}let d=n(-154,-227,.12);d(0,-3,0,91,37,83,e7),d(0,34,0,94,2,86,Q);for(let e of[-1,1])for(let t of[-1,1])u(-154+e*36,-227+t*35,23,e===1&&t===1?63:53,.12);let f=n(-664,322,.07);f(0,9,0,127,37,213,e7),f(0,46,0,129,1.5,215,t7);for(let e of[-1,1]){f(0,47,e*80,114,20,36,Q),f(0,67,e*80,117,2.2,39,n7),f(e*51,47,0,12,14,122,Q),f(e*51,61,0,16,1.3,124,n7);for(let t=-6;t<=6;t++)f(e*42,47,t*9,2,14,2,t7,`column`)}f(0,47.6,0,27,.5,82,5348249);for(let e=0;e<3;e++)u(-729+45*e,183,29,82-e*5,0);for(let[e,t,n,r]of[[-60,843,55,42],[40,-395,51,40],[40,-345,51,39],[106,-281,62,30],[-618,90,40,61],[122,517,14,13]]){let i=he(e,t)+(t>800?8:4);l(e,i-16,t,n+16,15.6,r+16,e7),l(e,i-.4,t,n,.4,r,4889756);for(let a of[-1,1])for(let o=0;o<6;o++)l(e,i-.5,t+a*(r/2+.6+o*1.2),n+2.4*(o+1),1+o*.43,1.3,Q),l(e+a*(n/2+.6+o*1.2),i-.5,t,1.3,1+o*.43,r+2.4*o,Q)}function p(e,t,n,r=!1){let i=he(e,t)-1;l(e,i,t,n*.11,n*.65,n*.11,7557172,`column`),r?l(e,i+n*.25,t,n*.48,n*1.66,n*.48,c([3425578,4344613,4740653]),`spire`):(l(e,i+n*.32,t,n,n*.73,n*.91,c(s7),`tree`,s()*3),n>8&&l(e+n*.24,i+n*.53,t,n*.76,n*.78,n*.73,c(s7),`tree`,s()*3))}for(let e=0;e<15;e++)for(let t of[-1,1])p(-577+e*23,t===1?483:460,10,!0);function m(e,t,r){let i=n(e,t,r),a=10+s()*10,o=10+s()*9,l=he(e,t)+6+s()*7,u=c(a7);i(0,l-22,0,a,22,o,u),i(0,l,0,a+.7,.86,o+.7,c(o7)),i(0,l+.8,-o*.48,a,1,.55,Q),i(-a*.48,l+.8,0,.55,1,o,e7),s()<.53?(i(-2,l+.85,-2,a*.58,4.8,o*.61,e7),i(-2,l+5.6,-2,a*.61,.64,o*.63,Q),i(-2,l+1,o*.305-2,1.8,3,.3,i7)):s()<.22&&i(0,l+.8,0,7,5,7,Q,`dome`);for(let e of[-1,1])i(e*a*.28,l-4,o*.5,1.45,2.4,.3,i7),i(a*.5,l-4,e*o*.25,.3,2.6,1.3,i7);if(i(0,l-9,o*.5,2.2,4,.5,i7),i(0,l-5,o*.5,3.3,.5,1,Q),a>15&&o>13){let e=c([0xa34c2f,0xb96a38,4616311,5989461]);for(let t=-2;t<=2;t++)i(t*1.42,l-4.4,o*.5+1.9,1.42,.28,4.1,t%2?Q:e);for(let e of[-1,1])i(e*3.35,l-15,o*.5+3.7,.25,10.6,.25,i7)}}let h=(e,t)=>_e(e,t,15)||Math.abs(e+153)<66&&Math.abs(t+227)<60||Math.abs(e+662)<83&&Math.abs(t-310)<150||Math.abs(e+60)<46&&Math.abs(t-843)<42||Math.abs(e-40)<60&&Math.abs(t+385)<72||Math.abs(e+618)<34&&Math.abs(t-90)<41||Math.abs(e-122)<24&&Math.abs(t-517)<24;for(let e=-33;e<=7;e++)for(let t=-20;t<39;t++){let n=e*24+Math.sin(t*.46)*8+s()*4,r=t*23+Math.sin(e*.44)*8+s()*4;(d7(n,r)||r<-225&&r>-492&&n>-464&&n<92)&&(h(n,r)||u7(n,r,l7)<14||c7.some(e=>u7(n,r,e)<13)||(s()<.19?p(n,r,8+s()*8,s()<.34):m(n,r,Math.sin(n*.014-r*.005)*.29+s()*.24)))}for(let e=0;e<3300;e++){let e=s()*Math.PI*2,t=250+s()*1780,n=Math.sin(e)*t-110,r=Math.cos(e)*t+63;h(n,r)||d7(n,r)||u7(n,r,l7)<16||c7.some(e=>u7(n,r,e)<8)||Math.sin(n*.021+Math.cos(r*.03))+Math.sin(r*.027)<-.4||p(n,r,5+s()*13,s()<.19)}for(let e=0;e<12;e++)for(let t=0;t<10;t++)p(625+e*22+t*6+s()*4,-260+t*22+s()*4,10+s()*6);for(let e=0;e<28;e++)p(240+Math.sin(e*.54)*11,-285+e*19,11+s()*4,e%4==0),p(290+s()*45,-249+e*24,6+s()*10);return r(),a}(this.scene,()=>this.invalidate()),this.ready=!0,!0):!1}get active(){return!this.root.hidden}get menu(){return this.root.querySelector(`.city-menu`)}get help(){return this.root.querySelector(`.city-help`)}get info(){return this.root.querySelector(`.city-info`)}open(e,t,n){if(!this.ready&&!this.setup())return!1;this.root.hidden=!1,this.resize(),this.closeMenus(),this.info.hidden=!0,this.flight=!1,this.updateMode(),this.backLock=performance.now()+850,this.canvas.focus({preventScroll:!0});let[r,i]=ue(e,t),a={...tt,range:h7()?1320:tt.range};if(n){let e=Math.hypot(r+282,i+158)<115,t=et.find(e=>Math.hypot(r-e.x,i-e.z)<82);e||(a=t?{...t,range:Math.max(400,t.range),pitch:.52}:{x:r,z:i,y:he(r,i)+12,range:620,yaw:.86,pitch:.56})}return this.state={...a,range:a.range*1.22,pitch:.93},this.go(a),!0}close(){this.active&&(this.root.hidden=!0,this.resetInput(),cancelAnimationFrame(this.frame),this.frame=0,this.transition=null,this.onBack())}resize(){let e=this.root.clientWidth,t=this.root.clientHeight;e&&t&&(this.w=e,this.h=t,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(1.6,devicePixelRatio,Math.sqrt(235e4/(e*t)))),this.renderer.setSize(e,t,!1),this.invalidate())}resetInput(){this.touches.clear(),this.keys.clear(),this.canvas.style.cursor=`grab`}closeMenus(){this.menu.hidden=!0,this.help.hidden=!0}invalidate(){this.active&&!this.frame&&(this.frame=requestAnimationFrame(this.step))}updateMode(){for(let[e,t]of[[`fly`,this.flight],[`orbit`,!this.flight],[`labels`,this.labels]])this.root.querySelector(`[data-camera="${e}"]`).setAttribute(`aria-pressed`,t);this.root.querySelector(`.city-hint`).innerHTML=this.flight?`<b>W A S D</b> Move &nbsp; · &nbsp; <b>Q E</b> Down / up &nbsp; · &nbsp; Drag to look`:`Drag to orbit &nbsp; · &nbsp; Scroll to zoom &nbsp; · &nbsp; Double-click to fly here`,this.root.querySelector(`.flight-pad`).hidden=!this.flight}go(e){let t={...this.state},n={...e};this.flight&&(t.range=0),this.keys.clear(),this.flight=!1,this.updateMode(),t.yaw=n.yaw+Math.atan2(Math.sin(t.yaw-n.yaw),Math.cos(t.yaw-n.yaw)),this.transition={start:t,end:n,time:performance.now(),duration:g7()?0:1050},this.invalidate()}choose(e){let t=et[e];this.closeMenus(),this.info.hidden=!1,this.info.querySelector(`h3`).textContent=t.name,this.info.querySelector(`p`).textContent=t.description,this.go({...t,range:t.range*(h7()?1.32:1)})}landAt(e,t){let n=this.canvas.getBoundingClientRect(),r=this.camera.position,i=new K(2*(e-n.left)/this.w-1,1-2*(t-n.top)/this.h,.5).unproject(this.camera).sub(r).normalize();for(let e=3;e<3200;e+=2){let t=r.x+i.x*e,n=r.z+i.z*e;if(t<-1610||t>1530||n<-1330||n>1680)break;let a=this.clearance(t,n);if(r.y+i.y*e>a)continue;let o={x:t,y:a+7,z:n,yaw:this.state.yaw,pitch:.09,range:0};this.keys.clear(),this.info.hidden=!0,this.mode(!0),this.transition={start:{...this.state},end:o,time:performance.now(),duration:g7()?0:1250},this.invalidate();break}}mode(e){if(this.flight===e)return;this.transition=null,this.keys.clear(),this.info.hidden=!0;let t=this.state,n=this.camera.position;if(e)Object.assign(t,{x:n.x,y:n.y,z:n.z});else{t.pitch=Math.max(.12,t.pitch),t.range=de((n.y-he(n.x,n.z))/Math.sin(t.pitch),25,1150);let e=t.range*Math.cos(t.pitch);t.x=n.x-e*Math.sin(t.yaw),t.z=n.z-e*Math.cos(t.yaw),t.y=Math.max(he(t.x,t.z)+6,n.y-t.range*Math.sin(t.pitch))}this.flight=e,this.updateMode(),this.invalidate()}zoom(e){this.transition=null;let t=this.state;if(this.flight){let n=de(t.y-he(t.x,t.z),25,420);this.move(0,Math.log(e)*n,0,!0)}else{let n=t.range/e;if(n>1830&&performance.now()>this.backLock){this.close();return}t.range=de(n,18,1800)}this.invalidate()}rotate(e,t){let n=this.state;this.transition=null,n.yaw-=e,n.pitch=de(n.pitch+t,this.flight?-1.48:.04,1.51),this.invalidate()}move(e,t,n=0,r=!1){let i=this.state,a=r?t*Math.cos(i.pitch):t,o=he(i.x,i.z);i.x=de(i.x+e*Math.cos(i.yaw)-a*Math.sin(i.yaw),-1610,1530),i.z=de(i.z-e*Math.sin(i.yaw)-a*Math.cos(i.yaw),-1330,1680),i.y=this.flight?de(i.y+n-(r?t*Math.sin(i.pitch):0),this.clearance(i.x,i.z)+3,1300):de(i.y-o,4,70)+he(i.x,i.z),this.invalidate()}step(e){if(this.frame=0,!this.active)return;let t=this.state,n=de((e-(this.last||e-16))/1e3,.001,.08);if(this.last=e,this.transition){let{start:n,end:r,time:i,duration:a}=this.transition,o=a?de((e-i)/a,0,1):1,s=o*o*(3-2*o);for(let e of[`x`,`y`,`z`,`yaw`,`pitch`,`range`])t[e]=fe(n[e],r[e],s);let c=Math.sin(s*Math.PI)*Math.hypot(n.x-r.x,n.z-r.z);this.flight?t.y=Math.max(t.y+c*.16,this.clearance(t.x,t.z)+3):t.range+=c*.35,o===1?this.transition=null:this.invalidate()}if(this.keys.size){let e=(e,t)=>Number(this.keys.has(e))-Number(this.keys.has(t)),r=(this.flight?de((t.y-he(t.x,t.z))*.86,18,340):t.range*.58)*n*(this.keys.has(`shift`)?2.4:1),i=e(`arrowright`,`arrowleft`),a=e(`arrowdown`,`arrowup`);(i||a)&&this.rotate(i*1.47*n,a*n);let o=e(`d`,`a`),s=e(`w`,`s`),c=e(`e`,`q`);(o||s||c)&&this.move(o*r,s*r,c*r)}let r=this.camera.position;if(this.flight)r.set(t.x,t.y,t.z);else{let e=t.range*Math.cos(t.pitch);r.set(t.x+e*Math.sin(t.yaw),t.y+t.range*Math.sin(t.pitch),t.z+e*Math.cos(t.yaw)),r.y=Math.max(r.y,this.clearance(r.x,r.z)+3)}this.flight?this.camera.rotation.set(-t.pitch,t.yaw,0,`YXZ`):this.camera.lookAt(t.x,t.y,t.z),this.sky.position.copy(r),this.renderer.render(this.scene,this.camera),this.positionLabels()}positionLabels(){let e=[],t=this.w<760,n=new K;et.forEach((r,i)=>{let a=this.markers[i];if(a.hidden=!0,!this.labels||e.length>=(t?4:8))return;i===0?n.set(-2,81,-43):n.set(r.x,r.y+([2,7,8].includes(i)?4:13),r.z);let o=n.distanceTo(this.camera.position);if(o<62||o>2380)return;let s=this.camera.position;for(let e=15;e<o-16;e+=15){let t=e/o;if(this.clearance(fe(s.x,n.x,t),fe(s.z,n.z,t))>fe(s.y,n.y,t)+2)return}n.project(this.camera);let c=(n.x+1)*this.w/2,l=(1-n.y)*this.h/2,u=r.name.length*3.55+16;n.z>1||n.z<-1||c<u+9||c>this.w-u-10||l<118||l>this.h-72||e.some(([e,t,n])=>Math.abs(c-e)<u+n+10&&Math.abs(l-t)<58)||(e.push([c,l,u]),a.hidden=!1,a.style.transform=`translate(${Math.round(c)}px,${Math.round(l)}px) translate(-50%,-100%)`)})}listen(){let e=this.canvas,t=this.touches,n=()=>{let[e,n]=t.values();return[Math.hypot(e.x-n.x,e.y-n.y),(e.x+n.x)/2,(e.y+n.y)/2]};e.oncontextmenu=e=>e.preventDefault(),e.ondblclick=e=>{e.preventDefault(),this.landAt(e.clientX,e.clientY)};let r,i;e.onpointerup=e=>{!r||e.pointerType!==`touch`||Math.hypot(r.x-e.clientX,r.y-e.clientY)>10||(i&&e.timeStamp-i.t<340&&Math.hypot(e.clientX-i.x,e.clientY-i.y)<28?(e.preventDefault(),i=null,this.landAt(e.clientX,e.clientY)):i={...r,t:e.timeStamp})},e.onpointerdown=n=>{this.closeMenus(),this.transition=null,r=t.size?null:{x:n.clientX,y:n.clientY},t.set(n.pointerId,{x:n.clientX,y:n.clientY}),e.setPointerCapture(n.pointerId),e.style.cursor=`grabbing`},e.onpointermove=e=>{let r=t.get(e.pointerId);if(!r)return;let i={x:e.clientX,y:e.clientY},a=(this.flight?150:this.state.range)/this.h;if(t.size===2){let[r,o,s]=n();t.set(e.pointerId,i);let[c,l,u]=n();this.zoom(de(c/(r||1),.7,1.4)),this.move((o-l)*a,(u-s)*a);return}t.set(e.pointerId,i);let o=i.x-r.x,s=i.y-r.y;e.buttons===2||e.shiftKey?this.move(-o*a,s*a):this.rotate(o*.005,s*.004)},e.onlostpointercapture=n=>{t.delete(n.pointerId),t.size||(e.style.cursor=`grab`)},e.onwheel=e=>{e.preventDefault(),performance.now()>this.backLock-350&&this.zoom(Math.exp(de(-e.deltaY*(e.deltaMode?16:1)*.0021,-.5,.5)))},this.root.addEventListener(`click`,e=>{let t=e.target.closest(`[data-camera]`)?.dataset.camera;t&&!t.startsWith(`move-`)&&(t===`back`?this.close():t===`sights`?(this.menu.hidden=!this.menu.hidden,this.help.hidden=!0):t===`help`?(this.help.hidden=!this.help.hidden,this.menu.hidden=!0):(this.closeMenus(),t===`close`&&(this.info.hidden=!0),(t===`orbit`||t===`fly`)&&this.mode(t===`fly`),t===`reset`&&(this.info.hidden=!0,this.go({...tt,range:h7()?1320:tt.range})),t===`labels`&&(this.labels=!this.labels,this.updateMode(),this.invalidate()),t.startsWith(`site-`)&&this.choose(Number(t.slice(5))),(t===`plus`||t===`minus`)&&this.zoom(t===`plus`?1.4:1/1.4)))}),this.root.querySelectorAll(`[data-camera^="move-"]`).forEach(e=>{let t=e.dataset.camera.slice(-1),n=()=>{let e=de((this.state.y-he(this.state.x,this.state.z))*.08,2,24);this.move(t===`a`?-e:t===`d`?e:0,t===`s`?-e:t===`w`?e:0,t===`q`?-e:t===`e`?e:0)};e.onpointerdown=r=>{e.setPointerCapture(r.pointerId),n(),this.keys.add(t),this.last=performance.now(),this.invalidate()},e.onclick=e=>{e.detail||n()},e.onlostpointercapture=()=>this.keys.delete(t),e.oncontextmenu=e=>e.preventDefault()}),window.addEventListener(`blur`,()=>this.resetInput()),window.addEventListener(`keydown`,e=>{if(!this.active||e.target.matches(`input`)||document.querySelector(`dialog[open]`)||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.key.toLowerCase();[`+`,`=`,`-`].includes(t)?(e.preventDefault(),this.zoom(t===`-`?1/1.3:1.3)):p7.includes(t)&&(e.preventDefault(),t!==`q`&&t!==`e`||this.flight||this.mode(!0),t!==`shift`&&(this.transition=null),this.keys.size||(this.last=performance.now()),this.keys.add(t),this.invalidate())}),window.addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase()))}},t9=e=>document.querySelector(e),n9={map:C,regions:S,book:n,bookmark:r,search:M,help:f,layers:y,down:l,right:d,left:u,fit:w,plus:k,minus:T,x:ee,pin:x,arrow:t,back:e,mountain:E,waves:N,check:c,external:m,file:g,library:v,route:j,compass:p,site:_,eye:h,reset:A,locate:b,orbit:O,fly:D},r9=(e,t=18)=>s(n9[e],{width:t,height:t,"aria-hidden":`true`,"stroke-width":1.85}).outerHTML;document.querySelectorAll(`[data-i]`).forEach(e=>e.outerHTML=r9(e.dataset.i));var i9=t9(`#panel`),a9=t9(`#tooltip`),o9=t9(`#popup`),s9=t9(`#results`),c9=t9(`input`),l9=t9(`dialog`),u9=e=>String(e).padStart(2,`0`),d9=(e,t)=>{try{return JSON.parse(localStorage.getItem(`atlas:`+e))??t}catch{return t}},f9=(e,t)=>{try{localStorage.setItem(`atlas:`+e,JSON.stringify(t))}catch{}},p9=d9(`saved`,[]).filter(e=>L[e]),m9=d9(`done`,[]),h9=d9(`resume`,null),g9=`explore`,_9=`place`,eS=``,tS=0,nS=0,rS=-1,iS,aS=-1,oS=`<button class="close round" aria-label="Close" data-do="close">${r9(`x`,18)}</button>`,sS=(e,t)=>`<div class="panel-title">${t?`<button class="plain" data-do="${t}" aria-label="Back">${r9(`back`,20)}</button>`:``}<h2>${e}</h2>${oS}</div>`,cS=(e,t,n=`arrow`,r=``,i=``)=>`<button data-do="${e}" data-id="${r}" class="primary ${i}">${t}${r9(n,18)}</button>`,lS=e=>``,uS=e=>`<button data-do="place" data-id="${I.indexOf(e)}" class="row">${r9(e.type===`mountain`?`mountain`:e.type===`water`?`waves`:e.city?`site`:`pin`)}<span><b>${e.name}</b><small>${e.region}</small></span>${r9(`right`,16)}</button>`,dS=(e,t=!1)=>`<button data-do="${t?`region`:`lesson`}" data-id="${e}" class="row chapter"><span class="number ${m9.includes(e)?`complete`:``}">${!t&&m9.includes(e)?r9(`check`,15):u9((e+1)%11)}</span><span><b>${P[e].title}</b>${t?``:`<small>${P[e].stops.length} stops · 1 review</small>`}</span>${r9(`right`,16)}</button>`,fS=(e,t=``)=>`<img class="scene" src="${i(`/art/${e}.webp`)}" alt="${t}"/>`,pS=e=>e.refs.join(` · `),mS=e=>`<button class="save round ${p9.includes(e.name)?`marked`:``}" data-do="save" aria-pressed="${p9.includes(e.name)}" aria-label="${p9.includes(e.name)?`Remove from saved`:`Save place`}" title="${p9.includes(e.name)?`Remove from saved`:`Save place`}">${r9(`bookmark`,21)}</button>`,hS=()=>{a9.hidden=!0,iS=null},gS;function _S(e,t,n=!0){if(uC(),$.interrupt(),!(gS??=new e9(t9(`#city`),r9,()=>{for(let e of document.querySelectorAll(`main > :not(#city)`))e.inert=!1;$.canvas.focus({preventScroll:!0}),$.invalidate()})).open(e,t,n))return mC(`3D view unavailable`,`<p>This view needs WebGL 2. Enable hardware acceleration or open the atlas in a WebGL 2 browser. The 2D map and all studies still work.</p>`),!1;for(let e of document.querySelectorAll(`main > :not(#city)`))e.inert=!0;return!n&&$.scale<12e3&&$.go(35.234,31.776,.022,!0),$.scale>=125e3&&$.go(e,t,.011,!0),!0}var $=new pt(t9(`canvas`),{hideTip:hS,enterCity:_S,hover(e,t,n){if(!e||eS||!s9.hidden)hS();else{if(!iS||e.name!==iS.name){iS=e;let t=e.regional?`Explore ${P[e.lesson].title}`:e.description;a9.innerHTML=`<strong>${e.name}</strong><div>${t||e.region}</div>`}a9.hidden=!1,a9.style.left=`${Math.max(6,Math.min(t+16,$.width-a9.offsetWidth-10))}px`,a9.style.top=`${Math.max(6,n+a9.offsetHeight+25>$.height?n-a9.offsetHeight-15:n+18)}px`}},click(e){eS||!s9.hidden?uC():e?.route?function(e){let{name:t,lesson:n,description:r}=e;$.selected=null,tC(`${fS(P[n].art)}${oS}<div class="pad"><div class="eyebrow">${r9(`route`,15)}Ancient route</div><h2>${t}</h2><p>${r}</p>${cS(`lesson`,`Study `+P[n].title,`arrow`,n)}${lS(n)}</div>`,`region route`),$.route=e,$.showRoute(e)}(e):e?.regional?oC(e.lesson):e?iC(e):_9!==`stop`&&_9!==`quiz`&&nC()},scale(e,t){let n=$.scale>10500&&pe(...$.world(...$.focus));t9(`[data-do="city"]`).hidden=!n&&$.selected?.name!==`Jerusalem`&&!$.selected?.city,t9(`#scale`).style.width=e+`px`,t9(`#scale`).textContent=t}});function eC(){document.querySelectorAll(`nav button`).forEach(e=>{e.classList.toggle(`active`,e.dataset.do===g9),e.dataset.do===g9?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}),t9(`#save-count`).textContent=p9.length||``}function tC(e,t,n=`explore`){gS?.close(),uC(),$.route=null,_9=t,g9=n,eC(),i9.className=`float ${t}`,i9.innerHTML=e,i9.hidden=!1,i9.scrollTop=0,document.body.classList.add(`panel-open`),$.invalidate()}function nC(){gS?.close(),uC(),$.route=null,$.selected=null,_9=``,i9.hidden=!0,document.body.classList.remove(`panel-open`),g9=`explore`,eC(),$.invalidate()}function rC(e){let t=e.name===`Jerusalem`?`Study Jerusalem`:`Study ${P[e.lesson].title}`;tC(`${fS(ce(e))}${oS}<div class="pad">
    <div class="eyebrow">${r9(`pin`,15)}${e.region}</div>
    <div class="title-line"><h1>${e.name}</h1>${mS(e)}</div>
    <p>${e.description}</p>
    ${e.refs.length?`<div class="verse">${r9(`book`,18)}<span>${pS(e)}</span></div>`:`<div class="verse">${r9(`compass`,18)}${e.y.toFixed(4)}° N &nbsp; ${e.x.toFixed(4)}° E</div>`}
    ${cS(`study-place`,t,`arrow`,e.lesson)}
    </div>`,`place`)}function iC(e,t=!1){$.selected=e,rC(e),$.reveal(e,t)}function aC(){$.selected=null,tC(`${sS(`Saved places`)}${p9.length?`<div class="list">${p9.map(e=>uS(L[e])).join(``)}</div>`:`<div class="empty">${r9(`bookmark`,32)}<h3>Keep places here</h3><p>Select a place on the map and use its bookmark to save it on this device.</p>${cS(`home`,`Explore the map`)}</div>`}`,`saved`,`saved`)}function oC(e){let t=P[e];tS=e,$.selected=null,tC(`${fS(t.art)}${oS}<div class="pad"><div class="eyebrow">${r9(`regions`,15)}Region ${u9(e+1)}</div><h2>${t.title}</h2>${cS(`lesson`,`Start guided study`,`arrow`,e)}${lS(e)}</div><div class="list">${I.filter(t=>e===0?P[0].stops.some(e=>t.name===e[0])||t.lesson===0:t.lesson===e).map(uS).join(``)}</div>`,`region`),$.go(...t.center)}function sC(){$.selected=null;let e=`<div class="progress"><span style="width:${m9.length*100/P.length}%"></span></div>`;tC(`${sS(`Study Guide`)}<div class="guide-top"><div class="sub">${m9.length} of ${P.length} studies complete</div>${e}${h9?cS(`resume`,`Continue · ${P[h9[0]].title}`):``}</div>
    <div class="list">${P.map((e,t)=>dS(t)).join(``)}</div><button class="link-btn" data-do="library">${r9(`library`)}Course maps & notes</button>`,`guide`,`study`)}function cC(e,t=0){tS=e,nS=t,rS=-1,h9=[e,t],f9(`resume`,h9);let n=P[e],r=n.stops[t];if(!r){lC();return}let[i,a,o,s,c]=r,l=L[i];$.selected=l,tC(`${sS(n.title,`study`)}
    <div class="pad"><div class="eyebrow">Stop ${t+1} of ${n.stops.length}</div>
    <div class="segments">${n.stops.map((e,n)=>`<button class="${n<=t?`filled`:``}" title="${e[0]}" data-do="step" data-id="${n}" aria-label="Go to ${e[0]}"></button>`).join(``)}</div>
    <div class="title-line"><h2>${a}</h2>${mS(l)}</div>
    <button data-do="locate" class="location">${r9(`locate`,15)}${i}</button>
    <p>${o}</p><div class="verse">${r9(`book`,17)}<span>${s}</span></div>
    <div class="step-nav"><button aria-label="Previous stop" data-do="prev">${r9(`left`)}</button>${cS(`next`,t===n.stops.length-1?`Review question`:`Next stop`)}</div>
    ${lS(e)}</div>`,`stop`,`study`),e===0&&t===0?$.go(35.28,32.25,$.mobile?4.4:2.68):$.go(l.x,l.y,c)}function lC(){let e=P[tS],[t,n,r,i]=e.quiz,a=rS===r;a&&(m9.includes(tS)||m9.push(tS),f9(`done`,m9),h9=null,f9(`resume`,null)),tC(`${sS(e.title,`study`)}<div class="pad"><div class="eyebrow">Review question</div><h2>${t}</h2>
    ${n.map((e,t)=>`<button class="choice ${t===rS?a?`good`:`bad`:``}" ${a?`disabled`:``} data-do="answer" data-id="${t}">${String.fromCharCode(65+t)}. ${e}${t===rS?r9(a?`check`:`x`):``}</button>`).join(``)}
    ${rS>=0?`<p role="status">${a?`Correct. `+i:`Not quite. Try again or revisit the last stop.`}</p>`:``}
    ${a?tS===P.length-1?cS(`study`,`Back to Study Guide`):cS(`lesson`,`Next study`,`arrow`,tS+1):`<button class="link-btn" data-do="prev">← Revisit last stop</button>`}</div>`,`quiz`,`study`)}function uC(){eS=``,o9.hidden=!0,s9.hidden=!0,c9.blur(),c9.value=``,hS(),aS=-1,document.body.classList.remove(`search-open`),document.querySelectorAll(`.map-tools button`).forEach(e=>e.setAttribute(`aria-expanded`,`false`))}var dC={places:`Cities & sites`,mountains:`Mountains`,regions:`Region names`,routes:`Ancient routes`,water:`Rivers & sea labels`,relief:`Terrain colors`};function fC(e){let t=eS;uC(),e!==t&&(eS=e,o9.hidden=!1,o9.className=`float `+e,t9(`[data-do="${e}"]`).setAttribute(`aria-expanded`,`true`),o9.innerHTML=e===`regions`?`<h3>Explore by region</h3>${P.slice(0,10).map((e,t)=>dS(t,!0)).join(``)}`:`<h3>Map layers</h3>${Object.entries(dC).map(([e,t])=>`<button class="toggle" role="switch" aria-checked="${$.layers[e]}" data-do="toggle" data-id="${e}">${t}<span></span></button>`).join(``)}<button class="link-btn" data-do="library">${r9(`library`)}Original maps & notes</button>`)}function pC(e){$.layers[e]=!$.layers[e],$.invalidate();let t=t9(`#legend [data-id="${e}"]`);t&&t.classList.toggle(`off`,!$.layers[e]);let n=t9(`#popup [data-id="${e}"]`);n&&n.setAttribute(`aria-checked`,$.layers[e])}function mC(e,t){uC(),t9(`#modal`).innerHTML=sS(e)+`<div class="pad">${t}</div>`,l9.open||l9.showModal(),l9.scrollTop=0}function hC(){mC(`Original maps & notes`,`<p>The original course PDFs are not included in this copy. All interactive maps and guided studies are available.</p>`)}function gC(){mC(`About the atlas`,`<p>Drag to pan, scroll or pinch to zoom. Point to a label for a short explanation, or select it to open a place or region. The compass restores the overview.</p><p>Zoom closer over the Jerusalem plan or press <b>3D</b> to enter the city. Select a viewpoint or double-click to fly down. Escape returns to your map. Requires WebGL 2.</p><p>Use <kbd>/</kbd> to search, <kbd>Esc</kbd> to close a panel, or focus the map and use the arrow and + / − keys. Saved places and study progress stay in this browser.</p>${cS(`library`,`Original maps & notes`,`library`)}<h3>Sources & interpretation</h3><p>Based on Dr. Roy E. Beacham’s 2026 Bible Geography outlines and hand-drawn maps, with coordinates from Israel Cities and Jerusalem Places (2024). The guide summarizes the class material; scripture references are for further reading.</p><p>Roads, historical shorelines, the Jerusalem plan and some site identifications are approximate. Labels span multiple periods. The illustrations are interpretive, not archaeological reconstructions.</p><p>Relief rendered locally from raw elevation samples. Contains modified Copernicus DEM data (2021), provided under the <a href="https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM" target="_blank" rel="noopener">Copernicus DEM license</a>. © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>`)}function _C(){document.body.classList.add(`search-open`),c9.focus(),ew()}function ew(){eS=``,o9.hidden=!0,hS(),document.body.classList.add(`search-open`),s9.hidden=!1,aS=-1;let e=e=>e.toLowerCase().replace(/[^a-z0-9]/g,``),t=e(c9.value),n=t?I.filter(n=>e(n.name).includes(t)).sort((n,r)=>e(n.name).indexOf(t)-e(r.name).indexOf(t)):[`Jerusalem`,`Sea of Galilee`,`Jericho`,`Bethlehem`,`Mount of Olives`].map(e=>L[e]),r=t?P.slice(0,10).map((n,r)=>e(n.title).includes(t)?dS(r,!0):``).join(``):``;s9.innerHTML=(n.length?`<div class="eyebrow">${t?`Places`:`Popular places`}</div>${n.slice(0,40).map(uS).join(``)}`:``)+(r?`<div class="eyebrow">Regions</div>${r}`:``)||`<p>No matching place or region.</p>`,s9.scrollTop=0}function tw(){location.hash===`#jerusalem-3d`&&!gS?.active&&_S(35.2355,31.778,!1)}c9.oninput=ew,c9.onfocus=ew,c9.onkeydown=e=>{let t=s9.querySelectorAll(`button`);t.length&&(e.key===`Enter`&&(e.preventDefault(),t[Math.max(0,aS)].click()),[`ArrowUp`,`ArrowDown`].includes(e.key)&&(e.preventDefault(),t[aS]?.classList.remove(`current`),aS=(aS+(e.key===`ArrowUp`?-1:1)+t.length)%t.length,t[aS].classList.add(`current`),t[aS].scrollIntoView({block:`nearest`})))},document.addEventListener(`keydown`,e=>{l9.open||(e.key===`Escape`&&(e.preventDefault(),eS||!s9.hidden?uC():gS?.active?gS.close():nC()),e.key===`/`&&e.target!==c9&&(e.preventDefault(),_C()))}),l9.addEventListener(`click`,e=>{e.target===l9&&l9.close()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-do]`);if(!t){e.target.closest(`#search-box,#results,#popup`)||uC();return}let n=t.dataset.do,r=t.dataset.id,i=Number(r);if(n===`close`&&l9.open)l9.close();else switch([`search`,`toggle`,`regions`,`layers`].includes(n)||uC(),n){case`city`:{let e=$.selected;e?.city&&pe(e.x,e.y)?_S(e.x,e.y):_S(35.2355,31.778,!1);break}case`home`:rC($.selected=L.Jerusalem),$.home();break;case`explore`:g9!==`explore`||!_9?(rC($.selected=L.Jerusalem),$.home()):nC();break;case`close`:nC();break;case`reset`:$.home();break;case`fit`:_9===`stop`?cC(tS,nS):_9===`region`?oC(tS):$.route?$.showRoute($.route):$.selected?$.reveal($.selected,!0):$.home();break;case`plus`:case`minus`:{let e=$.selected&&$.project($.selected.x,$.selected.y),t=e&&e[0]>0&&e[0]<$.width&&e[1]>0&&e[1]<$.height?e:[$.width/2,$.height/2];$.zoom(n===`plus`?1.55:1/1.55,...t);break}case`regions`:case`layers`:fC(n);break;case`toggle`:case`legend`:pC(r);break;case`search`:_C();break;case`place`:iC(I[i],!0);break;case`region`:oC(i);break;case`saved`:aC();break;case`save`:{let e=$.selected;p9=p9.includes(e.name)?p9.filter(t=>t!==e.name):[e.name,...p9],f9(`saved`,p9),t.outerHTML=mS(e),eC();break}case`study`:sC();break;case`lesson`:cC(i);break;case`resume`:cC(...h9);break;case`study-place`:cC(i,Math.max(0,P[i].stops.findIndex(e=>e[0]===$.selected.name)));break;case`step`:cC(tS,i);break;case`locate`:cC(tS,nS);break;case`next`:cC(tS,nS+1);break;case`prev`:nS?cC(tS,nS-1):sC();break;case`answer`:rS=i,lC();break;case`help`:gC();break;case`library`:hC()}}),rC($.selected),window.addEventListener(`hashchange`,tw),tw();