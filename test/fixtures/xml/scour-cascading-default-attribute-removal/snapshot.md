## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,141] attr[147,152|154,221|153,154|221,222]" attr[223,224|226,231|225,226|231,232]" open[141,234|142,146|232,233]/ text[234,237] attr[243,248|250,299|249,250|299,300]" attr[301,302|304,309|303,304|309,310]" open[237,312|238,242|310,311]/ text[312,315] attr[318,323|325,348|324,325|348,349]" open[315,350|316,317] text[350,355] attr[361,366|368,423|367,368|423,424]" attr[425,426|428,433|427,428|433,434]" open[355,436|356,360|434,435]/ text[436,441] attr[447,452|454,471|453,454|471,472]" attr[473,474|476,481|475,476|481,482]" open[441,484|442,446|482,483]/ text[484,489] attr[492,497|499,585|498,499|585,586]" open[489,587|490,491] text[587,594] attr[600,605|607,662|606,607|662,663]" attr[664,665|667,672|666,667|672,673]" open[594,675|595,599|673,674]/ text[675,682] attr[688,693|695,724|694,695|724,725]" attr[726,727|729,734|728,729|734,735]" open[682,737|683,687|735,736]/ text[737,744] attr[750,751|753,758|752,753|758,759]" open[744,761|745,749|759,760]/ text[761,766] close[766,770|768,769] text[770,775] attr[778,783|785,871|784,785|871,872]" open[775,873|776,777] text[873,880] attr[886,891|893,948|892,893|948,949]" attr[950,951|953,958|952,953|958,959]" open[880,961|881,885|959,960]/ text[961,968] attr[974,979|981,1010|980,981|1010,1011]" attr[1012,1013|1015,1020|1014,1015|1020,1021]" open[968,1023|969,973|1021,1022]/ text[1023,1028] close[1028,1032|1030,1031] text[1032,1037] attr[1040,1045|1047,1113|1046,1047|1113,1114]" open[1037,1115|1038,1039] text[1115,1122] attr[1128,1133|1135,1190|1134,1135|1190,1191]" attr[1192,1193|1195,1200|1194,1195|1200,1201]" open[1122,1203|1123,1127|1201,1202]/ text[1203,1210] attr[1216,1221|1223,1241|1222,1223|1241,1242]" attr[1243,1244|1246,1251|1245,1246|1251,1252]" open[1210,1254|1211,1215|1252,1253]/ text[1254,1261] attr[1267,1268|1270,1275|1269,1270|1275,1276]" open[1261,1278|1262,1266|1276,1277]/ text[1278,1283] close[1283,1287|1285,1286] text[1287,1290] close[1290,1294|1292,1293] text[1294,1297] close[1297,1303|1299,1302] text[1303,1304] end=1304
```

## parses: tree

```
Document[0,1304]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,1303] name="svg" name[56,59] content[138,1297] startTag[55,138] endTag[1297,1303]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,141] value="\n  "
    childNodes[1]: Element[141,234] name="path" selfClosing name[142,146] content[234,234] startTag[141,234]
      attributes[0]: Attribute[147,222] name="style" value="fill-rule:evenodd;stroke-linecap:butt;stroke-width:1.00;stroke:#000" name[147,152] value[154,221]
      attributes[1]: Attribute[223,232] name="d" value="m1,1z" name[223,224] value[226,231]
    childNodes[2]: Text[234,237] value="\n  "
    childNodes[3]: Element[237,312] name="path" selfClosing name[238,242] content[312,312] startTag[237,312]
      attributes[0]: Attribute[243,300] name="style" value="fill-rule:nonzero;stroke-linecap:butt;stroke:#000" name[243,248] value[250,299]
      attributes[1]: Attribute[301,310] name="d" value="m1,1z" name[301,302] value[304,309]
    childNodes[4]: Text[312,315] value="\n  "
    childNodes[5]: Element[315,1294] name="g" name[316,317] content[350,1290] startTag[315,350] endTag[1290,1294]
      attributes: Attribute[318,349] name="style" value="stroke:#f00;marker:none" name[318,323] value[325,348]
      childNodes[0]: Text[350,355] value="\n    "
      childNodes[1]: Element[355,436] name="path" selfClosing name[356,360] content[436,436] startTag[355,436]
        attributes[0]: Attribute[361,424] name="style" value="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" name[361,366] value[368,423]
        attributes[1]: Attribute[425,434] name="d" value="m1,1z" name[425,426] value[428,433]
      childNodes[2]: Text[436,441] value="\n    "
      childNodes[3]: Element[441,484] name="path" selfClosing name[442,446] content[484,484] startTag[441,484]
        attributes[0]: Attribute[447,472] name="style" value="fill-rule:nonzero" name[447,452] value[454,471]
        attributes[1]: Attribute[473,482] name="d" value="m1,1z" name[473,474] value[476,481]
      childNodes[4]: Text[484,489] value="\n    "
      childNodes[5]: Element[489,770] name="g" name[490,491] content[587,766] startTag[489,587] endTag[766,770]
        attributes: Attribute[492,586] name="style" value="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)" name[492,497] value[499,585]
        childNodes[0]: Text[587,594] value="\n      "
        childNodes[1]: Element[594,675] name="path" selfClosing name[595,599] content[675,675] startTag[594,675]
          attributes[0]: Attribute[600,663] name="style" value="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" name[600,605] value[607,662]
          attributes[1]: Attribute[664,673] name="d" value="m1,1z" name[664,665] value[667,672]
        childNodes[2]: Text[675,682] value="\n      "
        childNodes[3]: Element[682,737] name="path" selfClosing name[683,687] content[737,737] startTag[682,737]
          attributes[0]: Attribute[688,725] name="style" value="color:#000;fill-rule:nonzero;" name[688,693] value[695,724]
          attributes[1]: Attribute[726,735] name="d" value="m1,1z" name[726,727] value[729,734]
        childNodes[4]: Text[737,744] value="\n      "
        childNodes[5]: Element[744,761] name="path" selfClosing name[745,749] content[761,761] startTag[744,761]
          attributes: Attribute[750,759] name="d" value="m1,1z" name[750,751] value[753,758]
        childNodes[6]: Text[761,766] value="\n    "
      childNodes[6]: Text[770,775] value="\n    "
      childNodes[7]: Element[775,1032] name="g" name[776,777] content[873,1028] startTag[775,873] endTag[1028,1032]
        attributes: Attribute[778,872] name="style" value="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)" name[778,783] value[785,871]
        childNodes[0]: Text[873,880] value="\n      "
        childNodes[1]: Element[880,961] name="path" selfClosing name[881,885] content[961,961] startTag[880,961]
          attributes[0]: Attribute[886,949] name="style" value="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" name[886,891] value[893,948]
          attributes[1]: Attribute[950,959] name="d" value="m1,1z" name[950,951] value[953,958]
        childNodes[2]: Text[961,968] value="\n      "
        childNodes[3]: Element[968,1023] name="path" selfClosing name[969,973] content[1023,1023] startTag[968,1023]
          attributes[0]: Attribute[974,1011] name="style" value="color:#000;fill-rule:nonzero;" name[974,979] value[981,1010]
          attributes[1]: Attribute[1012,1021] name="d" value="m1,1z" name[1012,1013] value[1015,1020]
        childNodes[4]: Text[1023,1028] value="\n    "
      childNodes[8]: Text[1032,1037] value="\n    "
      childNodes[9]: Element[1037,1287] name="g" name[1038,1039] content[1115,1283] startTag[1037,1115] endTag[1283,1287]
        attributes: Attribute[1040,1114] name="style" value="text-anchor:stop;fill-rule:nonzero;marker:none;stroke-linecap:butt" name[1040,1045] value[1047,1113]
        childNodes[0]: Text[1115,1122] value="\n      "
        childNodes[1]: Element[1122,1203] name="path" selfClosing name[1123,1127] content[1203,1203] startTag[1122,1203]
          attributes[0]: Attribute[1128,1191] name="style" value="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" name[1128,1133] value[1135,1190]
          attributes[1]: Attribute[1192,1201] name="d" value="m1,1z" name[1192,1193] value[1195,1200]
        childNodes[2]: Text[1203,1210] value="\n      "
        childNodes[3]: Element[1210,1254] name="path" selfClosing name[1211,1215] content[1254,1254] startTag[1210,1254]
          attributes[0]: Attribute[1216,1242] name="style" value="fill-rule:nonzero;" name[1216,1221] value[1223,1241]
          attributes[1]: Attribute[1243,1252] name="d" value="m1,1z" name[1243,1244] value[1246,1251]
        childNodes[4]: Text[1254,1261] value="\n      "
        childNodes[5]: Element[1261,1278] name="path" selfClosing name[1262,1266] content[1278,1278] startTag[1261,1278]
          attributes: Attribute[1267,1276] name="d" value="m1,1z" name[1267,1268] value[1270,1275]
        childNodes[6]: Text[1278,1283] value="\n    "
      childNodes[10]: Text[1287,1290] value="\n  "
    childNodes[6]: Text[1294,1297] value="  \n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <path
  style="fill-rule:evenodd;stroke-linecap:butt;stroke-width:1.00;stroke:#000"
  d="m1,1z"
/>
  <path style="fill-rule:nonzero;stroke-linecap:butt;stroke:#000" d="m1,1z"/>
  <g style="stroke:#f00;marker:none">
    <path
  style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"
/>
    <path style="fill-rule:nonzero" d="m1,1z"/>
    <g
  style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)"
>
      <path
  style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"
/>
      <path style="color:#000;fill-rule:nonzero;" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
    <g
  style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)"
>
      <path
  style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"
/>
      <path style="color:#000;fill-rule:nonzero;" d="m1,1z"/>
    </g>
    <g style="text-anchor:stop;fill-rule:nonzero;marker:none;stroke-linecap:butt">
      <path
  style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"
/>
      <path style="fill-rule:nonzero;" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
  </g>  
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <path style="fill-rule:evenodd;stroke-linecap:butt;stroke-width:1.00;stroke:#000" d="m1,1z"/>
  <path style="fill-rule:nonzero;stroke-linecap:butt;stroke:#000" d="m1,1z"/>
  <g style="stroke:#f00;marker:none">
    <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
    <path style="fill-rule:nonzero" d="m1,1z"/>
    <g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="color:#000;fill-rule:nonzero;" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
    <g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="color:#000;fill-rule:nonzero;" d="m1,1z"/>
    </g>
    <g style="text-anchor:stop;fill-rule:nonzero;marker:none;stroke-linecap:butt">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="fill-rule:nonzero;" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
  </g>  
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <path style="fill-rule:evenodd;stroke-linecap:butt;stroke-width:1;stroke:#000" d="m1,1z"/>
  <path style="fill-rule:nonzero;stroke-linecap:butt;stroke:#000" d="m1,1z"/>
  <g style="stroke:red;marker:none">
    <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
    <path style="fill-rule:nonzero" d="m1,1z"/>
    <g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="color:#000;fill-rule:nonzero" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
    <g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="color:#000;fill-rule:nonzero" d="m1,1z"/>
    </g>
    <g style="text-anchor:stop;fill-rule:nonzero;marker:none;stroke-linecap:butt">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="fill-rule:nonzero" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
  </g>  
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m1 1z" fill-rule="evenodd" stroke="#000"/><path d="m1 1z" stroke="#000"/><g style="stroke:#f00;marker:none"><path d="m1 1z" style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt"/><path d="m1 1z"/><g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)"><path d="m1 1z" style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt"/><path d="m1 1z" fill-rule="nonzero" color="#000"/><path d="m1 1z"/></g><g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)"><path d="m1 1z" style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt"/><path d="m1 1z" fill-rule="nonzero" color="#000"/></g><g style="text-anchor:stop;fill-rule:nonzero;marker:none;stroke-linecap:butt"><path d="m1 1z" style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt"/><path d="m1 1z" fill-rule="nonzero"/><path d="m1 1z"/></g></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <path style="fill-rule:evenodd;stroke-linecap:butt;stroke-width:1.00;stroke:#000" d="m1,1z"/>
  <path style="fill-rule:nonzero;stroke-linecap:butt;stroke:#000" d="m1,1z"/>
  <g style="stroke:#f00;marker:none">
    <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
    <path style="fill-rule:nonzero" d="m1,1z"/>
    <g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="color:#000;fill-rule:nonzero;" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
    <g style="fill:#f0f;text-anchor:stop;fill-rule:evenodd;stroke-linecap:round;marker:url(#nirvana)">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="color:#000;fill-rule:nonzero;" d="m1,1z"/>
    </g>
    <g style="text-anchor:stop;fill-rule:nonzero;marker:none;stroke-linecap:butt">
      <path style="marker-start:none;fill-rule:evenodd;stroke-linecap:butt" d="m1,1z"/>
      <path style="fill-rule:nonzero;" d="m1,1z"/>
      <path d="m1,1z"/>
    </g>
  </g>  
</svg>

```
