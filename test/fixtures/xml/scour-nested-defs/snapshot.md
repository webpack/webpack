## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] comment[55,112|59,109|55,59]<!-- text[112,113] attr[118,123|125,151|124,125|151,152]" attr[153,164|166,194|165,166|194,195]" open[113,196|114,117] text[196,198] open[198,204|199,203] text[204,207] open[207,213|208,212] text[213,217] attr[233,235|237,254|236,237|254,255]" open[217,256|218,232] text[256,261] attr[267,272|274,307|273,274|307,308]" attr[309,315|317,318|316,317|318,319]" open[261,321|262,266|319,320]/ text[321,326] attr[332,337|339,372|338,339|372,373]" attr[374,380|382,383|381,382|383,384]" open[326,386|327,331|384,385]/ text[386,390] close[390,407|392,406] text[407,410] close[410,417|412,416] text[417,420] attr[436,438|440,449|439,440|449,450]" attr[451,453|455,464|454,455|464,465]" attr[466,468|470,479|469,470|479,480]" attr[481,483|485,494|484,485|494,495]" attr[496,498|500,518|499,500|518,519]" attr[520,530|532,550|531,532|550,551]" attr[552,565|567,581|566,567|581,582]" attr[583,600|602,649|601,602|649,650]" open[420,652|421,435|650,651]/ text[652,654] close[654,661|656,660] text[661,663] attr[669,670|672,689|671,672|689,690]" attr[691,695|697,721|696,697|721,722]" open[663,724|664,668|722,723]/ text[724,725] close[725,731|727,730] text[731,732] end=732
```

## parses: tree

```
Document[0,732]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Comment[55,112] value=" Created with Inkscape (http://www.inkscape.org/) "
  childNodes[2]: Element[113,731] name="svg" name[114,117] content[196,725] startTag[113,196] endTag[725,731]
    attributes[0]: Attribute[118,152] name="xmlns" value="http://www.w3.org/2000/svg" name[118,123] value[125,151]
    attributes[1]: Attribute[153,195] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[153,164] value[166,194]
    childNodes[0]: Text[196,198] value="\n "
    childNodes[1]: Element[198,661] name="defs" name[199,203] content[204,654] startTag[198,204] endTag[654,661]
      childNodes[0]: Text[204,207] value="\n  "
      childNodes[1]: Element[207,417] name="defs" name[208,212] content[213,410] startTag[207,213] endTag[410,417]
        childNodes[0]: Text[213,217] value="\n   "
        childNodes[1]: Element[217,407] name="linearGradient" name[218,232] content[256,390] startTag[217,256] endTag[390,407]
          attributes: Attribute[233,255] name="id" value="linearGradient662" name[233,235] value[237,254]
          childNodes[0]: Text[256,261] value="\n    "
          childNodes[1]: Element[261,321] name="stop" selfClosing name[262,266] content[321,321] startTag[261,321]
            attributes[0]: Attribute[267,308] name="style" value="stop-color:#000000;stop-opacity:1" name[267,272] value[274,307]
            attributes[1]: Attribute[309,319] name="offset" value="0" name[309,315] value[317,318]
          childNodes[2]: Text[321,326] value="\n    "
          childNodes[3]: Element[326,386] name="stop" selfClosing name[327,331] content[386,386] startTag[326,386]
            attributes[0]: Attribute[332,373] name="style" value="stop-color:#0000ff;stop-opacity:1" name[332,337] value[339,372]
            attributes[1]: Attribute[374,384] name="offset" value="1" name[374,380] value[382,383]
          childNodes[4]: Text[386,390] value="\n   "
        childNodes[2]: Text[407,410] value="\n  "
      childNodes[2]: Text[417,420] value="\n  "
      childNodes[3]: Element[420,652] name="linearGradient" selfClosing name[421,435] content[652,652] startTag[420,652]
        attributes[0]: Attribute[436,450] name="x1" value="120.22393" name[436,438] value[440,449]
        attributes[1]: Attribute[451,465] name="y1" value="156.07137" name[451,453] value[455,464]
        attributes[2]: Attribute[466,480] name="x2" value="119.33763" name[466,468] value[470,479]
        attributes[3]: Attribute[481,495] name="y2" value="162.87338" name[481,483] value[485,494]
        attributes[4]: Attribute[496,519] name="id" value="linearGradient3211" name[496,498] value[500,518]
        attributes[5]: Attribute[520,551] name="xlink:href" value="#linearGradient662" name[520,530] value[532,550]
        attributes[6]: Attribute[552,582] name="gradientUnits" value="userSpaceOnUse" name[552,565] value[567,581]
        attributes[7]: Attribute[583,650] name="gradientTransform" value="matrix(0.789103,0,0,1.131232,0.366124,452.0845)" name[583,600] value[602,649]
      childNodes[4]: Text[652,654] value="\n "
    childNodes[2]: Text[661,663] value="\n "
    childNodes[3]: Element[663,724] name="path" selfClosing name[664,668] content[724,724] startTag[663,724]
      attributes[0]: Attribute[669,690] name="d" value="m50 50h50v50h-50z" name[669,670] value[672,689]
      attributes[1]: Attribute[691,722] name="fill" value="url(#linearGradient3211)" name[691,695] value[697,721]
    childNodes[4]: Text[724,725] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><!-- Created with Inkscape (http://www.inkscape.org/) --><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
 <defs>
  <defs>
   <linearGradient id="linearGradient662">
    <stop style="stop-color:#000000;stop-opacity:1" offset="0"/>
    <stop style="stop-color:#0000ff;stop-opacity:1" offset="1"/>
   </linearGradient>
  </defs>
  <linearGradient
  x1="120.22393" y1="156.07137" x2="119.33763" y2="162.87338"
  id="linearGradient3211" xlink:href="#linearGradient662"
  gradientUnits="userSpaceOnUse"
  gradientTransform="matrix(0.789103,0,0,1.131232,0.366124,452.0845)"
/>
 </defs>
 <path d="m50 50h50v50h-50z" fill="url(#linearGradient3211)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <defs>
   <linearGradient id="linearGradient662">
    <stop style="stop-color:#000000;stop-opacity:1" offset="0"/>
    <stop style="stop-color:#0000ff;stop-opacity:1" offset="1"/>
   </linearGradient>
  </defs>
  <linearGradient x1="120.22393" y1="156.07137" x2="119.33763" y2="162.87338" id="linearGradient3211" xlink:href="#linearGradient662" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.789103,0,0,1.131232,0.366124,452.0845)"/>
 </defs>
 <path d="m50 50h50v50h-50z" fill="url(#linearGradient3211)"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <defs>
   <linearGradient id="linearGradient662">
    <stop style="stop-color:#000;stop-opacity:1" offset="0"/>
    <stop style="stop-color:#00f;stop-opacity:1" offset="1"/>
   </linearGradient>
  </defs>
  <linearGradient x1="120.22393" y1="156.07137" x2="119.33763" y2="162.87338" id="linearGradient3211" xlink:href="#linearGradient662" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.789103,0,0,1.131232,0.366124,452.0845)"/>
 </defs>
 <path d="m50 50h50v50h-50z" fill="url(#linearGradient3211)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="linearGradient3211" gradientTransform="matrix(.789103 0 0 1.131232 .366124 452.0845)" gradientUnits="userSpaceOnUse" x1="120.22393" x2="119.33763" xlink:href="#linearGradient662" y1="156.07137" y2="162.87338"/><linearGradient id="linearGradient662"><stop offset="0" style="stop-color:#000000;stop-opacity:1"/><stop offset="1" style="stop-color:#0000ff;stop-opacity:1"/></linearGradient><path d="m50 50h50v50h-50z" fill="url(#linearGradient3211)"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <defs>
   <linearGradient id="linearGradient662">
    <stop style="stop-color:#000000;stop-opacity:1" offset="0"/>
    <stop style="stop-color:#0000ff;stop-opacity:1" offset="1"/>
   </linearGradient>
  </defs>
  <linearGradient x1="120.22393" y1="156.07137" x2="119.33763" y2="162.87338" id="linearGradient3211" xlink:href="#linearGradient662" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.789103,0,0,1.131232,0.366124,452.0845)"/>
 </defs>
 <path d="m50 50h50v50h-50z" fill="url(#linearGradient3211)"/>
</svg>

```
