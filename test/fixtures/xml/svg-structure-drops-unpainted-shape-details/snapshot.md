## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,58|50,51|58,59]" attr[60,76|78,79|77,78|79,80]" attr[81,98|100,101|99,100|101,102]" attr[103,117|119,124|118,119|124,125]" attr[126,141|143,148|142,143|148,149]" attr[150,167|169,170|168,169|170,171]" attr[172,186|188,190|187,188|190,191]" attr[192,204|206,207|205,206|207,208]" open[42,210|43,47|208,209]/ text[210,212] attr[218,219|221,228|220,221|228,229]" attr[230,236|238,242|237,238|242,243]" attr[244,260|262,263|261,262|263,264]" open[212,266|213,217|264,265]/ text[266,268] attr[274,275|277,284|276,277|284,285]" attr[286,292|294,297|293,294|297,298]" attr[299,315|317,318|316,317|318,319]" open[268,321|269,273|319,320]/ text[321,323] attr[326,332|334,337|333,334|337,338]" open[323,339|324,325] attr[345,346|348,355|347,348|355,356]" attr[357,373|375,376|374,375|376,377]" open[339,379|340,344|377,378]/ attr[385,386|388,395|387,388|395,396]" attr[397,413|415,416|414,415|416,417]" open[379,419|380,384|417,418]/ close[419,423|421,422] text[423,425] attr[431,433|435,439|434,435|439,440]" attr[441,442|444,451|443,444|451,452]" attr[453,469|471,472|470,471|472,473]" open[425,475|426,430|473,474]/ text[475,477] attr[480,482|484,493|483,484|493,494]" open[477,495|478,479] attr[501,502|504,511|503,504|511,512]" attr[513,529|531,532|530,531|532,533]" open[495,535|496,500|533,534]/ attr[541,542|544,551|543,544|551,552]" attr[553,569|571,572|570,571|572,573]" open[535,575|536,540|573,574]/ close[575,579|577,578] text[579,581] attr[584,589|591,610|590,591|610,611]" open[581,612|582,583] attr[618,619|621,628|620,621|628,629]" attr[630,646|648,649|647,648|649,650]" open[612,652|613,617|650,651]/ attr[658,659|661,668|660,661|668,669]" attr[670,686|688,689|687,688|689,690]" open[652,692|653,657|690,691]/ close[692,696|694,695] text[696,698] attr[704,709|711,713|710,711|713,714]" attr[715,721|723,725|722,723|725,726]" attr[727,731|733,737|732,733|737,738]" attr[739,748|750,757|749,750|757,758]" attr[759,771|773,775|772,773|775,776]" open[698,778|699,703|776,777]/ text[778,780] attr[786,791|793,795|792,793|795,796]" attr[797,803|805,807|804,805|807,808]" attr[809,813|815,818|814,815|818,819]" attr[820,829|831,838|830,831|838,839]" attr[840,852|854,856|853,854|856,857]" open[780,859|781,785|857,858]/ text[859,861] attr[864,878|880,883|879,880|883,884]" open[861,885|862,863] attr[891,896|898,900|897,898|900,901]" attr[902,908|910,912|909,910|912,913]" attr[914,918|920,924|919,920|924,925]" attr[926,935|937,944|936,937|944,945]" open[885,947|886,890|945,946]/ attr[953,958|960,961|959,960|961,962]" attr[963,969|971,972|970,971|972,973]" open[947,975|948,952|973,974]/ close[975,979|977,978] text[979,981] attr[984,988|990,994|989,990|994,995]" open[981,996|982,983] attr[1004,1005|1007,1008|1006,1007|1008,1009]" attr[1010,1022|1024,1026|1023,1024|1026,1027]" open[996,1029|997,1003|1027,1028]/ close[1029,1033|1031,1032] text[1033,1035] attr[1041,1057|1059,1060|1058,1059|1060,1061]" open[1035,1062|1036,1040] text[1062,1066] close[1066,1073|1068,1072] text[1073,1075] attr[1081,1082|1084,1091|1083,1084|1091,1092]" attr[1093,1105|1107,1109|1106,1107|1109,1110]" attr[1111,1125|1127,1132|1126,1127|1132,1133]" attr[1134,1139|1141,1151|1140,1141|1151,1152]" open[1075,1154|1076,1080|1152,1153]/ text[1154,1156] attr[1161,1165|1167,1172|1166,1167|1172,1173]" attr[1174,1180|1182,1185|1181,1182|1185,1186]" open[1156,1188|1157,1160|1186,1187]/ text[1188,1190] attr[1195,1199|1201,1211|1200,1201|1211,1212]" attr[1213,1219|1221,1224|1220,1221|1224,1225]" open[1190,1227|1191,1194|1225,1226]/ text[1227,1228] close[1228,1234|1230,1233] text[1234,1235] end=1235
```

## parses: tree

```
Document[0,1235]
  childNodes: Element[0,1234] name="svg" name[1,4] content[40,1228] startTag[0,40] endTag[1228,1234]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,210] name="path" selfClosing name[43,47] content[210,210] startTag[42,210]
      attributes[0]: Attribute[48,59] name="d" value="M0 0h10" name[48,49] value[51,58]
      attributes[1]: Attribute[60,80] name="stroke-dasharray" value="2" name[60,76] value[78,79]
      attributes[2]: Attribute[81,102] name="stroke-dashoffset" value="1" name[81,98] value[100,101]
      attributes[3]: Attribute[103,125] name="stroke-linecap" value="round" name[103,117] value[119,124]
      attributes[4]: Attribute[126,149] name="stroke-linejoin" value="round" name[126,141] value[143,148]
      attributes[5]: Attribute[150,171] name="stroke-miterlimit" value="8" name[150,167] value[169,170]
      attributes[6]: Attribute[172,191] name="stroke-opacity" value=".5" name[172,186] value[188,190]
      attributes[7]: Attribute[192,208] name="stroke-width" value="3" name[192,204] value[206,207]
    childNodes[2]: Text[210,212] value="\n\t"
    childNodes[3]: Element[212,266] name="path" selfClosing name[213,217] content[266,266] startTag[212,266]
      attributes[0]: Attribute[218,229] name="d" value="M0 0h10" name[218,219] value[221,228]
      attributes[1]: Attribute[230,243] name="stroke" value="none" name[230,236] value[238,242]
      attributes[2]: Attribute[244,264] name="stroke-dasharray" value="2" name[244,260] value[262,263]
    childNodes[4]: Text[266,268] value="\n\t"
    childNodes[5]: Element[268,321] name="path" selfClosing name[269,273] content[321,321] startTag[268,321]
      attributes[0]: Attribute[274,285] name="d" value="M0 0h10" name[274,275] value[277,284]
      attributes[1]: Attribute[286,298] name="stroke" value="red" name[286,292] value[294,297]
      attributes[2]: Attribute[299,319] name="stroke-dasharray" value="2" name[299,315] value[317,318]
    childNodes[6]: Text[321,323] value="\n\t"
    childNodes[7]: Element[323,423] name="g" name[324,325] content[339,419] startTag[323,339] endTag[419,423]
      attributes: Attribute[326,338] name="stroke" value="red" name[326,332] value[334,337]
      childNodes[0]: Element[339,379] name="path" selfClosing name[340,344] content[379,379] startTag[339,379]
        attributes[0]: Attribute[345,356] name="d" value="M0 0h10" name[345,346] value[348,355]
        attributes[1]: Attribute[357,377] name="stroke-dasharray" value="2" name[357,373] value[375,376]
      childNodes[1]: Element[379,419] name="path" selfClosing name[380,384] content[419,419] startTag[379,419]
        attributes[0]: Attribute[385,396] name="d" value="M0 1h10" name[385,386] value[388,395]
        attributes[1]: Attribute[397,417] name="stroke-dasharray" value="2" name[397,413] value[415,416]
    childNodes[8]: Text[423,425] value="\n\t"
    childNodes[9]: Element[425,475] name="path" selfClosing name[426,430] content[475,475] startTag[425,475]
      attributes[0]: Attribute[431,440] name="id" value="lent" name[431,433] value[435,439]
      attributes[1]: Attribute[441,452] name="d" value="M0 0h10" name[441,442] value[444,451]
      attributes[2]: Attribute[453,473] name="stroke-dasharray" value="2" name[453,469] value[471,472]
    childNodes[10]: Text[475,477] value="\n\t"
    childNodes[11]: Element[477,579] name="g" name[478,479] content[495,575] startTag[477,495] endTag[575,579]
      attributes: Attribute[480,494] name="id" value="lentGroup" name[480,482] value[484,493]
      childNodes[0]: Element[495,535] name="path" selfClosing name[496,500] content[535,535] startTag[495,535]
        attributes[0]: Attribute[501,512] name="d" value="M0 0h10" name[501,502] value[504,511]
        attributes[1]: Attribute[513,533] name="stroke-dasharray" value="2" name[513,529] value[531,532]
      childNodes[1]: Element[535,575] name="path" selfClosing name[536,540] content[575,575] startTag[535,575]
        attributes[0]: Attribute[541,552] name="d" value="M0 1h10" name[541,542] value[544,551]
        attributes[1]: Attribute[553,573] name="stroke-dasharray" value="2" name[553,569] value[571,572]
    childNodes[12]: Text[579,581] value="\n\t"
    childNodes[13]: Element[581,696] name="g" name[582,583] content[612,692] startTag[581,612] endTag[692,696]
      attributes: Attribute[584,611] name="style" value="stroke:var(--paint)" name[584,589] value[591,610]
      childNodes[0]: Element[612,652] name="path" selfClosing name[613,617] content[652,652] startTag[612,652]
        attributes[0]: Attribute[618,629] name="d" value="M0 0h10" name[618,619] value[621,628]
        attributes[1]: Attribute[630,650] name="stroke-dasharray" value="2" name[630,646] value[648,649]
      childNodes[1]: Element[652,692] name="path" selfClosing name[653,657] content[692,692] startTag[652,692]
        attributes[0]: Attribute[658,669] name="d" value="M0 1h10" name[658,659] value[661,668]
        attributes[1]: Attribute[670,690] name="stroke-dasharray" value="2" name[670,686] value[688,689]
    childNodes[14]: Text[696,698] value="\n\t"
    childNodes[15]: Element[698,778] name="rect" selfClosing name[699,703] content[778,778] startTag[698,778]
      attributes[0]: Attribute[704,714] name="width" value="10" name[704,709] value[711,713]
      attributes[1]: Attribute[715,726] name="height" value="10" name[715,721] value[723,725]
      attributes[2]: Attribute[727,738] name="fill" value="none" name[727,731] value[733,737]
      attributes[3]: Attribute[739,758] name="fill-rule" value="evenodd" name[739,748] value[750,757]
      attributes[4]: Attribute[759,776] name="fill-opacity" value=".5" name[759,771] value[773,775]
    childNodes[16]: Text[778,780] value="\n\t"
    childNodes[17]: Element[780,859] name="rect" selfClosing name[781,785] content[859,859] startTag[780,859]
      attributes[0]: Attribute[786,796] name="width" value="10" name[786,791] value[793,795]
      attributes[1]: Attribute[797,808] name="height" value="10" name[797,803] value[805,807]
      attributes[2]: Attribute[809,819] name="fill" value="red" name[809,813] value[815,818]
      attributes[3]: Attribute[820,839] name="fill-rule" value="evenodd" name[820,829] value[831,838]
      attributes[4]: Attribute[840,857] name="fill-opacity" value=".5" name[840,852] value[854,856]
    childNodes[18]: Text[859,861] value="\n\t"
    childNodes[19]: Element[861,979] name="g" name[862,863] content[885,975] startTag[861,885] endTag[975,979]
      attributes: Attribute[864,884] name="pointer-events" value="all" name[864,878] value[880,883]
      childNodes[0]: Element[885,947] name="rect" selfClosing name[886,890] content[947,947] startTag[885,947]
        attributes[0]: Attribute[891,901] name="width" value="10" name[891,896] value[898,900]
        attributes[1]: Attribute[902,913] name="height" value="10" name[902,908] value[910,912]
        attributes[2]: Attribute[914,925] name="fill" value="none" name[914,918] value[920,924]
        attributes[3]: Attribute[926,945] name="fill-rule" value="evenodd" name[926,935] value[937,944]
      childNodes[1]: Element[947,975] name="rect" selfClosing name[948,952] content[975,975] startTag[947,975]
        attributes[0]: Attribute[953,962] name="width" value="1" name[953,958] value[960,961]
        attributes[1]: Attribute[963,973] name="height" value="1" name[963,969] value[971,972]
    childNodes[20]: Text[979,981] value="\n\t"
    childNodes[21]: Element[981,1033] name="g" name[982,983] content[996,1029] startTag[981,996] endTag[1029,1033]
      attributes: Attribute[984,995] name="fill" value="none" name[984,988] value[990,994]
      childNodes: Element[996,1029] name="circle" selfClosing name[997,1003] content[1029,1029] startTag[996,1029]
        attributes[0]: Attribute[1004,1009] name="r" value="5" name[1004,1005] value[1007,1008]
        attributes[1]: Attribute[1010,1027] name="fill-opacity" value=".5" name[1010,1022] value[1024,1026]
    childNodes[22]: Text[1033,1035] value="\n\t"
    childNodes[23]: Element[1035,1073] name="text" name[1036,1040] content[1062,1066] startTag[1035,1062] endTag[1066,1073]
      attributes: Attribute[1041,1061] name="stroke-dasharray" value="2" name[1041,1057] value[1059,1060]
      childNodes: Text[1062,1066] value="text"
    childNodes[24]: Text[1073,1075] value="\n\t"
    childNodes[25]: Element[1075,1154] name="path" selfClosing name[1076,1080] content[1154,1154] startTag[1075,1154]
      attributes[0]: Attribute[1081,1092] name="d" value="M0 0h10" name[1081,1082] value[1084,1091]
      attributes[1]: Attribute[1093,1110] name="stroke-width" value="10" name[1093,1105] value[1107,1109]
      attributes[2]: Attribute[1111,1133] name="stroke-linecap" value="round" name[1111,1125] value[1127,1132]
      attributes[3]: Attribute[1134,1152] name="style" value="STROKE:red" name[1134,1139] value[1141,1151]
    childNodes[26]: Text[1154,1156] value="\n\t"
    childNodes[27]: Element[1156,1188] name="use" selfClosing name[1157,1160] content[1188,1188] startTag[1156,1188]
      attributes[0]: Attribute[1161,1173] name="href" value="#lent" name[1161,1165] value[1167,1172]
      attributes[1]: Attribute[1174,1186] name="stroke" value="red" name[1174,1180] value[1182,1185]
    childNodes[28]: Text[1188,1190] value="\n\t"
    childNodes[29]: Element[1190,1227] name="use" selfClosing name[1191,1194] content[1227,1227] startTag[1190,1227]
      attributes[0]: Attribute[1195,1212] name="href" value="#lentGroup" name[1195,1199] value[1201,1211]
      attributes[1]: Attribute[1213,1225] name="stroke" value="red" name[1213,1219] value[1221,1224]
    childNodes[30]: Text[1227,1228] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path
  d="M0 0h10" stroke-dasharray="2" stroke-dashoffset="1" stroke-linecap="round"
  stroke-linejoin="round" stroke-miterlimit="8" stroke-opacity=".5"
  stroke-width="3"
/>
	<path d="M0 0h10" stroke="none" stroke-dasharray="2"/>
	<path d="M0 0h10" stroke="red" stroke-dasharray="2"/>
	<g stroke="red"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<path id="lent" d="M0 0h10" stroke-dasharray="2"/>
	<g id="lentGroup"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<g style="stroke:var(--paint)"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<rect width="10" height="10" fill="none" fill-rule="evenodd" fill-opacity=".5"/>
	<rect width="10" height="10" fill="red" fill-rule="evenodd" fill-opacity=".5"/>
	<g pointer-events="all"><rect width="10" height="10" fill="none" fill-rule="evenodd"/><rect width="1" height="1"/></g>
	<g fill="none"><circle r="5" fill-opacity=".5"/></g>
	<text stroke-dasharray="2">text</text>
	<path d="M0 0h10" stroke-width="10" stroke-linecap="round" style="STROKE:red"/>
	<use href="#lent" stroke="red"/>
	<use href="#lentGroup" stroke="red"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h10" stroke-width="3"/><path d="M0 0h10"/><path d="M0 0h10" stroke-dasharray="2" stroke="red"/><g stroke="red"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g><path d="M0 0h10" stroke-dasharray="2" id="lent"/><g id="lentGroup"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g><g style="stroke:var(--paint)"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g><rect fill="none" height="10" width="10"/><rect fill="red" height="10" width="10" fill-rule="evenodd" fill-opacity=".5"/><g pointer-events="all"><rect fill="none" height="10" width="10" fill-rule="evenodd"/><rect height="1" width="1"/></g><circle fill="none" r="5"/><text stroke-dasharray="2">text</text><path d="M0 0h10" stroke-width="10" style="STROKE:red" stroke-linecap="round"/><use stroke="red" href="#lent"/><use stroke="red" href="#lentGroup"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M0 0h10" stroke-dasharray="2" stroke-dashoffset="1" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="8" stroke-opacity=".5" stroke-width="3"/>
	<path d="M0 0h10" stroke="none" stroke-dasharray="2"/>
	<path d="M0 0h10" stroke="red" stroke-dasharray="2"/>
	<g stroke="red"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<path id="lent" d="M0 0h10" stroke-dasharray="2"/>
	<g id="lentGroup"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<g style="stroke:var(--paint)"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<rect width="10" height="10" fill="none" fill-rule="evenodd" fill-opacity=".5"/>
	<rect width="10" height="10" fill="red" fill-rule="evenodd" fill-opacity=".5"/>
	<g pointer-events="all"><rect width="10" height="10" fill="none" fill-rule="evenodd"/><rect width="1" height="1"/></g>
	<g fill="none"><circle r="5" fill-opacity=".5"/></g>
	<text stroke-dasharray="2">text</text>
	<path d="M0 0h10" stroke-width="10" stroke-linecap="round" style="STROKE:red"/>
	<use href="#lent" stroke="red"/>
	<use href="#lentGroup" stroke="red"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M0 0h10" stroke-dasharray="2" stroke-dashoffset="1" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="8" stroke-opacity=".5" stroke-width="3"/>
	<path d="M0 0h10" stroke="none" stroke-dasharray="2"/>
	<path d="M0 0h10" stroke="red" stroke-dasharray="2"/>
	<g stroke="red"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<path id="lent" d="M0 0h10" stroke-dasharray="2"/>
	<g id="lentGroup"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<g style="stroke:var(--paint)"><path d="M0 0h10" stroke-dasharray="2"/><path d="M0 1h10" stroke-dasharray="2"/></g>
	<rect width="10" height="10" fill="none" fill-rule="evenodd" fill-opacity=".5"/>
	<rect width="10" height="10" fill="red" fill-rule="evenodd" fill-opacity=".5"/>
	<g pointer-events="all"><rect width="10" height="10" fill="none" fill-rule="evenodd"/><rect width="1" height="1"/></g>
	<g fill="none"><circle r="5" fill-opacity=".5"/></g>
	<text stroke-dasharray="2">text</text>
	<path d="M0 0h10" stroke-width="10" stroke-linecap="round" style="STROKE:red"/>
	<use href="#lent" stroke="red"/>
	<use href="#lentGroup" stroke="red"/>
</svg>

```
