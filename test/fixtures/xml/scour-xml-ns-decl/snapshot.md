## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[64,73|75,101|74,75|101,102]" attr[103,112|114,157|113,114|157,158]" attr[159,167|169,199|168,169|199,200]" attr[201,212|214,242|213,214|242,243]" attr[244,252|254,286|253,254|286,287]" open[55,288|56,63] text[288,291] attr[300,302|304,308|303,304|308,309]" open[291,310|292,299] text[310,314] attr[323,325|327,332|326,327|332,333]" attr[334,343|345,345|344,345|345,346]" open[314,347|315,322] text[347,352] attr[363,365|367,374|366,367|374,375]" open[352,376|353,362] text[376,389] close[389,401|391,400] text[401,406] attr[415,417|419,424|418,419|424,425]" attr[426,438|440,478|439,440|478,479]" open[406,481|407,414|479,480]/ text[481,486] attr[496,498|500,509|499,500|509,510]" open[486,511|487,495] text[511,529] close[529,540|531,539] text[540,545] attr[554,556|558,566|557,558|566,567]" open[545,568|546,553] text[568,578] close[578,588|580,587] text[588,593] attr[605,607|609,620|608,609|620,621]" open[593,622|594,604] text[622,628] attr[638,640|642,651|641,642|651,652]" open[628,653|629,637] text[653,660] attr[670,672|674,683|673,674|683,684]" open[660,685|661,669] text[685,700] close[700,711|702,710] text[711,717] close[717,728|719,727] text[728,733] close[733,746|735,745] text[746,751] attr[763,765|767,778|766,767|778,779]" attr[780,792|794,833|793,794|833,834]" open[751,836|752,762|834,835]/ text[836,841] attr[857,859|861,876|860,861|876,877]" open[841,878|842,856] text[878,884] attr[894,896|898,907|897,898|907,908]" open[884,909|885,893] text[909,916] attr[926,928|930,939|929,930|939,940]" open[916,941|917,925] text[941,968] close[968,979|970,978] text[979,985] close[985,996|987,995] text[996,1001] close[1001,1018|1003,1017] text[1018,1023] attr[1039,1041|1043,1058|1042,1043|1058,1059]" open[1023,1060|1024,1038] text[1060,1123] close[1123,1140|1125,1139] text[1140,1145] attr[1157,1159|1161,1172|1160,1161|1172,1173]" open[1145,1174|1146,1156] text[1174,1216] close[1216,1229|1218,1228] text[1229,1233] close[1233,1243|1235,1242] text[1243,1247] attr[1259,1261|1263,1274|1262,1263|1274,1275]" attr[1276,1285|1287,1326|1286,1287|1326,1327]" open[1247,1328|1248,1258] text[1328,1333] attr[1345,1347|1349,1360|1348,1349|1360,1361]" attr[1362,1374|1376,1415|1375,1376|1415,1416]" open[1333,1418|1334,1344|1416,1417]/ text[1418,1423] attr[1435,1437|1439,1450|1438,1439|1450,1451]" attr[1452,1464|1466,1505|1465,1466|1505,1506]" open[1423,1508|1424,1434|1506,1507]/ text[1508,1513] attr[1525,1527|1529,1540|1528,1529|1540,1541]" attr[1542,1554|1556,1598|1555,1556|1598,1599]" open[1513,1601|1514,1524|1599,1600]/ text[1601,1605] close[1605,1618|1607,1617] text[1618,1621] close[1621,1631|1623,1630] text[1631,1634] attr[1644,1649|1651,1654|1650,1651|1654,1655]" attr[1656,1662|1664,1667|1663,1664|1667,1668]" open[1634,1671|1635,1643|1669,1670]/ text[1671,1672] close[1672,1682|1674,1681] text[1682,1683] end=1683
```

## parses: tree

```
Document[0,1683]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,1682] name="svg:svg" name[56,63] content[288,1672] startTag[55,288] endTag[1672,1682]
    attributes[0]: Attribute[64,102] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[64,73] value[75,101]
    attributes[1]: Attribute[103,158] name="xmlns:rdf" value="http://www.w3.org/1999/02/22-rdf-syntax-ns#" name[103,112] value[114,157]
    attributes[2]: Attribute[159,200] name="xmlns:cc" value="http://creativecommons.org/ns#" name[159,167] value[169,199]
    attributes[3]: Attribute[201,243] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[201,212] value[214,242]
    attributes[4]: Attribute[244,287] name="xmlns:dc" value="http://purl.org/dc/elements/1.1/" name[244,252] value[254,286]
    childNodes[0]: Text[288,291] value="\n  "
    childNodes[1]: Element[291,1631] name="rdf:RDF" name[292,299] content[310,1621] startTag[291,310] endTag[1621,1631]
      attributes: Attribute[300,309] name="id" value="RDF5" name[300,302] value[304,308]
      childNodes[0]: Text[310,314] value="\n   "
      childNodes[1]: Element[314,1243] name="cc:Work" name[315,322] content[347,1233] startTag[314,347] endTag[1233,1243]
        attributes[0]: Attribute[323,333] name="id" value="Work6" name[323,325] value[327,332]
        attributes[1]: Attribute[334,346] name="rdf:about" name[334,343] value[345,345]
        childNodes[0]: Text[347,352] value="\n    "
        childNodes[1]: Element[352,401] name="dc:format" name[353,362] content[376,389] startTag[352,376] endTag[389,401]
          attributes: Attribute[363,375] name="id" value="format7" name[363,365] value[367,374]
          childNodes: Text[376,389] value="image/svg+xml"
        childNodes[2]: Text[401,406] value="\n    "
        childNodes[3]: Element[406,481] name="dc:type" selfClosing name[407,414] content[481,481] startTag[406,481]
          attributes[0]: Attribute[415,425] name="id" value="type9" name[415,417] value[419,424]
          attributes[1]: Attribute[426,479] name="rdf:resource" value="http://purl.org/dc/dcmitype/StillImage" name[426,438] value[440,478]
        childNodes[4]: Text[481,486] value="\n    "
        childNodes[5]: Element[486,540] name="dc:title" name[487,495] content[511,529] startTag[486,511] endTag[529,540]
          attributes: Attribute[496,510] name="id" value="title6241" name[496,498] value[500,509]
          childNodes: Text[511,529] value="Open Clip Art Logo"
        childNodes[6]: Text[540,545] value="\n    "
        childNodes[7]: Element[545,588] name="dc:date" name[546,553] content[568,578] startTag[545,568] endTag[578,588]
          attributes: Attribute[554,567] name="id" value="date6243" name[554,556] value[558,566]
          childNodes: Text[568,578] value="10-01-2004"
        childNodes[8]: Text[588,593] value="\n    "
        childNodes[9]: Element[593,746] name="dc:creator" name[594,604] content[622,733] startTag[593,622] endTag[733,746]
          attributes: Attribute[605,621] name="id" value="creator6245" name[605,607] value[609,620]
          childNodes[0]: Text[622,628] value="\n     "
          childNodes[1]: Element[628,728] name="cc:Agent" name[629,637] content[653,717] startTag[628,653] endTag[717,728]
            attributes: Attribute[638,652] name="id" value="Agent6246" name[638,640] value[642,651]
            childNodes[0]: Text[653,660] value="\n      "
            childNodes[1]: Element[660,711] name="dc:title" name[661,669] content[685,700] startTag[660,685] endTag[700,711]
              attributes: Attribute[670,684] name="id" value="title6247" name[670,672] value[674,683]
              childNodes: Text[685,700] value="Andreas Nilsson"
            childNodes[2]: Text[711,717] value="\n     "
          childNodes[2]: Text[728,733] value="\n    "
        childNodes[10]: Text[746,751] value="\n    "
        childNodes[11]: Element[751,836] name="cc:license" selfClosing name[752,762] content[836,836] startTag[751,836]
          attributes[0]: Attribute[763,779] name="id" value="license6249" name[763,765] value[767,778]
          attributes[1]: Attribute[780,834] name="rdf:resource" value="http://web.resource.org/cc/PublicDomain" name[780,792] value[794,833]
        childNodes[12]: Text[836,841] value="\n    "
        childNodes[13]: Element[841,1018] name="dc:contributor" name[842,856] content[878,1001] startTag[841,878] endTag[1001,1018]
          attributes: Attribute[857,877] name="id" value="contributor6254" name[857,859] value[861,876]
          childNodes[0]: Text[878,884] value="\n     "
          childNodes[1]: Element[884,996] name="cc:Agent" name[885,893] content[909,985] startTag[884,909] endTag[985,996]
            attributes: Attribute[894,908] name="id" value="Agent6255" name[894,896] value[898,907]
            childNodes[0]: Text[909,916] value="\n      "
            childNodes[1]: Element[916,979] name="dc:title" name[917,925] content[941,968] startTag[916,941] endTag[968,979]
              attributes: Attribute[926,940] name="id" value="title6256" name[926,928] value[930,939]
              childNodes: Text[941,968] value="Jon Phillips, Tobias Jakobs"
            childNodes[2]: Text[979,985] value="\n     "
          childNodes[2]: Text[996,1001] value="\n    "
        childNodes[14]: Text[1018,1023] value="\n    "
        childNodes[15]: Element[1023,1140] name="dc:description" name[1024,1038] content[1060,1123] startTag[1023,1060] endTag[1123,1140]
          attributes: Attribute[1039,1059] name="id" value="description6258" name[1039,1041] value[1043,1058]
          childNodes: Text[1060,1123] value="This is one version of the official Open Clip Art Library logo."
        childNodes[16]: Text[1140,1145] value="\n    "
        childNodes[17]: Element[1145,1229] name="dc:subject" name[1146,1156] content[1174,1216] startTag[1145,1174] endTag[1216,1229]
          attributes: Attribute[1157,1173] name="id" value="subject6260" name[1157,1159] value[1161,1172]
          childNodes: Text[1174,1216] value="logo, open clip art library logo, logotype"
        childNodes[18]: Text[1229,1233] value="\n   "
      childNodes[2]: Text[1243,1247] value="\n   "
      childNodes[3]: Element[1247,1618] name="cc:License" name[1248,1258] content[1328,1605] startTag[1247,1328] endTag[1605,1618]
        attributes[0]: Attribute[1259,1275] name="id" value="License6250" name[1259,1261] value[1263,1274]
        attributes[1]: Attribute[1276,1327] name="rdf:about" value="http://web.resource.org/cc/PublicDomain" name[1276,1285] value[1287,1326]
        childNodes[0]: Text[1328,1333] value="\n    "
        childNodes[1]: Element[1333,1418] name="cc:permits" selfClosing name[1334,1344] content[1418,1418] startTag[1333,1418]
          attributes[0]: Attribute[1345,1361] name="id" value="permits6251" name[1345,1347] value[1349,1360]
          attributes[1]: Attribute[1362,1416] name="rdf:resource" value="http://web.resource.org/cc/Reproduction" name[1362,1374] value[1376,1415]
        childNodes[2]: Text[1418,1423] value="\n    "
        childNodes[3]: Element[1423,1508] name="cc:permits" selfClosing name[1424,1434] content[1508,1508] startTag[1423,1508]
          attributes[0]: Attribute[1435,1451] name="id" value="permits6252" name[1435,1437] value[1439,1450]
          attributes[1]: Attribute[1452,1506] name="rdf:resource" value="http://web.resource.org/cc/Distribution" name[1452,1464] value[1466,1505]
        childNodes[4]: Text[1508,1513] value="\n    "
        childNodes[5]: Element[1513,1601] name="cc:permits" selfClosing name[1514,1524] content[1601,1601] startTag[1513,1601]
          attributes[0]: Attribute[1525,1541] name="id" value="permits6253" name[1525,1527] value[1529,1540]
          attributes[1]: Attribute[1542,1599] name="rdf:resource" value="http://web.resource.org/cc/DerivativeWorks" name[1542,1554] value[1556,1598]
        childNodes[6]: Text[1601,1605] value="\n   "
      childNodes[4]: Text[1618,1621] value="\n  "
    childNodes[2]: Text[1631,1634] value="\n  "
    childNodes[3]: Element[1634,1671] name="svg:rect" selfClosing name[1635,1643] content[1671,1671] startTag[1634,1671]
      attributes[0]: Attribute[1644,1655] name="width" value="200" name[1644,1649] value[1651,1654]
      attributes[1]: Attribute[1656,1668] name="height" value="100" name[1656,1662] value[1664,1667]
    childNodes[4]: Text[1671,1672] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg:svg
  xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
  xmlns:cc="http://creativecommons.org/ns#"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
>
  <rdf:RDF id="RDF5">
   <cc:Work id="Work6" rdf:about="">
    <dc:format id="format7">image/svg+xml</dc:format>
    <dc:type id="type9" rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:title id="title6241">Open Clip Art Logo</dc:title>
    <dc:date id="date6243">10-01-2004</dc:date>
    <dc:creator id="creator6245">
     <cc:Agent id="Agent6246">
      <dc:title id="title6247">Andreas Nilsson</dc:title>
     </cc:Agent>
    </dc:creator>
    <cc:license
  id="license6249" rdf:resource="http://web.resource.org/cc/PublicDomain"
/>
    <dc:contributor id="contributor6254">
     <cc:Agent id="Agent6255">
      <dc:title id="title6256">Jon Phillips, Tobias Jakobs</dc:title>
     </cc:Agent>
    </dc:contributor>
    <dc:description id="description6258">This is one version of the official Open Clip Art Library logo.</dc:description>
    <dc:subject id="subject6260">logo, open clip art library logo, logotype</dc:subject>
   </cc:Work>
   <cc:License
  id="License6250" rdf:about="http://web.resource.org/cc/PublicDomain"
>
    <cc:permits
  id="permits6251" rdf:resource="http://web.resource.org/cc/Reproduction"
/>
    <cc:permits
  id="permits6252" rdf:resource="http://web.resource.org/cc/Distribution"
/>
    <cc:permits
  id="permits6253" rdf:resource="http://web.resource.org/cc/DerivativeWorks"
/>
   </cc:License>
  </rdf:RDF>
  <svg:rect width="200" height="100"/>
</svg:svg>
```

## prints {"mode":"minify"}: code

```
<svg:svg xmlns:svg="http://www.w3.org/2000/svg" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:cc="http://creativecommons.org/ns#" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <rdf:RDF id="RDF5">
   <cc:Work id="Work6" rdf:about="">
    <dc:format id="format7">image/svg+xml</dc:format>
    <dc:type id="type9" rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:title id="title6241">Open Clip Art Logo</dc:title>
    <dc:date id="date6243">10-01-2004</dc:date>
    <dc:creator id="creator6245">
     <cc:Agent id="Agent6246">
      <dc:title id="title6247">Andreas Nilsson</dc:title>
     </cc:Agent>
    </dc:creator>
    <cc:license id="license6249" rdf:resource="http://web.resource.org/cc/PublicDomain"/>
    <dc:contributor id="contributor6254">
     <cc:Agent id="Agent6255">
      <dc:title id="title6256">Jon Phillips, Tobias Jakobs</dc:title>
     </cc:Agent>
    </dc:contributor>
    <dc:description id="description6258">This is one version of the official Open Clip Art Library logo.</dc:description>
    <dc:subject id="subject6260">logo, open clip art library logo, logotype</dc:subject>
   </cc:Work>
   <cc:License id="License6250" rdf:about="http://web.resource.org/cc/PublicDomain">
    <cc:permits id="permits6251" rdf:resource="http://web.resource.org/cc/Reproduction"/>
    <cc:permits id="permits6252" rdf:resource="http://web.resource.org/cc/Distribution"/>
    <cc:permits id="permits6253" rdf:resource="http://web.resource.org/cc/DerivativeWorks"/>
   </cc:License>
  </rdf:RDF>
  <svg:rect width="200" height="100"/>
</svg:svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg:svg xmlns:cc="http://creativecommons.org/ns#" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:svg="http://www.w3.org/2000/svg"><rdf:RDF id="RDF5">
   <cc:Work id="Work6" rdf:about="">
    <dc:format id="format7">image/svg+xml</dc:format>
    <dc:type id="type9" rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:title id="title6241">Open Clip Art Logo</dc:title>
    <dc:date id="date6243">10-01-2004</dc:date>
    <dc:creator id="creator6245">
     <cc:Agent id="Agent6246">
      <dc:title id="title6247">Andreas Nilsson</dc:title>
     </cc:Agent>
    </dc:creator>
    <cc:license id="license6249" rdf:resource="http://web.resource.org/cc/PublicDomain"/>
    <dc:contributor id="contributor6254">
     <cc:Agent id="Agent6255">
      <dc:title id="title6256">Jon Phillips, Tobias Jakobs</dc:title>
     </cc:Agent>
    </dc:contributor>
    <dc:description id="description6258">This is one version of the official Open Clip Art Library logo.</dc:description>
    <dc:subject id="subject6260">logo, open clip art library logo, logotype</dc:subject>
   </cc:Work>
   <cc:License id="License6250" rdf:about="http://web.resource.org/cc/PublicDomain">
    <cc:permits id="permits6251" rdf:resource="http://web.resource.org/cc/Reproduction"/>
    <cc:permits id="permits6252" rdf:resource="http://web.resource.org/cc/Distribution"/>
    <cc:permits id="permits6253" rdf:resource="http://web.resource.org/cc/DerivativeWorks"/>
   </cc:License>
  </rdf:RDF><svg:path d="M0 0h200v100H0"/></svg:svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg:svg xmlns:svg="http://www.w3.org/2000/svg" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:cc="http://creativecommons.org/ns#" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <rdf:RDF id="RDF5">
   <cc:Work id="Work6" rdf:about="">
    <dc:format id="format7">image/svg+xml</dc:format>
    <dc:type id="type9" rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:title id="title6241">Open Clip Art Logo</dc:title>
    <dc:date id="date6243">10-01-2004</dc:date>
    <dc:creator id="creator6245">
     <cc:Agent id="Agent6246">
      <dc:title id="title6247">Andreas Nilsson</dc:title>
     </cc:Agent>
    </dc:creator>
    <cc:license id="license6249" rdf:resource="http://web.resource.org/cc/PublicDomain"/>
    <dc:contributor id="contributor6254">
     <cc:Agent id="Agent6255">
      <dc:title id="title6256">Jon Phillips, Tobias Jakobs</dc:title>
     </cc:Agent>
    </dc:contributor>
    <dc:description id="description6258">This is one version of the official Open Clip Art Library logo.</dc:description>
    <dc:subject id="subject6260">logo, open clip art library logo, logotype</dc:subject>
   </cc:Work>
   <cc:License id="License6250" rdf:about="http://web.resource.org/cc/PublicDomain">
    <cc:permits id="permits6251" rdf:resource="http://web.resource.org/cc/Reproduction"/>
    <cc:permits id="permits6252" rdf:resource="http://web.resource.org/cc/Distribution"/>
    <cc:permits id="permits6253" rdf:resource="http://web.resource.org/cc/DerivativeWorks"/>
   </cc:License>
  </rdf:RDF>
  <svg:rect width="200" height="100"/>
</svg:svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg:svg xmlns:svg="http://www.w3.org/2000/svg" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:cc="http://creativecommons.org/ns#" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <rdf:RDF id="RDF5">
   <cc:Work id="Work6" rdf:about="">
    <dc:format id="format7">image/svg+xml</dc:format>
    <dc:type id="type9" rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:title id="title6241">Open Clip Art Logo</dc:title>
    <dc:date id="date6243">10-01-2004</dc:date>
    <dc:creator id="creator6245">
     <cc:Agent id="Agent6246">
      <dc:title id="title6247">Andreas Nilsson</dc:title>
     </cc:Agent>
    </dc:creator>
    <cc:license id="license6249" rdf:resource="http://web.resource.org/cc/PublicDomain"/>
    <dc:contributor id="contributor6254">
     <cc:Agent id="Agent6255">
      <dc:title id="title6256">Jon Phillips, Tobias Jakobs</dc:title>
     </cc:Agent>
    </dc:contributor>
    <dc:description id="description6258">This is one version of the official Open Clip Art Library logo.</dc:description>
    <dc:subject id="subject6260">logo, open clip art library logo, logotype</dc:subject>
   </cc:Work>
   <cc:License id="License6250" rdf:about="http://web.resource.org/cc/PublicDomain">
    <cc:permits id="permits6251" rdf:resource="http://web.resource.org/cc/Reproduction"/>
    <cc:permits id="permits6252" rdf:resource="http://web.resource.org/cc/Distribution"/>
    <cc:permits id="permits6253" rdf:resource="http://web.resource.org/cc/DerivativeWorks"/>
   </cc:License>
  </rdf:RDF>
  <svg:rect width="200" height="100" />
</svg:svg>

```
