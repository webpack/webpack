## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,90|92,120|91,92|120,121]" attr[122,127|129,134|128,129|134,135]" attr[136,142|144,155|143,144|155,156]" open[39,157|40,43] text[157,161] open[161,167|162,166] text[167,172] attr[188,190|192,209|191,192|209,210]" open[172,211|173,187] text[211,218] attr[224,226|228,235|227,228|235,236]" attr[237,243|245,255|244,245|255,256]" attr[257,262|264,298|263,264|298,299]" open[218,301|219,223|299,300]/ text[301,308] attr[314,316|318,325|317,318|325,326]" attr[327,333|335,336|334,335|336,337]" attr[338,343|345,377|344,345|377,378]" open[308,380|309,313|378,379]/ text[380,385] close[385,402|387,401] text[402,407] attr[423,425|427,437|426,427|437,438]" attr[439,441|443,453|442,443|453,454]" attr[455,457|459,469|458,459|469,470]" attr[471,473|475,485|474,475|485,486]" attr[487,489|491,509|490,491|509,510]" attr[511,521|523,541|522,523|541,542]" open[407,544|408,422|542,543]/ text[544,547] close[547,554|549,553] text[554,560] open[560,566|561,565] text[566,571] attr[587,589|591,608|590,591|608,609]" open[571,610|572,586] text[610,617] attr[623,628|630,664|629,630|664,665]" attr[666,672|674,684|673,674|684,685]" attr[686,688|690,697|689,690|697,698]" open[617,700|618,622|698,699]/ text[700,707] attr[713,718|720,752|719,720|752,753]" attr[754,760|762,763|761,762|763,764]" attr[765,767|769,776|768,769|776,777]" open[707,779|708,712|777,778]/ text[779,784] close[784,801|786,800] text[801,806] attr[822,832|834,852|833,834|852,853]" attr[854,856|858,876|857,858|876,877]" attr[878,880|882,891|881,882|891,892]" attr[893,895|897,907|896,897|907,908]" attr[909,911|913,922|912,913|922,923]" attr[924,926|928,938|927,928|938,939]" attr[940,957|959,1021|958,959|1021,1022]" attr[1023,1036|1038,1052|1037,1038|1052,1053]" open[806,1055|807,821|1053,1054]/ text[1055,1058] close[1058,1065|1060,1064] text[1065,1071] attr[1077,1083|1085,1087|1084,1085|1087,1088]" attr[1089,1094|1096,1098|1095,1096|1098,1099]" attr[1100,1104|1106,1129|1105,1106|1129,1130]" open[1071,1132|1072,1076|1130,1131]/ text[1132,1135] attr[1141,1147|1149,1158|1148,1149|1158,1159]" attr[1160,1165|1167,1176|1166,1167|1176,1177]" attr[1178,1182|1184,1208|1183,1184|1208,1209]" open[1135,1211|1136,1140|1209,1210]/ text[1211,1214] attr[1220,1224|1226,1250|1225,1226|1250,1251]" attr[1252,1257|1259,1268|1258,1259|1268,1269]" attr[1270,1276|1278,1287|1277,1278|1287,1288]" open[1214,1290|1215,1219|1288,1289]/ text[1290,1292] close[1292,1298|1294,1297] text[1298,1299] end=1299
```

## parses: tree

```
Document[0,1299]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"utf-8\""
  childNodes[1]: Element[39,1298] name="svg" name[40,43] content[157,1292] startTag[39,157] endTag[1292,1298]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,121] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[79,90] value[92,120]
    attributes[2]: Attribute[122,135] name="width" value="256pt" name[122,127] value[129,134]
    attributes[3]: Attribute[136,156] name="height" value="3170.0000pt" name[136,142] value[144,155]
    childNodes[0]: Text[157,161] value="\n\n  "
    childNodes[1]: Element[161,554] name="defs" name[162,166] content[167,547] startTag[161,167] endTag[547,554]
      childNodes[0]: Text[167,172] value="\n    "
      childNodes[1]: Element[172,402] name="linearGradient" name[173,187] content[211,385] startTag[172,211] endTag[385,402]
        attributes: Attribute[188,210] name="id" value="linearGradient841" name[188,190] value[192,209]
        childNodes[0]: Text[211,218] value="\n      "
        childNodes[1]: Element[218,301] name="stop" selfClosing name[219,223] content[301,301] startTag[218,301]
          attributes[0]: Attribute[224,236] name="id" value="stop842" name[224,226] value[228,235]
          attributes[1]: Attribute[237,256] name="offset" value="0.00000000" name[237,243] value[245,255]
          attributes[2]: Attribute[257,299] name="style" value="stop-color:#0082ab;stop-opacity:1;" name[257,262] value[264,298]
        childNodes[2]: Text[301,308] value="\n      "
        childNodes[3]: Element[308,380] name="stop" selfClosing name[309,313] content[380,380] startTag[308,380]
          attributes[0]: Attribute[314,326] name="id" value="stop843" name[314,316] value[318,325]
          attributes[1]: Attribute[327,337] name="offset" value="1" name[327,333] value[335,336]
          attributes[2]: Attribute[338,378] name="style" value="stop-color:white;stop-opacity:0;" name[338,343] value[345,377]
        childNodes[4]: Text[380,385] value="\n    "
      childNodes[2]: Text[402,407] value="\n    "
      childNodes[3]: Element[407,544] name="linearGradient" selfClosing name[408,422] content[544,544] startTag[407,544]
        attributes[0]: Attribute[423,438] name="y2" value="0.91666669" name[423,425] value[427,437]
        attributes[1]: Attribute[439,454] name="x2" value="0.51618570" name[439,441] value[443,453]
        attributes[2]: Attribute[455,470] name="y1" value="0.16666391" name[455,457] value[459,469]
        attributes[3]: Attribute[471,486] name="x1" value="0.51618570" name[471,473] value[475,485]
        attributes[4]: Attribute[487,510] name="id" value="linearGradient1657" name[487,489] value[491,509]
        attributes[5]: Attribute[511,542] name="xlink:href" value="#linearGradient841" name[511,521] value[523,541]
      childNodes[4]: Text[544,547] value="\n  "
    childNodes[2]: Text[554,560] value="\n  \n  "
    childNodes[3]: Element[560,1065] name="defs" name[561,565] content[566,1058] startTag[560,566] endTag[1058,1065]
      childNodes[0]: Text[566,571] value="\n    "
      childNodes[1]: Element[571,801] name="linearGradient" name[572,586] content[610,784] startTag[571,610] endTag[784,801]
        attributes: Attribute[587,609] name="id" value="linearGradient841" name[587,589] value[591,608]
        childNodes[0]: Text[610,617] value="\n      "
        childNodes[1]: Element[617,700] name="stop" selfClosing name[618,622] content[700,700] startTag[617,700]
          attributes[0]: Attribute[623,665] name="style" value="stop-color:#0082ab;stop-opacity:1;" name[623,628] value[630,664]
          attributes[1]: Attribute[666,685] name="offset" value="0.00000000" name[666,672] value[674,684]
          attributes[2]: Attribute[686,698] name="id" value="stop842" name[686,688] value[690,697]
        childNodes[2]: Text[700,707] value="\n      "
        childNodes[3]: Element[707,779] name="stop" selfClosing name[708,712] content[779,779] startTag[707,779]
          attributes[0]: Attribute[713,753] name="style" value="stop-color:white;stop-opacity:0;" name[713,718] value[720,752]
          attributes[1]: Attribute[754,764] name="offset" value="1" name[754,760] value[762,763]
          attributes[2]: Attribute[765,777] name="id" value="stop843" name[765,767] value[769,776]
        childNodes[4]: Text[779,784] value="\n    "
      childNodes[2]: Text[801,806] value="\n    "
      childNodes[3]: Element[806,1055] name="linearGradient" selfClosing name[807,821] content[1055,1055] startTag[806,1055]
        attributes[0]: Attribute[822,853] name="xlink:href" value="#linearGradient841" name[822,832] value[834,852]
        attributes[1]: Attribute[854,877] name="id" value="linearGradient2465" name[854,856] value[858,876]
        attributes[2]: Attribute[878,892] name="x1" value="76.846634" name[878,880] value[882,891]
        attributes[3]: Attribute[893,908] name="y1" value="-7656.4473" name[893,895] value[897,907]
        attributes[4]: Attribute[909,923] name="x2" value="76.846633" name[909,911] value[913,922]
        attributes[5]: Attribute[924,939] name="y2" value="-7528.6605" name[924,926] value[928,938]
        attributes[6]: Attribute[940,1022] name="gradientTransform" value="matrix(2.149642,0.000000,0.000000,0.465194,-0.130153,3495.428)" name[940,957] value[959,1021]
        attributes[7]: Attribute[1023,1053] name="gradientUnits" value="userSpaceOnUse" name[1023,1036] value[1038,1052]
      childNodes[4]: Text[1055,1058] value="\n  "
    childNodes[4]: Text[1065,1071] value="\n  \n  "
    childNodes[5]: Element[1071,1132] name="rect" selfClosing name[1072,1076] content[1132,1132] startTag[1071,1132]
      attributes[0]: Attribute[1077,1088] name="height" value="50" name[1077,1083] value[1085,1087]
      attributes[1]: Attribute[1089,1099] name="width" value="50" name[1089,1094] value[1096,1098]
      attributes[2]: Attribute[1100,1130] name="fill" value="url(#linearGradient841)" name[1100,1104] value[1106,1129]
    childNodes[6]: Text[1132,1135] value="\n  "
    childNodes[7]: Element[1135,1211] name="rect" selfClosing name[1136,1140] content[1211,1211] startTag[1135,1211]
      attributes[0]: Attribute[1141,1159] name="height" value="69.247704" name[1141,1147] value[1149,1158]
      attributes[1]: Attribute[1160,1177] name="width" value="319.89233" name[1160,1165] value[1167,1176]
      attributes[2]: Attribute[1178,1209] name="fill" value="url(#linearGradient1657)" name[1178,1182] value[1184,1208]
    childNodes[8]: Text[1211,1214] value="\n  "
    childNodes[9]: Element[1214,1290] name="rect" selfClosing name[1215,1219] content[1290,1290] startTag[1214,1290]
      attributes[0]: Attribute[1220,1251] name="fill" value="url(#linearGradient2465)" name[1220,1224] value[1226,1250]
      attributes[1]: Attribute[1252,1269] name="width" value="319.99103" name[1252,1257] value[1259,1268]
      attributes[2]: Attribute[1270,1288] name="height" value="69.247704" name[1270,1276] value[1278,1287]
    childNodes[10]: Text[1290,1292] value="\n\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="256pt" height="3170.0000pt"
>

  <defs>
    <linearGradient id="linearGradient841">
      <stop
  id="stop842" offset="0.00000000" style="stop-color:#0082ab;stop-opacity:1;"
/>
      <stop id="stop843" offset="1" style="stop-color:white;stop-opacity:0;"/>
    </linearGradient>
    <linearGradient
  y2="0.91666669" x2="0.51618570" y1="0.16666391" x1="0.51618570"
  id="linearGradient1657" xlink:href="#linearGradient841"
/>
  </defs>
  
  <defs>
    <linearGradient id="linearGradient841">
      <stop
  style="stop-color:#0082ab;stop-opacity:1;" offset="0.00000000" id="stop842"
/>
      <stop style="stop-color:white;stop-opacity:0;" offset="1" id="stop843"/>
    </linearGradient>
    <linearGradient
  xlink:href="#linearGradient841" id="linearGradient2465" x1="76.846634"
  y1="-7656.4473" x2="76.846633" y2="-7528.6605"
  gradientTransform="matrix(2.149642,0.000000,0.000000,0.465194,-0.130153,3495.428)"
  gradientUnits="userSpaceOnUse"
/>
  </defs>
  
  <rect height="50" width="50" fill="url(#linearGradient841)"/>
  <rect height="69.247704" width="319.89233" fill="url(#linearGradient1657)"/>
  <rect fill="url(#linearGradient2465)" width="319.99103" height="69.247704"/>

</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256pt" height="3170.0000pt">

  <defs>
    <linearGradient id="linearGradient841">
      <stop id="stop842" offset="0.00000000" style="stop-color:#0082ab;stop-opacity:1;"/>
      <stop id="stop843" offset="1" style="stop-color:white;stop-opacity:0;"/>
    </linearGradient>
    <linearGradient y2="0.91666669" x2="0.51618570" y1="0.16666391" x1="0.51618570" id="linearGradient1657" xlink:href="#linearGradient841"/>
  </defs>
  
  <defs>
    <linearGradient id="linearGradient841">
      <stop style="stop-color:#0082ab;stop-opacity:1;" offset="0.00000000" id="stop842"/>
      <stop style="stop-color:white;stop-opacity:0;" offset="1" id="stop843"/>
    </linearGradient>
    <linearGradient xlink:href="#linearGradient841" id="linearGradient2465" x1="76.846634" y1="-7656.4473" x2="76.846633" y2="-7528.6605" gradientTransform="matrix(2.149642,0.000000,0.000000,0.465194,-0.130153,3495.428)" gradientUnits="userSpaceOnUse"/>
  </defs>
  
  <rect height="50" width="50" fill="url(#linearGradient841)"/>
  <rect height="69.247704" width="319.89233" fill="url(#linearGradient1657)"/>
  <rect fill="url(#linearGradient2465)" width="319.99103" height="69.247704"/>

</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256pt" height="3170.0000pt">

  <defs>
    <linearGradient id="linearGradient841">
      <stop id="stop842" offset="0.00000000" style="stop-color:#0082ab;stop-opacity:1"/>
      <stop id="stop843" offset="1" style="stop-color:#fff;stop-opacity:0"/>
    </linearGradient>
    <linearGradient y2="0.91666669" x2="0.51618570" y1="0.16666391" x1="0.51618570" id="linearGradient1657" xlink:href="#linearGradient841"/>
  </defs>
  
  <defs>
    <linearGradient id="linearGradient841">
      <stop style="stop-color:#0082ab;stop-opacity:1" offset="0.00000000" id="stop842"/>
      <stop style="stop-color:#fff;stop-opacity:0" offset="1" id="stop843"/>
    </linearGradient>
    <linearGradient xlink:href="#linearGradient841" id="linearGradient2465" x1="76.846634" y1="-7656.4473" x2="76.846633" y2="-7528.6605" gradientTransform="matrix(2.149642,0.000000,0.000000,0.465194,-0.130153,3495.428)" gradientUnits="userSpaceOnUse"/>
  </defs>
  
  <rect height="50" width="50" fill="url(#linearGradient841)"/>
  <rect height="69.247704" width="319.89233" fill="url(#linearGradient1657)"/>
  <rect fill="url(#linearGradient2465)" width="319.99103" height="69.247704"/>

</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="3170pt" width="256pt" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="linearGradient841"><stop id="stop842" offset="0" style="stop-color:#0082ab;stop-opacity:1;"/><stop id="stop843" offset="1" style="stop-color:white;stop-opacity:0;"/></linearGradient><linearGradient id="linearGradient1657" x1=".5161857" x2=".5161857" xlink:href="#linearGradient841" y1=".16666391" y2=".91666669"/></defs><defs><linearGradient id="linearGradient841"><stop id="stop842" offset="0" style="stop-color:#0082ab;stop-opacity:1;"/><stop id="stop843" offset="1" style="stop-color:white;stop-opacity:0;"/></linearGradient><linearGradient id="linearGradient2465" x1="76.846634" x2="76.846633" xlink:href="#linearGradient841" y1="-7656.4473" y2="-7528.6605" gradientTransform="matrix(2.149642 0 0 .465194 -.130153 3495.428)" gradientUnits="userSpaceOnUse"/></defs><rect height="50" width="50" fill="url(#linearGradient841)"/><rect height="69.247704" width="319.89233" fill="url(#linearGradient1657)"/><rect height="69.247704" width="319.99103" fill="url(#linearGradient2465)"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256pt" height="3170.0000pt">

  <defs>
    <linearGradient id="linearGradient841">
      <stop id="stop842" offset="0.00000000" style="stop-color:#0082ab;stop-opacity:1;"/>
      <stop id="stop843" offset="1" style="stop-color:white;stop-opacity:0;"/>
    </linearGradient>
    <linearGradient y2="0.91666669" x2="0.51618570" y1="0.16666391" x1="0.51618570" id="linearGradient1657" xlink:href="#linearGradient841"/>
  </defs>
  
  <defs>
    <linearGradient id="linearGradient841">
      <stop style="stop-color:#0082ab;stop-opacity:1;" offset="0.00000000" id="stop842"/>
      <stop style="stop-color:white;stop-opacity:0;" offset="1" id="stop843"/>
    </linearGradient>
    <linearGradient xlink:href="#linearGradient841" id="linearGradient2465" x1="76.846634" y1="-7656.4473" x2="76.846633" y2="-7528.6605" gradientTransform="matrix(2.149642,0.000000,0.000000,0.465194,-0.130153,3495.428)" gradientUnits="userSpaceOnUse"/>
  </defs>
  
  <rect height="50" width="50" fill="url(#linearGradient841)"/>
  <rect height="69.247704" width="319.89233" fill="url(#linearGradient1657)"/>
  <rect fill="url(#linearGradient2465)" width="319.99103" height="69.247704"/>

</svg>

```
