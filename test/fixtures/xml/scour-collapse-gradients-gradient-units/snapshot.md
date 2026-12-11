## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,139] open[139,145|140,144] text[145,148] attr[164,166|168,170|167,168|170,171]" attr[172,174|176,177|175,176|177,178]" attr[179,181|183,184|182,183|184,185]" attr[186,188|190,191|189,190|191,192]" attr[193,195|197,198|196,197|198,199]" attr[200,213|215,229|214,215|229,230]" open[148,231|149,163] text[231,236] attr[242,248|250,251|249,250|251,252]" attr[253,263|265,269|264,265|269,270]" open[236,273|237,241|271,272]/ text[273,278] attr[284,290|292,293|291,292|293,294]" attr[295,305|307,313|306,307|313,314]" open[278,317|279,283|315,316]/ text[317,320] close[320,337|322,336] text[337,340] attr[356,358|360,362|359,360|362,363]" attr[364,374|376,379|375,376|379,380]" attr[381,383|385,388|384,385|388,389]" attr[390,392|394,397|393,394|397,398]" attr[399,400|402,405|401,402|405,406]" attr[407,420|422,439|421,422|439,440]" open[340,442|341,355|440,441]/ text[442,443] close[443,450|445,449] text[450,451] attr[457,461|463,471|462,463|471,472]" attr[473,478|480,483|479,480|483,484]" attr[485,491|493,496|492,493|496,497]" open[451,499|452,456|497,498]/ text[499,500] close[500,506|502,505] text[506,507] end=507
```

## parses: tree

```
Document[0,507]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,506] name="svg" name[56,59] content[138,500] startTag[55,138] endTag[500,506]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,139] value="\n"
    childNodes[1]: Element[139,450] name="defs" name[140,144] content[145,443] startTag[139,145] endTag[443,450]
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
      childNodes[3]: Element[340,442] name="radialGradient" selfClosing name[341,355] content[442,442] startTag[340,442]
        attributes[0]: Attribute[356,363] name="id" value="g2" name[356,358] value[360,362]
        attributes[1]: Attribute[364,380] name="xlink:href" value="#g1" name[364,374] value[376,379]
        attributes[2]: Attribute[381,389] name="cx" value="50%" name[381,383] value[385,388]
        attributes[3]: Attribute[390,398] name="cy" value="50%" name[390,392] value[394,397]
        attributes[4]: Attribute[399,406] name="r" value="30%" name[399,400] value[402,405]
        attributes[5]: Attribute[407,440] name="gradientUnits" value="objectBoundingBox" name[407,420] value[422,439]
      childNodes[4]: Text[442,443] value="\n"
    childNodes[2]: Text[450,451] value="\n"
    childNodes[3]: Element[451,499] name="rect" selfClosing name[452,456] content[499,499] startTag[451,499]
      attributes[0]: Attribute[457,472] name="fill" value="url(#g2)" name[457,461] value[463,471]
      attributes[1]: Attribute[473,484] name="width" value="200" name[473,478] value[480,483]
      attributes[2]: Attribute[485,497] name="height" value="200" name[485,491] value[493,496]
    childNodes[4]: Text[499,500] value="\n"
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
  <radialGradient
  id="g2" xlink:href="#g1" cx="50%" cy="50%" r="30%"
  gradientUnits="objectBoundingBox"
/>
</defs>
<rect fill="url(#g2)" width="200" height="200"/>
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
  <radialGradient id="g2" xlink:href="#g1" cx="50%" cy="50%" r="30%" gradientUnits="objectBoundingBox"/>
</defs>
<rect fill="url(#g2)" width="200" height="200"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient gradientUnits="userSpaceOnUse" id="g1" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="blue"/><stop offset="1" stop-color="yellow"/></linearGradient><radialGradient gradientUnits="objectBoundingBox" id="g2" cx="50%" cy="50%" r="30%" xlink:href="#g1"/><path d="M0 0h200v200H0z" fill="url(#g2)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="g2" xlink:href="#g1" cx="50%" cy="50%" r="30%" gradientUnits="objectBoundingBox"/>
</defs>
<rect fill="url(#g2)" width="200" height="200"/>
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
  <radialGradient id="g2" xlink:href="#g1" cx="50%" cy="50%" r="30%" gradientUnits="objectBoundingBox"/>
</defs>
<rect fill="url(#g2)" width="200" height="200"/>
</svg>

```
