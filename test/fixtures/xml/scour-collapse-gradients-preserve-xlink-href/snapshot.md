## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,139] open[139,145|140,144] text[145,148] attr[164,166|168,170|167,168|170,171]" attr[172,174|176,177|175,176|177,178]" attr[179,181|183,184|182,183|184,185]" attr[186,188|190,191|189,190|191,192]" attr[193,195|197,198|196,197|198,199]" attr[200,213|215,229|214,215|229,230]" open[148,231|149,163] text[231,236] attr[242,248|250,251|249,250|251,252]" attr[253,263|265,269|264,265|269,270]" open[236,273|237,241|271,272]/ text[273,278] attr[284,290|292,293|291,292|293,294]" attr[295,305|307,313|306,307|313,314]" open[278,317|279,283|315,316]/ text[317,320] close[320,337|322,336] text[337,340] attr[356,358|360,362|359,360|362,363]" attr[364,374|376,379|375,376|379,380]" attr[381,383|385,388|384,385|388,389]" attr[390,392|394,397|393,394|397,398]" attr[399,400|402,404|401,402|404,405]" open[340,407|341,355|405,406]/ text[407,410] attr[426,428|430,432|429,430|432,433]" attr[434,444|446,449|445,446|449,450]" attr[451,453|455,458|454,455|458,459]" attr[460,462|464,467|463,464|467,468]" attr[469,470|472,474|471,472|474,475]" open[410,477|411,425|475,476]/ text[477,478] close[478,485|480,484] text[485,486] attr[492,496|498,506|497,498|506,507]" attr[508,513|515,518|514,515|518,519]" attr[520,526|528,531|527,528|531,532]" open[486,534|487,491|532,533]/ text[534,535] attr[541,545|547,555|546,547|555,556]" attr[557,562|564,567|563,564|567,568]" attr[569,575|577,580|576,577|580,581]" attr[582,583|585,588|584,585|588,589]" open[535,591|536,540|589,590]/ text[591,592] close[592,598|594,597] text[598,599] end=599
```

## parses: tree

```
Document[0,599]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,598] name="svg" name[56,59] content[138,592] startTag[55,138] endTag[592,598]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,139] value="\n"
    childNodes[1]: Element[139,485] name="defs" name[140,144] content[145,478] startTag[139,145] endTag[478,485]
      childNodes[0]: Text[145,148] value="\n  "
      childNodes[1]: Element[148,337] name="linearGradient" name[149,163] content[231,320] startTag[148,231] endTag[320,337]
        attributes[0]: Attribute[164,171] name="id" value="g1" name[164,166] value[168,170]
        attributes[1]: Attribute[172,178] name="x1" value="0" name[172,174] value[176,177]
        attributes[2]: Attribute[179,185] name="y1" value="0" name[179,181] value[183,184]
        attributes[3]: Attribute[186,192] name="x2" value="1" name[186,188] value[190,191]
        attributes[4]: Attribute[193,199] name="y2" value="0" name[193,195] value[197,198]
        attributes[5]: Attribute[200,230] name="gradientUnits" value="userSpaceOnUse" name[200,213] value[215,229]
        childNodes[0]: Text[231,236] value="\n    "
        childNodes[1]: Element[236,273] name="stop" selfClosing name[237,241] content[273,273] startTag[236,273]
          attributes[0]: Attribute[242,252] name="offset" value="0" name[242,248] value[250,251]
          attributes[1]: Attribute[253,270] name="stop-color" value="blue" name[253,263] value[265,269]
        childNodes[2]: Text[273,278] value="\n    "
        childNodes[3]: Element[278,317] name="stop" selfClosing name[279,283] content[317,317] startTag[278,317]
          attributes[0]: Attribute[284,294] name="offset" value="1" name[284,290] value[292,293]
          attributes[1]: Attribute[295,314] name="stop-color" value="yellow" name[295,305] value[307,313]
        childNodes[4]: Text[317,320] value="\n  "
      childNodes[2]: Text[337,340] value="\n  "
      childNodes[3]: Element[340,407] name="radialGradient" selfClosing name[341,355] content[407,407] startTag[340,407]
        attributes[0]: Attribute[356,363] name="id" value="g2" name[356,358] value[360,362]
        attributes[1]: Attribute[364,380] name="xlink:href" value="#g1" name[364,374] value[376,379]
        attributes[2]: Attribute[381,389] name="cx" value="100" name[381,383] value[385,388]
        attributes[3]: Attribute[390,398] name="cy" value="100" name[390,392] value[394,397]
        attributes[4]: Attribute[399,405] name="r" value="70" name[399,400] value[402,404]
      childNodes[4]: Text[407,410] value="\n  "
      childNodes[5]: Element[410,477] name="radialGradient" selfClosing name[411,425] content[477,477] startTag[410,477]
        attributes[0]: Attribute[426,433] name="id" value="g3" name[426,428] value[430,432]
        attributes[1]: Attribute[434,450] name="xlink:href" value="#g2" name[434,444] value[446,449]
        attributes[2]: Attribute[451,459] name="cx" value="100" name[451,453] value[455,458]
        attributes[3]: Attribute[460,468] name="cy" value="100" name[460,462] value[464,467]
        attributes[4]: Attribute[469,475] name="r" value="70" name[469,470] value[472,474]
      childNodes[6]: Text[477,478] value="\n"
    childNodes[2]: Text[485,486] value="\n"
    childNodes[3]: Element[486,534] name="rect" selfClosing name[487,491] content[534,534] startTag[486,534]
      attributes[0]: Attribute[492,507] name="fill" value="url(#g1)" name[492,496] value[498,506]
      attributes[1]: Attribute[508,519] name="width" value="200" name[508,513] value[515,518]
      attributes[2]: Attribute[520,532] name="height" value="200" name[520,526] value[528,531]
    childNodes[4]: Text[534,535] value="\n"
    childNodes[5]: Element[535,591] name="rect" selfClosing name[536,540] content[591,591] startTag[535,591]
      attributes[0]: Attribute[541,556] name="fill" value="url(#g3)" name[541,545] value[547,555]
      attributes[1]: Attribute[557,568] name="width" value="200" name[557,562] value[564,567]
      attributes[2]: Attribute[569,581] name="height" value="200" name[569,575] value[577,580]
      attributes[3]: Attribute[582,589] name="y" value="200" name[582,583] value[585,588]
    childNodes[6]: Text[591,592] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
<defs>
  <linearGradient
  id="g1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse"
>
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="g2" xlink:href="#g1" cx="100" cy="100" r="70"/>
  <radialGradient id="g3" xlink:href="#g2" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#g1)" width="200" height="200"/>
<rect fill="url(#g3)" width="200" height="200" y="200"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="g2" xlink:href="#g1" cx="100" cy="100" r="70"/>
  <radialGradient id="g3" xlink:href="#g2" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#g1)" width="200" height="200"/>
<rect fill="url(#g3)" width="200" height="200" y="200"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="g1" gradientUnits="userSpaceOnUse" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="blue"/><stop offset="1" stop-color="yellow"/></linearGradient><radialGradient id="g2" cx="100" cy="100" r="70" xlink:href="#g1"/><radialGradient id="g3" cx="100" cy="100" r="70" xlink:href="#g2"/><path d="M0 0h200v200H0z" fill="url(#g1)"/><path d="M0 200h200v200H0z" fill="url(#g3)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="g2" xlink:href="#g1" cx="100" cy="100" r="70"/>
  <radialGradient id="g3" xlink:href="#g2" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#g1)" width="200" height="200"/>
<rect fill="url(#g3)" width="200" height="200" y="200"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue" />
    <stop offset="1" stop-color="yellow" />
  </linearGradient>
  <radialGradient id="g2" xlink:href="#g1" cx="100" cy="100" r="70"/>
  <radialGradient id="g3" xlink:href="#g2" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#g1)" width="200" height="200"/>
<rect fill="url(#g3)" width="200" height="200" y="200"/>
</svg>

```
