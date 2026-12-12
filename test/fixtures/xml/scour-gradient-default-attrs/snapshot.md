## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,141] attr[157,159|161,166|160,161|166,167]" attr[168,170|172,173|171,172|173,174]" attr[175,177|179,180|178,179|180,181]' attr[182,184|186,190|185,186|190,191]' attr[192,194|196,199|195,196|199,200]' attr[201,214|216,233|215,216|233,234]" attr[235,247|249,252|248,249|252,253]" open[141,254|142,156] text[254,259] attr[265,271|273,274|272,273|274,275]" attr[276,286|288,293|287,288|293,294]" open[259,296|260,264|294,295]/ text[296,301] attr[307,313|315,316|314,315|316,317]" attr[318,328|330,335|329,330|335,336]" open[301,338|302,306|336,337]/ text[338,341] close[341,358|343,357] text[358,361] attr[377,379|381,387|380,381|387,388]" attr[389,391|393,396|392,393|396,397]' attr[398,411|413,430|412,413|430,431]" open[361,432|362,376] text[432,437] attr[443,449|451,452|450,451|452,453]" attr[454,464|466,471|465,466|471,472]" open[437,474|438,442|472,473]/ text[474,479] attr[485,491|493,494|492,493|494,495]" attr[496,506|508,513|507,508|513,514]" open[479,516|480,484|514,515]/ text[516,519] close[519,536|521,535] text[536,539] attr[555,557|559,565|558,559|565,566]" attr[567,569|571,572|570,571|572,573]' attr[574,587|589,603|588,589|603,604]" open[539,605|540,554] text[605,610] attr[616,622|624,625|623,624|625,626]" attr[627,637|639,644|638,639|644,645]" open[610,647|611,615|645,646]/ text[647,652] attr[658,664|666,667|665,666|667,668]" attr[669,679|681,686|680,681|686,687]" open[652,689|653,657|687,688]/ text[689,692] close[692,709|694,708] text[709,712] attr[728,730|732,737|731,732|737,738]" attr[739,749|751,757|750,751|757,758]" attr[759,761|763,766|762,763|766,767]" attr[768,770|772,775|771,772|775,776]" attr[777,778|780,783|779,780|783,784]" attr[785,787|789,792|788,789|792,793]" attr[794,796|798,801|797,798|801,802]" open[712,804|713,727|802,803]/ text[804,810] attr[816,821|823,826|822,823|826,827]" attr[828,834|836,839|835,836|839,840]" attr[841,845|847,858|846,847|858,859]" open[810,861|811,815|859,860]/ text[861,864] attr[870,875|877,880|876,877|880,881]" attr[882,888|890,893|889,890|893,894]" attr[895,899|901,913|900,901|913,914]" open[864,916|865,869|914,915]/ text[916,919] attr[925,930|932,935|931,932|935,936]" attr[937,943|945,948|944,945|948,949]" attr[950,954|956,968|955,956|968,969]" open[919,971|920,924|969,970]/ text[971,974] attr[980,985|987,989|986,987|989,990]" attr[991,997|999,1001|998,999|1001,1002]" attr[1003,1007|1009,1020|1008,1009|1020,1021]" open[974,1023|975,979|1021,1022]/ text[1023,1024] close[1024,1030|1026,1029] text[1030,1031] end=1031
```

## parses: tree

```
Document[0,1031]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,1030] name="svg" name[56,59] content[138,1024] startTag[55,138] endTag[1024,1030]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,141] value="\n  "
    childNodes[1]: Element[141,358] name="linearGradient" name[142,156] content[254,341] startTag[141,254] endTag[341,358]
      attributes[0]: Attribute[157,167] name="id" value="grad1" name[157,159] value[161,166]
      attributes[1]: Attribute[168,174] name="x1" value="0" name[168,170] value[172,173]
      attributes[2]: Attribute[175,181] name="y1" value="0" name[175,177] value[179,180]
      attributes[3]: Attribute[182,191] name="x2" value="100%" name[182,184] value[186,190]
      attributes[4]: Attribute[192,200] name="y2" value="0.0" name[192,194] value[196,199]
      attributes[5]: Attribute[201,234] name="gradientUnits" value="objectBoundingBox" name[201,214] value[216,233]
      attributes[6]: Attribute[235,253] name="spreadMethod" value="pad" name[235,247] value[249,252]
      childNodes[0]: Text[254,259] value="\n    "
      childNodes[1]: Element[259,296] name="stop" selfClosing name[260,264] content[296,296] startTag[259,296]
        attributes[0]: Attribute[265,275] name="offset" value="0" name[265,271] value[273,274]
        attributes[1]: Attribute[276,294] name="stop-color" value="black" name[276,286] value[288,293]
      childNodes[2]: Text[296,301] value="\n    "
      childNodes[3]: Element[301,338] name="stop" selfClosing name[302,306] content[338,338] startTag[301,338]
        attributes[0]: Attribute[307,317] name="offset" value="1" name[307,313] value[315,316]
        attributes[1]: Attribute[318,336] name="stop-color" value="white" name[318,328] value[330,335]
      childNodes[4]: Text[338,341] value="\n  "
    childNodes[2]: Text[358,361] value="\n  "
    childNodes[3]: Element[361,536] name="linearGradient" name[362,376] content[432,519] startTag[361,432] endTag[519,536]
      attributes[0]: Attribute[377,388] name="id" value="grad1b" name[377,379] value[381,387]
      attributes[1]: Attribute[389,397] name="x2" value="1.0" name[389,391] value[393,396]
      attributes[2]: Attribute[398,431] name="gradientUnits" value="objectBoundingBox" name[398,411] value[413,430]
      childNodes[0]: Text[432,437] value="\n    "
      childNodes[1]: Element[437,474] name="stop" selfClosing name[438,442] content[474,474] startTag[437,474]
        attributes[0]: Attribute[443,453] name="offset" value="0" name[443,449] value[451,452]
        attributes[1]: Attribute[454,472] name="stop-color" value="black" name[454,464] value[466,471]
      childNodes[2]: Text[474,479] value="\n    "
      childNodes[3]: Element[479,516] name="stop" selfClosing name[480,484] content[516,516] startTag[479,516]
        attributes[0]: Attribute[485,495] name="offset" value="1" name[485,491] value[493,494]
        attributes[1]: Attribute[496,514] name="stop-color" value="white" name[496,506] value[508,513]
      childNodes[4]: Text[516,519] value="\n  "
    childNodes[4]: Text[536,539] value="\n  "
    childNodes[5]: Element[539,709] name="linearGradient" name[540,554] content[605,692] startTag[539,605] endTag[692,709]
      attributes[0]: Attribute[555,566] name="id" value="grad1c" name[555,557] value[559,565]
      attributes[1]: Attribute[567,573] name="x2" value="1" name[567,569] value[571,572]
      attributes[2]: Attribute[574,604] name="gradientUnits" value="userSpaceOnUse" name[574,587] value[589,603]
      childNodes[0]: Text[605,610] value="\n    "
      childNodes[1]: Element[610,647] name="stop" selfClosing name[611,615] content[647,647] startTag[610,647]
        attributes[0]: Attribute[616,626] name="offset" value="0" name[616,622] value[624,625]
        attributes[1]: Attribute[627,645] name="stop-color" value="black" name[627,637] value[639,644]
      childNodes[2]: Text[647,652] value="\n    "
      childNodes[3]: Element[652,689] name="stop" selfClosing name[653,657] content[689,689] startTag[652,689]
        attributes[0]: Attribute[658,668] name="offset" value="1" name[658,664] value[666,667]
        attributes[1]: Attribute[669,687] name="stop-color" value="white" name[669,679] value[681,686]
      childNodes[4]: Text[689,692] value="\n  "
    childNodes[6]: Text[709,712] value="\n  "
    childNodes[7]: Element[712,804] name="radialGradient" selfClosing name[713,727] content[804,804] startTag[712,804]
      attributes[0]: Attribute[728,738] name="id" value="grad2" name[728,730] value[732,737]
      attributes[1]: Attribute[739,758] name="xlink:href" value="#grad1" name[739,749] value[751,757]
      attributes[2]: Attribute[759,767] name="cx" value="50%" name[759,761] value[763,766]
      attributes[3]: Attribute[768,776] name="cy" value="0.5" name[768,770] value[772,775]
      attributes[4]: Attribute[777,784] name="r" value="50%" name[777,778] value[780,783]
      attributes[5]: Attribute[785,793] name="fx" value="50%" name[785,787] value[789,792]
      attributes[6]: Attribute[794,802] name="fy" value="0.5" name[794,796] value[798,801]
    childNodes[8]: Text[804,810] value="\n  \n  "
    childNodes[9]: Element[810,861] name="rect" selfClosing name[811,815] content[861,861] startTag[810,861]
      attributes[0]: Attribute[816,827] name="width" value="100" name[816,821] value[823,826]
      attributes[1]: Attribute[828,840] name="height" value="100" name[828,834] value[836,839]
      attributes[2]: Attribute[841,859] name="fill" value="url(#grad1)" name[841,845] value[847,858]
    childNodes[10]: Text[861,864] value="\n  "
    childNodes[11]: Element[864,916] name="rect" selfClosing name[865,869] content[916,916] startTag[864,916]
      attributes[0]: Attribute[870,881] name="width" value="100" name[870,875] value[877,880]
      attributes[1]: Attribute[882,894] name="height" value="100" name[882,888] value[890,893]
      attributes[2]: Attribute[895,914] name="fill" value="url(#grad1b)" name[895,899] value[901,913]
    childNodes[12]: Text[916,919] value="\n  "
    childNodes[13]: Element[919,971] name="rect" selfClosing name[920,924] content[971,971] startTag[919,971]
      attributes[0]: Attribute[925,936] name="width" value="100" name[925,930] value[932,935]
      attributes[1]: Attribute[937,949] name="height" value="100" name[937,943] value[945,948]
      attributes[2]: Attribute[950,969] name="fill" value="url(#grad1c)" name[950,954] value[956,968]
    childNodes[14]: Text[971,974] value="\n  "
    childNodes[15]: Element[974,1023] name="rect" selfClosing name[975,979] content[1023,1023] startTag[974,1023]
      attributes[0]: Attribute[980,990] name="width" value="50" name[980,985] value[987,989]
      attributes[1]: Attribute[991,1002] name="height" value="50" name[991,997] value[999,1001]
      attributes[2]: Attribute[1003,1021] name="fill" value="url(#grad2)" name[1003,1007] value[1009,1020]
    childNodes[16]: Text[1023,1024] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <linearGradient
  id="grad1" x1="0" y1='0' x2='100%' y2='0.0' gradientUnits="objectBoundingBox"
  spreadMethod="pad"
>
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1b" x2='1.0' gradientUnits="objectBoundingBox">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1c" x2='1' gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <radialGradient
  id="grad2" xlink:href="#grad1" cx="50%" cy="0.5" r="50%" fx="50%" fy="0.5"
/>
  
  <rect width="100" height="100" fill="url(#grad1)"/>
  <rect width="100" height="100" fill="url(#grad1b)"/>
  <rect width="100" height="100" fill="url(#grad1c)"/>
  <rect width="50" height="50" fill="url(#grad2)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <linearGradient id="grad1" x1="0" y1="0" x2="100%" y2="0.0" gradientUnits="objectBoundingBox" spreadMethod="pad">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1b" x2="1.0" gradientUnits="objectBoundingBox">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1c" x2="1" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="50%" cy="0.5" r="50%" fx="50%" fy="0.5"/>
  
  <rect width="100" height="100" fill="url(#grad1)"/>
  <rect width="100" height="100" fill="url(#grad1b)"/>
  <rect width="100" height="100" fill="url(#grad1c)"/>
  <rect width="50" height="50" fill="url(#grad2)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="grad1" gradientUnits="objectBoundingBox" x2="100%" spreadMethod="pad" x1="0" y1="0" y2="0"><stop offset="0" stop-color="black"/><stop offset="1" stop-color="white"/></linearGradient><linearGradient id="grad1b" gradientUnits="objectBoundingBox" x2="1"><stop offset="0" stop-color="black"/><stop offset="1" stop-color="white"/></linearGradient><linearGradient id="grad1c" gradientUnits="userSpaceOnUse" x2="1"><stop offset="0" stop-color="black"/><stop offset="1" stop-color="white"/></linearGradient><radialGradient id="grad2" cx="50%" cy=".5" fx="50%" fy=".5" r="50%" xlink:href="#grad1"/><path d="M0 0h100v100H0z" fill="url(#grad1)"/><path d="M0 0h100v100H0z" fill="url(#grad1b)"/><path d="M0 0h100v100H0z" fill="url(#grad1c)"/><path d="M0 0H50V50H0z" fill="url(#grad2)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <linearGradient id="grad1" x1="0" y1="0" x2="100%" y2="0.0" gradientUnits="objectBoundingBox" spreadMethod="pad">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1b" x2="1.0" gradientUnits="objectBoundingBox">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1c" x2="1" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="50%" cy="0.5" r="50%" fx="50%" fy="0.5"/>
  
  <rect width="100" height="100" fill="url(#grad1)"/>
  <rect width="100" height="100" fill="url(#grad1b)"/>
  <rect width="100" height="100" fill="url(#grad1c)"/>
  <rect width="50" height="50" fill="url(#grad2)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <linearGradient id="grad1" x1="0" y1='0' x2='100%' y2='0.0' gradientUnits="objectBoundingBox" spreadMethod="pad">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1b" x2='1.0' gradientUnits="objectBoundingBox">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <linearGradient id="grad1c" x2='1' gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="black"/>
    <stop offset="1" stop-color="white"/>
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="50%" cy="0.5" r="50%" fx="50%" fy="0.5"/>
  
  <rect width="100" height="100" fill="url(#grad1)"/>
  <rect width="100" height="100" fill="url(#grad1b)"/>
  <rect width="100" height="100" fill="url(#grad1c)"/>
  <rect width="50" height="50" fill="url(#grad2)"/>
</svg>

```
