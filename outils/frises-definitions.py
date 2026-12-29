"""Quelles terres appartiennent à qui, étape par étape. Lu par frises-cartes.py.

Une sélection est une suite de mots séparés par des espaces :
  FRA            tout le pays (code Natural Earth)
  FRM            la France d'Europe seulement
  75             un département français (seulement pour la frise de France)
  EGY.LX         une province (code ISO 3166-2, sans le pays)
  IRQ:y<33       les provinces du pays dont le centre respecte la condition (x = longitude, y = latitude)
  -XXX           retire cette sélection
  @nom           reprend un groupe de GROUPES
Quand deux zones se chevauchent, la première citée l'emporte.
Les zones « + » et « - » disent ce qui vient d'être gagné ou perdu. Une zone « _nom » ne se dessine pas : elle sert aux défis.
Les contours suivent les départements et provinces d'aujourd'hui : ils sont donc approchés."""

GROUPES = {
    'idf': '75 92 93 94 95 91 78 77',
    'nice': '06e', 'savoie': '73 74', 'comte': '25 39 70 90', 'alsace': '67 68',
    'corse': '2A 2B', 'bretagne': '22 29 35 44 56', 'normandie': '14 27 50 61 76',
    'lorraine': '54 55 57 88',
    # La France de 1532, sans les terres jointes plus tard.
    'f1532': 'FRM -62 -59 -01 -@savoie -@nice -@comte -@alsace -@lorraine -66 -@corse -84 -64e',
    'f1610': '@f1532 01 64e',
    'f1715': '@f1610 62 59 66 @comte @alsace',
    'f1768': '@f1715 @lorraine @corse',
    'f1791': '@f1768 84',
    'f1860': '@f1791 @savoie @nice',
    'f1871': '@f1860 -67 -68 -57',
    # Le royaume des premiers Capétiens : à l'ouest de l'Escaut, de la Meuse, de la Saône et du Rhône.
    'royaume': 'FRM -@corse -@lorraine -@alsace -@comte -01 -69 -42 -07 -38 -26 -@savoie -05 -04 -06 -13 -83 -84 BEL.VWV BEL.VOV ESP.GI ESP.B',
    'arles': '@comte 01 69 42 07 38 26 @savoie 05 04 06 13 83 84',
    'rivegauche': 'DEU.NWe DEU.RPe DEU.SL',
    'hollandesud': 'NLD.LI NLD.NB NLD.ZE',
    'suisseouest': 'CHE.GE CHE.VD CHE.VS CHE.NE CHE.FR CHE.JU',
    'angleterre': 'GBR:y<54.95&x>-5.8',
    # Le monde
    'egypte': 'EGY -EGY.MT -EGY.WAD -EGY.BA -EGY.JS -EGY.SIN',
    'levant': 'SYR LBN ISR PSX JOR',
    'chinedesqin': 'CHN.HA CHN.HE CHN.SD CHN.SX CHN.SN CHN.HB CHN.AH CHN.JS CHN.SH CHN.ZJ CHN.HN CHN.SC CHN.CQ CHN.NX CHN.JX CHN.LN CHN.BJ CHN.TJ CHN.GD CHN.GX',
    'chineming': '@chinedesqin CHN.FJ CHN.GZ CHN.YN CHN.GS CHN.HI',
    'urss': 'RUS UKR BLR EST LVA LTU MDA GEO ARM AZE KAZ KAB UZB TKM KGZ TJK',
    'balkans': 'GRC BGR MKD ALB KOS SRB MNE BIH',
    'amcentrale': 'GTM BLZ HND SLV NIC CRI',
    'ouestusa': 'USA.CA USA.NV USA.UT USA.AZ USA.NM USA.TX USA.CO',
    'aof': 'SEN MRT MLI GIN CIV BFA BEN NER', 'aef': 'TCD CAF COG GAB',
    'indochine': 'VNM LAO KHM',
    'romains': 'ITA SMR VAT FRM MCO ESP AND GIB PRT BEL LUX CHE LIE @hollandesud @rivegauche DEU.BW DEU.BYs AUT SVN HRV @balkans ROU:x<25.2 HUN:x<19 TUR CYP CYN @levant EGY -EGY.MT -EGY.WAD LBY:y>30.3 TUN DZA:y>34.6 MAR:y>33 GBR:y<55 MLT ARM IRQ:y>30.5&x>40',
}

FRANCE = {
    '-52': {
        'province': '83 13 84 26 38 @savoie 07 30 34 11 66 31 81 09',
        'rome': 'ITA SMR VAT @corse ESP:y<42.2 PRT HRV:x<16.5&y<45.5',
        'alpes': '06 04 05',
        'gaule': 'FRM BEL LUX @rivegauche @hollandesud CHE:x<9',
    },
    '150': {
        'gaules': 'FRM -@corse -06e BEL LUX @rivegauche @hollandesud @suisseouest MCO',
        'rome': '@romains @corse 06e CHE',
        'germains': 'NLD DEU DNK',
    },
    '511': {
        'bretons': '22 29 56',
        'burgondes': '21 71 25 39 70 01 69 42 38 26 @savoie 05 84 58 @suisseouest',
        'ostrogoths': '13 83 06 04 ITA SMR VAT SVN HRV BIH CHE.TI MCO',
        'wisigoths': '11 66 34 30 ESP AND PRT:y<41 -ESP:x<-7&y>41.8',
        'francs': 'FRM -@corse BEL LUX @rivegauche @hollandesud DEU.BW DEU.NWw DEU.HE DEU.RPw CHE:y>46.9',
    },
    '800': {
        'bretons': '22 29 56',
        'charlemagne': 'FRM BEL LUX NLD CHE LIE DEU -DEU.MV -DEU.BB -DEU.BE -DEU.SN -DEU.SH -DEU.ST AUT ITA:y>41.9&x<14.1 ITA.TS ITA.GO ITA.UD ITA.PN -ITA.VE -ITA.CH -ITA.PE SVN HRV.18 SMR VAT ESP.GI MCO',
        'byzance': 'ITA.VE ITA.RC ITA.LE ITA.NA ITA.AG ITA.CL ITA.CT ITA.EN ITA.ME ITA.PA ITA.RG ITA.SR ITA.TP ITA:x<10&y<41.5',
        'cordoue': 'ESP:y<41.9 ESP.B ESP.HU ESP.L ESP.LO PRT:y<41.2 AND',
    },
    '843': {
        'bretons': '22 29 56',
        'ouest': '@royaume AND',
        'milieu': 'FRM BEL LUX NLD DEU.NWe DEU.RPn DEU.SL @suisseouest CHE.BE CHE.SO CHE.BL CHE.BS CHE.TI ITA:y>41.9&x<14.1 ITA.TS ITA.GO ITA.UD ITA.PN -ITA.VE -ITA.CH -ITA.PE SMR VAT MCO',
        'est': 'DEU -DEU.MV -DEU.BB -DEU.BE -DEU.SN -DEU.SH -DEU.ST CHE LIE AUT SVN',
    },
    '987': {
        'domaine': '75 92 93 94 95 91 45 60',
        'royaume': '@royaume',
        'arles': '@arles -@alsace @suisseouest MCO',
        'empire': 'FRM -@corse BEL LUX NLD DEU -DEU.MV -DEU.SH -DEU.BB -DEU.SN CHE LIE AUT SVN CZE ITA:y>42.1&x<14.1&x>7 ITA.TS ITA.GO ITA.UD ITA.PN -ITA.VE SMR',
    },
    '1180': {
        'domaine': '75 92 93 94 91 95 78 45 60 18',
        'plantagenet': '@normandie 72 53 49 37 @bretagne 33 40 64 32 47 24 17 16 79 85 87 86 23 19 46 82 @angleterre GBR:x>-5.3&y<53.4',
        'royaume': '@royaume 42',
        'empire': 'FRM -@corse BEL LUX NLD DEU CHE LIE AUT SVN CZE ITA:y>42.1&x<14.1&x>7 ITA.TS ITA.GO ITA.UD ITA.PN -ITA.VE SMR MCO',
    },
    '1223': {
        '+': '62 80 02 @normandie 72 53 49 37 63',
        'domaine': '75 92 93 94 91 95 78 45 60 18 62 80 02 @normandie 72 53 49 37 63',
        'plantagenet': '33 40 64 32 47 24 17 16 79 85 87 86 @angleterre GBR:x>-5.3&y<53.4',
        'royaume': '@royaume 42',
        'empire': 'FRM -@corse BEL LUX NLD DEU CHE LIE AUT SVN CZE ITA:y>42.1&x<14.1&x>7 ITA.TS ITA.GO ITA.UD ITA.PN -ITA.VE SMR MCO',
    },
    '1429': {
        'bretagne': '@bretagne',
        'anglais': '@normandie @idf 60 28 72 33 40 64w @angleterre GBR:x>-5.3&y<53.4',
        'bourgogne': '21 71 58 89 80 62 59 02 08 51 10 52 BEL.VWV BEL.VOV BEL.WHT BEL.WNA 25 39 70',
        'charles': 'FRM -@corse -@lorraine -@alsace -90 -01 -@savoie -06 -04 -13 -83 -84 -66',
    },
    '1532': {
        '+': '@bretagne',
        'france': '@f1532',
        'quint': 'ESP -AND BEL LUX NLD 62 59 25 39 70 66 ITA:y<41.9 ITA.IS ITA.CH ITA.PE ITA.TE ITA.AQ AUT SVN',
        'savoie': '01 @savoie @nice ITA.TO ITA.CN ITA.AO ITA.VC ITA.BI',
        'angleterre': '@angleterre GBR:x>-5.3&y<53.4',
        'empire': 'DEU CZE @alsace 90 @lorraine',
    },
    '1610': {
        '+': '01 64e',
        'france': '@f1610',
        'espagne': 'ESP PRT BEL LUX 62 59 25 39 70 66 ITA:y<41.9 ITA.IS ITA.CH ITA.PE ITA.TE ITA.AQ ITA.MI ITA.PV ITA.CO ITA.CR ITA.LO ITA.VA ITA.LC ITA.MB',
        'savoie': '@savoie @nice ITA.TO ITA.CN ITA.AO ITA.VC ITA.BI',
        'empire': 'DEU CZE AUT SVN @alsace 90 @lorraine',
    },
    '1715': {
        '+': '62 59 66 @comte @alsace',
        'france': '@f1715',
        'espagne': 'ESP',
        'savoie': '@savoie @nice ITA.TO ITA.CN ITA.AO ITA.VC ITA.BI ITA.AT ITA.AL',
        'empire': 'DEU CZE AUT SVN BEL LUX @lorraine',
    },
    '1768': {
        '+': '@lorraine @corse', '_corse': '@corse',
        'france': '@f1768',
        'savoie': '@savoie @nice ITA.TO ITA.CN ITA.AO ITA.VC ITA.BI ITA.AT ITA.AL ITA:x<10&y<41.5',
        'espagne': 'ESP',
        'empire': 'DEU CZE AUT SVN BEL LUX',
    },
    '1791': {'+': '84', 'france': '@f1791'},
    '1812': {
        '+': '@savoie @nice BEL LUX NLD @rivegauche DEU.HB DEU.HH DEU.NI:x<10.2 CHE.GE CHE.VS ITA.TO ITA.CN ITA.AO ITA.VC ITA.BI ITA.AT ITA.AL ITA.GE ITA.SV ITA.IM ITA.SP ITA.PR ITA.PC ITA.LI ITA.PI ITA.FI ITA.PO ITA.PT ITA.SI ITA.AR ITA.GR ITA.PG ITA.TR ITA.VT ITA.RI ITA.RM ITA.LT ITA.FR SVN HRV:y<45.7&x<16.5 MCO VAT',
        'france': '@f1791 @savoie @nice BEL LUX NLD @rivegauche DEU.HB DEU.HH DEU.NI:x<10.2 CHE.GE CHE.VS ITA.TO ITA.CN ITA.AO ITA.VC ITA.BI ITA.AT ITA.AL ITA.GE ITA.SV ITA.IM ITA.SP ITA.PR ITA.PC ITA.LI ITA.PI ITA.FI ITA.PO ITA.PT ITA.SI ITA.AR ITA.GR ITA.PG ITA.TR ITA.VT ITA.RI ITA.RM ITA.LT ITA.FR SVN HRV:y<45.7&x<16.5 MCO VAT',
        'allies': 'ESP CHE LIE DEU -DEU.SH -DEU.BB -DEU.BE -DEU.MV POL:x>19&y>51 ITA SMR -ITA:x<10&y<41.5 -ITA:y<38.3 DNK',
    },
    '1815': {
        '-': '@savoie @nice',
        'france': '@f1791',
    },
    '1860': {'+': '@savoie @nice', 'france': '@f1860', 'italie': 'ITA SMR -ITA.RM -ITA.VT -ITA.LT -ITA.FR -ITA.VE -ITA.PD -ITA.TV -ITA.VI -ITA.VR -ITA.RO -ITA.BL -ITA.UD -ITA.PN -ITA.GO -ITA.TS -ITA.TN -ITA.BZ'},
    '1871': {'-': '67 68 57', 'france': '@f1871', 'allemagne': '67 68 57 DEU -DEU.SH DEU.SH POL:x<17.8 POL.PM POL.WN'},
    '1918': {'+': '67 68 57', 'france': 'FRM'},
    '1940': {
        'annexe': '67 68 57',
        'libre': '01 03 04 05 06 07 09 11 12 13 15 19 23 24 26 30 31 32 34 36 38 42 43 46 47 48 63 64e 65 66 69 @savoie 81 82 83 84 87 @corse',
        'occupee': 'FRM',
        'royaumeuni': 'GBR',
    },
    '1945': {'france': 'FRM'},
    '1957': {'france': 'FRM', 'six': 'DEU -DEU.BB -DEU.BE -DEU.MV -DEU.SN -DEU.ST -DEU.TH ITA BEL NLD LUX'},
}

COLONIES_1930 = {
    'france': 'FRA', 'algerie': 'DZA', 'maghreb': 'MAR TUN', 'aof': '@aof TGO', 'aef': '@aef CMR',
    'madagascar': 'MDG COM', 'indochine': '@indochine', 'levant': 'SYR LBN', 'autres': 'NCL PYF WLF DJI VUT',
}
MONDE = {
    'f1930': COLONIES_1930,
    'f1962': {'france': 'FRA NCL PYF WLF ATF SPM MAF BLM', 'independants': 'DZA MAR TUN @aof TGO @aef CMR MDG @indochine SYR LBN'},
    'f2026': {'france': 'FRA NCL PYF WLF ATF SPM MAF BLM'},
    '-3000': {'egypte': '@egypte', 'sumer': 'IRQ:y<32.7 KWT'},
    '-2500': {
        'egypte': '@egypte', 'sumer': 'IRQ:y<34&x>43.5 KWT',
        'indus': 'PAK.SD PAK.PB PAK.IS IND.GJ IND.PB IND.HR IND.CH IND.DH',
        'caral': 'PER.LIM PER.ANC PER.CAL',
    },
    '-1250': {
        'egypte': '@egypte ISR PSX LBN SDN.NO SDN.NR', 'hittites': 'TUR:x>30&x<39.5 SYR:y>34.8',
        'myceniens': 'GRC', 'babylone': 'IRQ:y<34&x>43', 'assyrie': 'IRQ:y>34',
        'shang': 'CHN.HA CHN.HE CHN.SD CHN.SX CHN.BJ CHN.TJ', 'olmeques': 'MEX.VER MEX.TAB',
    },
    '-450': {
        'grecs': 'GRC ITA.SR ITA.CT ITA.ME ITA.RG ITA.TA ITA.RC ITA.KR', 'perse': 'IRN IRQ TUR @levant @egypte EGY.SIN EGY.JS AFG TKM UZB:y<42 TJK PAK:x<72 ARM AZE CYP CYN KWT',
        'carthage': 'TUN:y>33.5 ITA.TP ITA.PA ITA:x<10&y<41.5', 'celtes': '51 08 10 52 21 71 55 54 57 88 67 68 70 25 39 90 DEU.BW DEU.BYs DEU.BYn DEU.RPe DEU.RPw DEU.RPn DEU.SL CHE AUT.4 AUT.5 AUT.7 CZE',
        'chine': 'CHN.HA CHN.HE CHN.SD CHN.SX CHN.SN CHN.HB CHN.AH CHN.JS CHN.SH CHN.BJ CHN.TJ CHN.HN',
        'inde': 'IND.UP IND.BR IND.JH IND.MP IND.DL IND.HR NPL', 'koush': 'SDN.NO SDN.NR SDN.KH SDN.GZ',
    },
    '-323': {
        'alexandre': 'GRC MKD ALB:y<41 BGR TUR @levant @egypte EGY.SIN IRQ KWT IRN AFG PAK TKM UZB:y<42 TJK CYP CYN',
        'rome': 'ITA.RM ITA.LT ITA.CE ITA.NA ITA.FR VAT', 'carthage': 'TUN:y>33.5 ITA.TP ITA.PA ITA.AG ITA:x<10&y<41.5 DZA:y>36&x>4',
        'chine': 'CHN.HA CHN.HE CHN.SD CHN.SX CHN.SN CHN.HB CHN.AH CHN.JS CHN.SH CHN.BJ CHN.TJ CHN.HN CHN.SC CHN.CQ CHN.JX CHN.LN',
        'inde': 'IND.UP IND.BR IND.JH IND.MP IND.DL IND.HR IND.WB IND.OR IND.CT NPL BGD',
        'koush': 'SDN.NO SDN.NR SDN.KH SDN.GZ',
    },
    '-221': {
        'chine': '@chinedesqin', 'maurya': 'IND -IND.TN -IND.KL -IND.PY -IND.AR -IND.NL -IND.MN -IND.MZ -IND.TR -IND.ML -IND.AS -IND.AN -IND.LD -IND.LA -IND.SK KAS PAK AFG BGD NPL',
        'rome': 'ITA:y<44.4 @corse SMR VAT -ITA:y>44.2&x>9.5', 'carthage': 'TUN:y>33.5 DZA:y>35 MAR:y>34.5 LBY:y>31.5&x<16 ESP:y<39.6 -ESP:x<-7',
        'seleucides': 'SYR IRQ KWT IRN TUR:x>30&y<38.2 TUR:x>36&y<39 ARM', 'lagides': '@egypte EGY.SIN EGY.JS CYP CYN ISR PSX LBN LBY:x>20&y>31.8 JOR:y>31',
        'koush': 'SDN.NO SDN.NR SDN.KH SDN.GZ',
    },
    '117': {
        'rome': '@romains', 'parthes': 'IRN TKM', 'kouchans': 'AFG PAK KAS IND.PB IND.HR IND.DL IND.UP IND.HP IND.CH UZB:y<40.5 TJK',
        'han': '@chineming -CHN.HI VNM:y>17 PRK:y>38&x<126.6', 'teotihuacan': 'MEX.MEX MEX.DIF MEX.HID MEX.TLA MEX.PUE MEX.MOR',
        'axoum': 'ETH.TI ERI', 'nazca': 'PER.ICA PER.AYA', 'koush': 'SDN.NO SDN.NR SDN.KH SDN.GZ',
    },
    '476': {
        'byzance': 'GRC BGR MKD ALB KOS SRB:y<44.5 MNE BIH:x>18.5 ROU.CT ROU.TL TUR CYP CYN @levant @egypte EGY.SIN EGY.JS EGY.MT LBY:x>20&y>31.5',
        'odoacre': 'ITA:y>41.5|x>10.5 SMR VAT SVN', 'wisigoths': 'ESP AND -ESP:x<-7&y>41.8 PRT:y<41 17 16 79 86 85 87 23 63 15 43 48 19 24 33 40 64 65 32 31 09 11 66 34 30 81 82 46 47 12 13 83 04 06 18 36 37',
        'vandales': 'TUN DZA:y>35&x>4 @corse ITA:x<10&y<41.5 LBY:y>31.5&x<16 ESP.PM', 'sassanides': 'IRN IRQ KWT BHR QAT ARE ARM AZE TKM GEO:x>43 AFG:x<65',
        'gupta': 'IND.UP IND.BR IND.JH IND.MP IND.DL IND.HR IND.WB IND.RJ IND.GJ IND.PB IND.CH IND.UT IND.OR IND.CT BGD NPL', 'wei': 'CHN.HE CHN.SX CHN.SN CHN.GS CHN.NX CHN.LN CHN.BJ CHN.TJ CHN.SD CHN.HA',
        'chinesud': '@chineming VNM:y>17', 'teotihuacan': 'MEX.MEX MEX.DIF MEX.HID MEX.TLA MEX.PUE MEX.MOR MEX.QUE', 'mayas': 'GTM BLZ MEX.YUC MEX.CAM MEX.ROO MEX.CHP HND:x<-88', 'axoum': 'ETH.TI ERI ETH.AM DJI',
    },
    '800': {
        'charlemagne': 'FRM -22 -29 -56 BEL LUX NLD CHE LIE DEU -DEU.MV -DEU.BB -DEU.BE -DEU.SN -DEU.SH -DEU.ST AUT ITA:y>41.9&x<14.1 ITA.TS ITA.GO ITA.UD ITA.PN -ITA.VE -ITA.CH -ITA.PE SVN SMR VAT MCO',
        'byzance': 'TUR:x<38.5 GRC ALB ITA.RC ITA.LE ITA.NA ITA.AG ITA.CL ITA.CT ITA.EN ITA.ME ITA.PA ITA.RG ITA.SR ITA.TP ITA:x<10&y<41.5 BGR:y<42.2 CYP CYN',
        'cordoue': 'ESP:y<41.9 -ESP.TF -ESP.GC ESP.B ESP.L ESP.HU PRT:y<41.2', 'abbassides': 'SAU YEM OMN ARE QAT BHR KWT IRQ @levant EGY LBY:y>28 TUN IRN AFG TKM UZB:y<42 TJK PAK.SD PAK.BA ARM AZE GEO TUR DZA:y>34&x>5',
        'tang': '@chineming', 'tibet': 'CHN.XZ CHN.QH CHN.XJ', 'mayas': 'GTM BLZ MEX.YUC MEX.CAM MEX.ROO MEX.CHP HND:x<-88', 'ghana': 'MRT:y<18.5&x>-13 MLI:y<15.5&x<-5&y>13',
        'vikings': 'NOR SWE:y<61 DNK', 'japon': 'JPN:y<41', 'khmers': 'KHM',
    },
    '1279': {
        'mongols': 'CHN MNG KOR PRK KAZ KAB UZB TKM KGZ TJK IRN IRQ KWT AFG AZE ARM GEO UKR:x>30 MDA PAK:y>31|x<67 RUS:y<57.5&x<130&x>39 RUS.KDA RUS.ROS UKR.43 UKR.40 TUR:x>30&y>36.5 KAS:x>70',
        'mamelouks': 'EGY @levant SAU.02 SAU.03 SAU.07', 'delhi': 'IND.PB IND.HR IND.DL IND.UP IND.BR IND.RJ IND.MP IND.CH IND.WB BGD IND.UT IND.JH PAK', 'mali': 'MLI:y<17.5&x<-3 SEN GMB GIN MRT:y<17 GNB',
        'france': '@royaume 42 -ESP', 'khmers': 'KHM LAO:y<18 THA:x>101', 'japon': 'JPN:y<41', 'mayas': 'GTM BLZ MEX.YUC MEX.CAM MEX.ROO MEX.CHP',
    },
    '1324': {
        'mali': 'MLI SEN GMB GIN MRT:y<18.5 GNB NER.6 -MLI.8', 'mamelouks': 'EGY @levant SAU.02 SAU.03 SAU.07',
        'yuan': 'CHN -CHN.XJ MNG KOR PRK', 'horde': 'KAZ:x<70 RUS:y<57.5&x<72&x>39 RUS.KDA RUS.ROS UKR.43 UKR:x>30 MDA', 'ilkhans': 'IRN IRQ KWT AZE ARM GEO AFG:x<65 TUR:x>32 TKM:x<59', 'delhi': 'IND -IND.TN -IND.KL -IND.PY -IND.AR -IND.NL -IND.MN -IND.MZ -IND.TR -IND.ML -IND.AS -IND.AN -IND.LD -IND.LA -IND.SK -IND.OR -IND.JK -IND.HP -IND.CT PAK BGD',
        'ethiopie': 'ETH.AM ETH.TI ERI', 'france': '@royaume 42 69 07 -ESP',
    },
    '1492': {
        'azteques': 'MEX.MEX MEX.DIF MEX.HID MEX.PUE MEX.MOR MEX.GRO MEX.OAX MEX.VER MEX.QUE', 'mayas': 'MEX.YUC MEX.CAM MEX.ROO GTM BLZ',
        'incas': 'PER -PER.LOR -PER.UCA -PER.MDD ECU -ECU.E -ECU.U -ECU.D -ECU.Y -ECU.W BOL.L BOL.O BOL.P BOL.C BOL.T BOL.H CHL:y>-34.6 ARG.A ARG.Y ARG.K ARG.F ARG.J ARG.T',
        'songhai': 'MLI:x>-9 NER.6 NER.3 BEN:y>11', 'ottomans': 'TUR:x<38 GRC BGR MKD ALB SRB BIH KOS ROU.CT ROU.TL', 'mamelouks': 'EGY @levant SAU.02 SAU.03 SAU.07 TUR:x>38&y<38',
        'ming': '@chineming', 'espagne': 'ESP ITA:x<10&y<41.5 ITA.AG ITA.CL ITA.CT ITA.EN ITA.ME ITA.PA ITA.RG ITA.SR ITA.TP', 'portugal': 'PRT CPV STP', 'france': '@f1532', 'moscou': 'RUS:y>54.5&x<62 -RUS.KGD -RUS.SMO -RUS.BRY -RUS.TA -RUS.BA -RUS.UD -RUS.CU -RUS.ME -RUS.ULY -RUS.CHE -RUS.SVE',
        'ethiopie': 'ETH.AM ETH.TI ERI',
    },
    '1522': {
        'espagne': 'ESP ITA:y<41.5 CUB DOM HTI JAM PRI PAN MEX.MEX MEX.DIF MEX.HID MEX.PUE MEX.MOR MEX.GRO MEX.VER MEX.QUE MEX.TLA MEX.OAX', 'portugal': 'PRT CPV STP IND.GA',
        'incas': 'PER -PER.LOR -PER.UCA -PER.MDD ECU -ECU.E -ECU.U -ECU.D -ECU.Y -ECU.W BOL.L BOL.O BOL.P BOL.C BOL.T BOL.H CHL:y>-34.6 ARG.A ARG.Y ARG.K ARG.F ARG.J ARG.T',
        'ottomans': 'TUR GRC BGR MKD ALB SRB BIH KOS ROU.CT ROU.TL EGY @levant SAU.02 SAU.03 SAU.07', 'safavides': 'IRN IRQ AZE ARM', 'ming': '@chineming', 'france': '@f1532', 'songhai': 'MLI:x>-9 NER.6 NER.3 NER.5 BEN:y>11 NGA:y>11.5&x<9',
        'moscou': 'RUS:y>52&x<62 -RUS.KGD -RUS.TA -RUS.BA -RUS.UD -RUS.CU -RUS.ME -RUS.ULY -RUS.CHE -RUS.SVE -RUS.SAM -RUS.SAR -RUS.PNZ -RUS.ORE',
    },
    '1600': {
        'espagne': 'ESP BEL ITA:y<41.9&x>10 ITA:x<10&y<41.5 ITA.MI ITA.PV ITA.CR CUB DOM HTI JAM PRI MEX -MEX.BCN -MEX.BCS -MEX.SON -MEX.TAM PAN @amcentrale COL:x<-73.5 VEN:y>7.5 ECU -ECU.D -ECU.Y -ECU.U PER -PER.LOR -PER.UCA -PER.MDD BOL.L BOL.O BOL.P BOL.C BOL.T BOL.H CHL:y>-37 PRY ARG:y>-35&x<-62.5 ARG.S ARG.C ARG.G PHL:y>9 PRT BRA.RN BRA.PB BRA.PE BRA.AL BRA.SE BRA.BA BRA.ES BRA.RJ BRA.SP CPV STP AGO.LUA AGO.BGO IND.GA LKA',
        'ottomans': 'TUR @balkans ROU MDA HUN EGY @levant IRQ KWT SAU.02 SAU.03 SAU.07 LBY:y>30 TUN DZA:y>34 YEM:x<46 GEO ARM UKR.43', 'safavides': 'IRN AFG:x<63 TKM:y<38.5', 'moghols': 'PAK IND.PB IND.HR IND.DL IND.UP IND.BR IND.RJ IND.GJ IND.MP IND.CH IND.WB IND.UT IND.HP IND.JH IND.JK KAS BGD AFG:x>65',
        'ming': '@chineming', 'russie': 'RUS:x<75&y>46.5&y<64 RUS:x<62&y>60 RUS.AST -RUS.KGD -RUS.SMO -RUS.ROS', 'japon': 'JPN:y<41', 'france': '@f1610', 'angleterre': '@angleterre GBR:x>-5.3&y<53.4', 'maroc': 'MAR',
        'ethiopie': 'ETH.AM ETH.TI',
    },
    '1776': {
        'etatsunis': 'USA.MA USA.NH USA.ME USA.RI USA.CT USA.NY USA.NJ USA.PA USA.DE USA.MD USA.VA USA.WV USA.DC USA.NC USA.SC USA.GA',
        'britannique': 'GBR IRL IMN CAN.QC CAN.ON CAN.NB CAN.NS CAN.PE CAN.NL CAN.MB USA:x>-90.8&y<50 JAM BHS IND.WB IND.BR BGD USA.FL',
        'espagne': 'ESP MEX @ouestusa USA:x<-90.8&x>-112&y<49.5 PAN @amcentrale COL VEN ECU PER BOL CHL:y>-43 ARG:y>-41 PRY URY CUB DOM PRI PHL',
        'portugal': 'PRT BRA AGO:x<16 MOZ CPV STP GNB', 'france': '@f1768 HTI FRA.GP FRA.MQ', 'russie': 'RUS -RUS.KGD -RUS.KDA -RUS.AMU -RUS.PRI -RUS.YEV -RUS.CE -RUS.IN -RUS.DA -RUS.TY EST LVA UKR:x>31.5&y>48 KAZ:y>51.5',
        'qing': 'CHN MNG TWN RUS.AMU RUS.PRI RUS.YEV RUS.TY', 'ottomans': 'TUR @balkans ROU MDA EGY @levant IRQ KWT SAU.02 SAU.03 LBY:y>30 TUN DZA:y>34 UKR.51', 'japon': 'JPN:y<41',
    },
    '1825': {
        'nouveaux': 'MEX @ouestusa @amcentrale PAN COL VEN ECU PER BOL CHL:y>-43 ARG:y>-41 PRY BRA URY HTI DOM',
        'etatsunis': 'USA -USA.AK -USA.HI -USA.WA -USA.OR -USA.ID', 'britannique': 'GBR IRL IMN CAN JAM BHS GUY ZAF.WC ZAF.EC ZAF.NC IND -IND.PB -IND.JK -IND.LA -IND.HP BGD LKA AUS.NSW AUS.QLD AUS.TAS AUS.VIC',
        'espagne': 'ESP CUB PRI PHL', 'france': 'FRA -@savoie -@nice FRA.GP FRA.MQ FRA.GF FRA.RE SEN.SL', 'russie': 'RUS -RUS.KGD -RUS.AMU -RUS.PRI -RUS.YEV -RUS.TY -RUS.CE EST LVA LTU BLR UKR:x>25.5 MDA POL:x>18&y>50.5 FIN KAZ:y>50 AZE GEO USA.AK', 'qing': 'CHN MNG TWN RUS.AMU RUS.PRI RUS.YEV RUS.TY',
        'ottomans': 'TUR @balkans ROU EGY @levant IRQ KWT SAU.02 SAU.03 LBY:y>29 TUN DZA:y>34 SDN:y>12&x>29',
    },
    '1914': {
        'britannique': 'GBR IRL IMN CAN AUS NZL IND KAS PAK BGD MMR LKA EGY SDN SDS KEN UGA NGA GHA SLE GMB ZAF ZWE ZMB MWI BWA LSO SWZ SOL MYS SGP BRN GUY JAM TTO BHS BLZ CYP CYN YEM:y<17&x>46 PNG.WPD PNG.CPM PNG.GPK PNG.MBA PNG.NPP PNG.SHM FJI SLB KWT ARE QAT BHR OMN',
        'france': 'FRA -67 -68 -57 DZA MAR TUN @aof @aef MDG COM DJI @indochine NCL PYF',
        'allemagne': 'DEU 67 68 57 POL:x<18.3&y>50.4 POL.WN POL.PM TZA RWA BDI CMR TGO NAM PNG RUS.KGD',
        'russie': 'RUS -RUS.KGD UKR -UKR.21 -UKR.77 -UKR.26 -UKR.46 -UKR.61 BLR EST LVA LTU FIN MDA GEO ARM AZE KAZ KAB UZB TKM KGZ TJK POL:x>18.3&y>50.9',
        'autriche': 'AUT HUN CZE SVK SVN HRV BIH ROU:x>21&x<26&y>45.6 ROU.AR ROU.TM ROU.CS UKR ITA.TN ITA.BZ ITA.TS ITA.GO POL SRB:y>45',
        'ottomans': 'TUR @levant IRQ SAU.02 SAU.03 SAU.07 YEM', 'belgique': 'BEL COD', 'portugal': 'PRT AGO MOZ GNB CPV STP TLS', 'italie': 'ITA SMR LBY ERI SOM', 'paysbas': 'NLD IDN SUR',
        'japon': 'JPN KOR PRK TWN', 'etatsunis': 'USA PHL PRI', 'espagne': 'ESP SAH GNQ',
    },
    '1945': {
        'onu': 'ARG AUS BEL BOL BRA BLR CAN CHL CHN TWN COL CRI CUB CZE SVK DNK DOM ECU EGY SLV ETH FRA GRC GTM HTI HND IND KAS PAK BGD IRN IRQ LBN LBR LUX MEX NLD NZL NIC NOR PAN PRY PER PHL POL RUS EST LVA LTU MDA GEO ARM AZE KAZ KAB UZB TKM KGZ TJK SAU SYR TUR UKR ZAF GBR USA URY VEN SRB KOS HRV SVN BIH MNE MKD',
    },
    '1960': {
        'nouveaux': 'CMR TGO MLI SEN MDG COD SOM SOL BEN NER BFA CIV TCD CAF COG GAB NGA MRT',
        'deja': 'EGY ETH ERI LBR ZAF LBY MAR TUN SDN SDS GHA GIN',
    },
    '1969': {'etatsunis': 'USA', 'urss': '@urss'},
    '1991': {'russie': 'RUS', 'nouveaux': 'UKR BLR EST LVA LTU MDA GEO ARM AZE KAZ KAB UZB TKM KGZ TJK', 'allemagne': 'DEU'},
    '2026': {},
}

# Les villes et lieux montrés sur les cartes (longitude, latitude)
LIEUX_FRANCE = {
    'Alésia': (4.5, 47.54), 'Rome': (12.5, 41.9), 'Marseille': (5.37, 43.3), 'Lyon': (4.83, 45.76), 'Paris': (2.35, 48.86), 'Lutèce': (2.35, 48.86),
    'Reims': (4.03, 49.25), 'Tournai': (3.39, 50.6), 'Aix-la-Chapelle': (6.08, 50.78), 'Verdun': (5.38, 49.16), 'Orléans': (1.91, 47.9), 'Londres': (-.12, 51.5),
    'Bordeaux': (-.58, 44.84), 'Rouen': (1.1, 49.44), 'Domrémy': (5.67, 48.44), 'Chinon': (.24, 47.17), 'Rennes': (-1.68, 48.11), 'Metz': (6.18, 49.12), 'Toul': (5.89, 48.68),
    'Nantes': (-1.55, 47.22), 'Versailles': (2.13, 48.8), 'Strasbourg': (7.75, 48.58), 'Lille': (3.06, 50.63), 'Perpignan': (2.9, 42.7), 'Ajaccio': (8.74, 41.93), 'Nancy': (6.18, 48.69),
    'Avignon': (4.81, 43.95), 'Hambourg': (10, 53.55), 'Bruxelles': (4.35, 50.85), 'Chambéry': (5.92, 45.57), 'Nice': (7.27, 43.7), 'Vichy': (3.43, 46.13), 'Toulouse': (1.44, 43.6),
    'Dijon': (5.04, 47.32), 'Waterloo': (4.4, 50.72), 'Compiègne': (2.83, 49.42), 'Montignac': (1.16, 45.07), 'Pau': (-.37, 43.3), 'Bourg-en-Bresse': (5.23, 46.2), 'Besançon': (6.02, 47.24),
}
LIEUX_MONDE = {
    'Ur': (46.1, 30.96), 'Uruk': (45.64, 31.32), 'Memphis': (31.25, 29.85), 'Gizeh': (31.13, 29.98), 'Mohenjo-daro': (68.14, 27.33), 'Caral': (-77.52, -10.89), 'Stonehenge': (-1.83, 51.18),
    'Abou Simbel': (31.63, 22.34), 'Babylone': (44.42, 32.54), 'Athènes': (23.73, 37.98), 'Rome': (12.5, 41.9), 'Carthage': (10.32, 36.85), 'Marseille': (5.37, 43.3), 'Persépolis': (52.89, 29.93),
    'Alexandrie': (29.9, 31.2), 'Xi’an': (108.94, 34.34), 'Pataliputra': (85.1, 25.6), 'Teotihuacan': (-98.84, 19.69), 'Luoyang': (112.45, 34.62), 'Constantinople': (28.98, 41.01), 'Ravenne': (12.2, 44.42),
    'Tikal': (-89.62, 17.22), 'Bagdad': (44.4, 33.3), 'Aix-la-Chapelle': (6.08, 50.78), 'Cordoue': (-4.78, 37.89), 'Kyoto': (135.77, 35.01), 'Pékin': (116.4, 39.9), 'Venise': (12.33, 45.44), 'Karakorum': (102.83, 47.2),
    'Le Caire': (31.24, 30.04), 'La Mecque': (39.83, 21.42), 'Tombouctou': (-3, 16.77), 'Tenochtitlan': (-99.13, 19.43), 'Cuzco': (-71.97, -13.53), 'Séville': (-5.99, 37.39), 'Palos': (-6.9, 37.2),
    'Delhi': (77.2, 28.6), 'Agra': (78, 27.2), 'Edo (Tokyo)': (139.7, 35.7), 'Philadelphie': (-75.16, 39.95), 'Boston': (-71.06, 42.36), 'Caracas': (-66.9, 10.5), 'Sarajevo': (18.41, 43.86), 'Paris': (2.35, 48.86),
    'San Francisco': (-122.42, 37.77), 'New York': (-74, 40.7), 'Dakar': (-17.45, 14.7), 'Cap Canaveral': (-80.6, 28.4), 'Berlin': (13.4, 52.52), 'Moscou': (37.6, 55.75),
    'Guadeloupe': (-61.5, 16.2), 'Martinique': (-61, 14.65), 'Guyane': (-53.1, 4), 'La Réunion': (55.5, -21.1), 'Mayotte': (45.15, -12.8), 'Nouvelle-Calédonie': (165.5, -21.3), 'Polynésie française': (-149.5, -17.6),
    'Saint-Pierre-et-Miquelon': (-56.3, 46.9), 'Wallis-et-Futuna': (-176.2, -13.3), 'Terres australes': (69.5, -49.3), 'Alger': (3.05, 36.75), 'Hanoï': (105.85, 21.03), 'Tananarive': (47.5, -18.9),
    'Hiroshima': (132.45, 34.4), 'Niani': (-8.4, 11.4), 'Bucéphalie': (73.7, 32.7), 'Mactan': (123.96, 10.3),
}
ROUTES = {
    'colomb': [(-6.9, 37.2), (-12, 32), (-17.1, 28.1), (-30, 27.5), (-50, 26.5), (-65, 25), (-74.5, 24)],
    'magellan': [(-6.4, 36.8), (-17, 28), (-20, 12), (-30, -2), (-37, -14), (-43.2, -23.5), (-55, -36), (-64, -45), (-67, -52), (-74, -53), (-76, -45), (-80, -30), (-105, -18), (-140, -12), (-167, 0)],
    'magellan2': [(188, 5), (165, 12), (144.8, 13.4), (130, 11), (123.96, 10.3)],
    'elcano': [(123.96, 10.3), (118, 7), (127.4, .7), (125, -9), (110, -20), (80, -37), (50, -40), (25, -37), (17, -35), (8, -20), (-10, 2), (-24.5, 15), (-22, 28), (-12, 36), (-6.4, 36.8)],
    'mansa': [(-8.4, 11.4), (-3, 16.8), (-2, 23), (3, 28), (13, 30), (24, 30), (31.2, 30), (34, 28), (39.8, 21.4)],
    'soie': [(108.9, 34.3), (94.7, 40.1), (76, 39.5), (62, 37.7), (51.4, 35.7), (44.6, 33.1), (36.2, 36.2)],
}
