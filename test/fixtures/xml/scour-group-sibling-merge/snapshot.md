## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] open[98,104|99,103] text[104,140] close[140,147|142,146] text[147,150] attr[156,161|163,166|162,163|166,167]" attr[168,174|176,179|175,176|179,180]" attr[181,185|187,191|186,187|191,192]" open[150,194|151,155|192,193]/ text[194,197] attr[200,205|207,212|206,207|212,213]" attr[214,218|220,224|219,220|224,225]" open[197,226|198,199] text[226,231] attr[237,238|240,262|239,240|262,263]" attr[264,270|272,276|271,272|276,277]" open[231,279|232,236|277,278]/ text[279,284] attr[287,296|298,319|297,298|319,320]" attr[321,325|327,331|326,327|331,332]" attr[333,344|346,351|345,346|351,352]" attr[353,362|364,366|363,364|366,367]" attr[368,379|381,384|380,381|384,385]" open[284,386|285,286] text[386,393] open[393,399|394,398] attr[406,417|419,424|418,419|424,425]" open[399,426|400,405] text[426,427] close[427,435|429,434] close[435,442|437,441] text[442,447] close[447,451|449,450] text[451,454] close[454,458|456,457] text[458,461] attr[464,469|471,476|470,471|476,477]" attr[478,482|484,488|483,484|488,489]" open[461,490|462,463] text[490,495] attr[501,502|504,526|503,504|526,527]" attr[528,534|536,540|535,536|540,541]" open[495,543|496,500|541,542]/ text[543,548] attr[551,560|562,583|561,562|583,584]" attr[585,589|591,595|590,591|595,596]" attr[597,608|610,615|609,610|615,616]" attr[617,626|628,630|627,628|630,631]" attr[632,643|645,648|644,645|648,649]" open[548,650|549,550] text[650,657] open[657,663|658,662] attr[670,681|683,688|682,683|688,689]" open[663,690|664,669] text[690,694] close[694,702|696,701] close[702,709|704,708] text[709,714] close[714,718|716,717] text[718,721] close[721,725|723,724] text[725,728] attr[731,736|738,743|737,738|743,744]" attr[745,749|751,755|750,751|755,756]" open[728,757|729,730] text[757,762] attr[768,769|771,793|770,771|793,794]" attr[795,801|803,807|802,803|807,808]" open[762,810|763,767|808,809]/ text[810,815] attr[818,827|829,850|828,829|850,851]" attr[852,856|858,862|857,858|862,863]" attr[864,875|877,882|876,877|882,883]" attr[884,893|895,897|894,895|897,898]" attr[899,910|912,915|911,912|915,916]" open[815,917|816,817] text[917,924] open[924,930|925,929] attr[937,948|950,955|949,950|955,956]" open[930,957|931,936] text[957,962] close[962,970|964,969] close[970,977|972,976] text[977,982] close[982,986|984,985] text[986,989] close[989,993|991,992] text[993,996] attr[999,1004|1006,1011|1005,1006|1011,1012]" attr[1013,1017|1019,1023|1018,1019|1023,1024]" open[996,1025|997,998] text[1025,1030] attr[1036,1037|1039,1061|1038,1039|1061,1062]" attr[1063,1069|1071,1075|1070,1071|1075,1076]" open[1030,1078|1031,1035|1076,1077]/ text[1078,1083] attr[1086,1095|1097,1118|1096,1097|1118,1119]" attr[1120,1124|1126,1130|1125,1126|1130,1131]" attr[1132,1143|1145,1150|1144,1145|1150,1151]" attr[1152,1161|1163,1165|1162,1163|1165,1166]" attr[1167,1178|1180,1183|1179,1180|1183,1184]" open[1083,1185|1084,1085] text[1185,1192] open[1192,1198|1193,1197] attr[1205,1216|1218,1223|1217,1218|1223,1224]" open[1198,1225|1199,1204] text[1225,1230] close[1230,1238|1232,1237] close[1238,1245|1240,1244] text[1245,1250] close[1250,1254|1252,1253] text[1254,1257] close[1257,1261|1259,1260] text[1261,1262] close[1262,1268|1264,1267] text[1268,1269] end=1269
```

## parses: tree

```
Document[0,1269]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,1268] name="svg" name[56,59] content[95,1262] startTag[55,95] endTag[1262,1268]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,147] name="desc" name[99,103] content[104,140] startTag[98,104] endTag[140,147]
      childNodes: Text[104,140] value="Produced by GNUPLOT 5.2 patchlevel 8"
    childNodes[2]: Text[147,150] value="\n  "
    childNodes[3]: Element[150,194] name="rect" selfClosing name[151,155] content[194,194] startTag[150,194]
      attributes[0]: Attribute[156,167] name="width" value="900" name[156,161] value[163,166]
      attributes[1]: Attribute[168,180] name="height" value="600" name[168,174] value[176,179]
      attributes[2]: Attribute[181,192] name="fill" value="none" name[181,185] value[187,191]
    childNodes[4]: Text[194,197] value="\n  "
    childNodes[5]: Element[197,458] name="g" name[198,199] content[226,454] startTag[197,226] endTag[454,458]
      attributes[0]: Attribute[200,213] name="color" value="black" name[200,205] value[207,212]
      attributes[1]: Attribute[214,225] name="fill" value="none" name[214,218] value[220,224]
      childNodes[0]: Text[226,231] value="\n    "
      childNodes[1]: Element[231,279] name="path" selfClosing name[232,236] content[279,279] startTag[231,279]
        attributes[0]: Attribute[237,263] name="d" value="m88.5 564h9m777.5 0h-9" name[237,238] value[240,262]
        attributes[1]: Attribute[264,277] name="stroke" value="#000" name[264,270] value[272,276]
      childNodes[2]: Text[279,284] value="\n    "
      childNodes[3]: Element[284,451] name="g" name[285,286] content[386,447] startTag[284,386] endTag[447,451]
        attributes[0]: Attribute[287,320] name="transform" value="translate(80.2,567.9)" name[287,296] value[298,319]
        attributes[1]: Attribute[321,332] name="fill" value="#000" name[321,325] value[327,331]
        attributes[2]: Attribute[333,352] name="font-family" value="Arial" name[333,344] value[346,351]
        attributes[3]: Attribute[353,367] name="font-size" value="12" name[353,362] value[364,366]
        attributes[4]: Attribute[368,385] name="text-anchor" value="end" name[368,379] value[381,384]
        childNodes[0]: Text[386,393] value="\n      "
        childNodes[1]: Element[393,442] name="text" name[394,398] content[399,435] startTag[393,399] endTag[435,442]
          childNodes: Element[399,435] name="tspan" name[400,405] content[426,427] startTag[399,426] endTag[427,435]
            attributes: Attribute[406,425] name="font-family" value="Arial" name[406,417] value[419,424]
            childNodes: Text[426,427] value="0"
        childNodes[2]: Text[442,447] value="\n    "
      childNodes[4]: Text[451,454] value="\n  "
    childNodes[6]: Text[458,461] value="\n  "
    childNodes[7]: Element[461,725] name="g" name[462,463] content[490,721] startTag[461,490] endTag[721,725]
      attributes[0]: Attribute[464,477] name="color" value="black" name[464,469] value[471,476]
      attributes[1]: Attribute[478,489] name="fill" value="none" name[478,482] value[484,488]
      childNodes[0]: Text[490,495] value="\n    "
      childNodes[1]: Element[495,543] name="path" selfClosing name[496,500] content[543,543] startTag[495,543]
        attributes[0]: Attribute[501,527] name="d" value="m88.5 473h9m777.5 0h-9" name[501,502] value[504,526]
        attributes[1]: Attribute[528,541] name="stroke" value="#000" name[528,534] value[536,540]
      childNodes[2]: Text[543,548] value="\n    "
      childNodes[3]: Element[548,718] name="g" name[549,550] content[650,714] startTag[548,650] endTag[714,718]
        attributes[0]: Attribute[551,584] name="transform" value="translate(80.2,476.9)" name[551,560] value[562,583]
        attributes[1]: Attribute[585,596] name="fill" value="#000" name[585,589] value[591,595]
        attributes[2]: Attribute[597,616] name="font-family" value="Arial" name[597,608] value[610,615]
        attributes[3]: Attribute[617,631] name="font-size" value="12" name[617,626] value[628,630]
        attributes[4]: Attribute[632,649] name="text-anchor" value="end" name[632,643] value[645,648]
        childNodes[0]: Text[650,657] value="\n      "
        childNodes[1]: Element[657,709] name="text" name[658,662] content[663,702] startTag[657,663] endTag[702,709]
          childNodes: Element[663,702] name="tspan" name[664,669] content[690,694] startTag[663,690] endTag[694,702]
            attributes: Attribute[670,689] name="font-family" value="Arial" name[670,681] value[683,688]
            childNodes: Text[690,694] value="5000"
        childNodes[2]: Text[709,714] value="\n    "
      childNodes[4]: Text[718,721] value="\n  "
    childNodes[8]: Text[725,728] value="\n  "
    childNodes[9]: Element[728,993] name="g" name[729,730] content[757,989] startTag[728,757] endTag[989,993]
      attributes[0]: Attribute[731,744] name="color" value="black" name[731,736] value[738,743]
      attributes[1]: Attribute[745,756] name="fill" value="none" name[745,749] value[751,755]
      childNodes[0]: Text[757,762] value="\n    "
      childNodes[1]: Element[762,810] name="path" selfClosing name[763,767] content[810,810] startTag[762,810]
        attributes[0]: Attribute[768,794] name="d" value="m88.5 382h9m777.5 0h-9" name[768,769] value[771,793]
        attributes[1]: Attribute[795,808] name="stroke" value="#000" name[795,801] value[803,807]
      childNodes[2]: Text[810,815] value="\n    "
      childNodes[3]: Element[815,986] name="g" name[816,817] content[917,982] startTag[815,917] endTag[982,986]
        attributes[0]: Attribute[818,851] name="transform" value="translate(80.2,385.9)" name[818,827] value[829,850]
        attributes[1]: Attribute[852,863] name="fill" value="#000" name[852,856] value[858,862]
        attributes[2]: Attribute[864,883] name="font-family" value="Arial" name[864,875] value[877,882]
        attributes[3]: Attribute[884,898] name="font-size" value="12" name[884,893] value[895,897]
        attributes[4]: Attribute[899,916] name="text-anchor" value="end" name[899,910] value[912,915]
        childNodes[0]: Text[917,924] value="\n      "
        childNodes[1]: Element[924,977] name="text" name[925,929] content[930,970] startTag[924,930] endTag[970,977]
          childNodes: Element[930,970] name="tspan" name[931,936] content[957,962] startTag[930,957] endTag[962,970]
            attributes: Attribute[937,956] name="font-family" value="Arial" name[937,948] value[950,955]
            childNodes: Text[957,962] value="10000"
        childNodes[2]: Text[977,982] value="\n    "
      childNodes[4]: Text[986,989] value="\n  "
    childNodes[10]: Text[993,996] value="\n  "
    childNodes[11]: Element[996,1261] name="g" name[997,998] content[1025,1257] startTag[996,1025] endTag[1257,1261]
      attributes[0]: Attribute[999,1012] name="color" value="black" name[999,1004] value[1006,1011]
      attributes[1]: Attribute[1013,1024] name="fill" value="none" name[1013,1017] value[1019,1023]
      childNodes[0]: Text[1025,1030] value="\n    "
      childNodes[1]: Element[1030,1078] name="path" selfClosing name[1031,1035] content[1078,1078] startTag[1030,1078]
        attributes[0]: Attribute[1036,1062] name="d" value="m88.5 291h9m777.5 0h-9" name[1036,1037] value[1039,1061]
        attributes[1]: Attribute[1063,1076] name="stroke" value="#000" name[1063,1069] value[1071,1075]
      childNodes[2]: Text[1078,1083] value="\n    "
      childNodes[3]: Element[1083,1254] name="g" name[1084,1085] content[1185,1250] startTag[1083,1185] endTag[1250,1254]
        attributes[0]: Attribute[1086,1119] name="transform" value="translate(80.2,294.9)" name[1086,1095] value[1097,1118]
        attributes[1]: Attribute[1120,1131] name="fill" value="#000" name[1120,1124] value[1126,1130]
        attributes[2]: Attribute[1132,1151] name="font-family" value="Arial" name[1132,1143] value[1145,1150]
        attributes[3]: Attribute[1152,1166] name="font-size" value="12" name[1152,1161] value[1163,1165]
        attributes[4]: Attribute[1167,1184] name="text-anchor" value="end" name[1167,1178] value[1180,1183]
        childNodes[0]: Text[1185,1192] value="\n      "
        childNodes[1]: Element[1192,1245] name="text" name[1193,1197] content[1198,1238] startTag[1192,1198] endTag[1238,1245]
          childNodes: Element[1198,1238] name="tspan" name[1199,1204] content[1225,1230] startTag[1198,1225] endTag[1230,1238]
            attributes: Attribute[1205,1224] name="font-family" value="Arial" name[1205,1216] value[1218,1223]
            childNodes: Text[1225,1230] value="15000"
        childNodes[2]: Text[1245,1250] value="\n    "
      childNodes[4]: Text[1254,1257] value="\n  "
    childNodes[12]: Text[1261,1262] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <desc>Produced by GNUPLOT 5.2 patchlevel 8</desc>
  <rect width="900" height="600" fill="none"/>
  <g color="black" fill="none">
    <path d="m88.5 564h9m777.5 0h-9" stroke="#000"/>
    <g
  transform="translate(80.2,567.9)" fill="#000" font-family="Arial"
  font-size="12" text-anchor="end"
>
      <text><tspan font-family="Arial">0</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 473h9m777.5 0h-9" stroke="#000"/>
    <g
  transform="translate(80.2,476.9)" fill="#000" font-family="Arial"
  font-size="12" text-anchor="end"
>
      <text><tspan font-family="Arial">5000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 382h9m777.5 0h-9" stroke="#000"/>
    <g
  transform="translate(80.2,385.9)" fill="#000" font-family="Arial"
  font-size="12" text-anchor="end"
>
      <text><tspan font-family="Arial">10000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 291h9m777.5 0h-9" stroke="#000"/>
    <g
  transform="translate(80.2,294.9)" fill="#000" font-family="Arial"
  font-size="12" text-anchor="end"
>
      <text><tspan font-family="Arial">15000</tspan></text>
    </g>
  </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <desc>Produced by GNUPLOT 5.2 patchlevel 8</desc>
  <rect width="900" height="600" fill="none"/>
  <g color="black" fill="none">
    <path d="m88.5 564h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,567.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">0</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 473h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,476.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">5000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 382h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,385.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">10000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 291h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,294.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">15000</tspan></text>
    </g>
  </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><desc>Produced by GNUPLOT 5.2 patchlevel 8</desc><path fill="none" d="M0 0h900v600H0"/><g fill="none" color="black"><path d="m88.5 564h9m777.5 0h-9" stroke="#000"/><g fill="#000" font-family="Arial" font-size="12" text-anchor="end" transform="translate(80.2,567.9)"><text><tspan font-family="Arial">0</tspan></text></g></g><g fill="none" color="black"><path d="m88.5 473h9m777.5 0h-9" stroke="#000"/><g fill="#000" font-family="Arial" font-size="12" text-anchor="end" transform="translate(80.2,476.9)"><text><tspan font-family="Arial">5000</tspan></text></g></g><g fill="none" color="black"><path d="m88.5 382h9m777.5 0h-9" stroke="#000"/><g fill="#000" font-family="Arial" font-size="12" text-anchor="end" transform="translate(80.2,385.9)"><text><tspan font-family="Arial">10000</tspan></text></g></g><g fill="none" color="black"><path d="m88.5 291h9m777.5 0h-9" stroke="#000"/><g fill="#000" font-family="Arial" font-size="12" text-anchor="end" transform="translate(80.2,294.9)"><text><tspan font-family="Arial">15000</tspan></text></g></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <desc>Produced by GNUPLOT 5.2 patchlevel 8</desc>
  <rect width="900" height="600" fill="none"/>
  <g color="black" fill="none">
    <path d="m88.5 564h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,567.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">0</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 473h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,476.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">5000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 382h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,385.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">10000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 291h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,294.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">15000</tspan></text>
    </g>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <desc>Produced by GNUPLOT 5.2 patchlevel 8</desc>
  <rect width="900" height="600" fill="none"/>
  <g color="black" fill="none">
    <path d="m88.5 564h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,567.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">0</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 473h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,476.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">5000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 382h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,385.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">10000</tspan></text>
    </g>
  </g>
  <g color="black" fill="none">
    <path d="m88.5 291h9m777.5 0h-9" stroke="#000"/>
    <g transform="translate(80.2,294.9)" fill="#000" font-family="Arial" font-size="12" text-anchor="end">
      <text><tspan font-family="Arial">15000</tspan></text>
    </g>
  </g>
</svg>

```
