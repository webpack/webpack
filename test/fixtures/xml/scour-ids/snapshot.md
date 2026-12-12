## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,62|64,68|63,64|68,69]" attr[70,75|77,103|76,77|103,104]" attr[105,111|113,116|112,113|116,117]" attr[118,123|125,128|124,125|128,129]" attr[130,137|139,150|138,139|150,151]" open[55,152|56,59] text[152,155] open[155,161|156,160] text[161,166] attr[182,184|186,201|185,186|201,202]" open[166,203|167,181] text[203,210] attr[216,222|224,225|223,224|225,226]" open[210,228|211,215|226,227]/ text[228,235] attr[241,247|249,250|248,249|250,251]" attr[252,262|264,268|263,264|268,269]" open[235,271|236,240|269,270]/ text[271,276] close[276,293|278,292] text[293,296] close[296,303|298,302] text[303,306] attr[309,311|313,319|312,313|319,320]" open[306,321|307,308] text[321,326] attr[332,334|336,341|335,336|341,342]" attr[343,349|351,353|350,351|353,354]" attr[355,360|362,364|361,362|364,365]" attr[366,367|369,371|368,369|371,372]" attr[373,374|376,378|375,376|378,379]" attr[380,384|386,407|385,386|407,408]" open[326,410|327,331|408,409]/ text[410,413] close[413,417|415,416] text[417,418] close[418,424|420,423] text[424,425] end=425
```

## parses: tree

```
Document[0,425]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,424] name="svg" name[56,59] content[152,418] startTag[55,152] endTag[418,424]
    attributes[0]: Attribute[60,69] name="id" value="svg1" name[60,62] value[64,68]
    attributes[1]: Attribute[70,104] name="xmlns" value="http://www.w3.org/2000/svg" name[70,75] value[77,103]
    attributes[2]: Attribute[105,117] name="height" value="100" name[105,111] value[113,116]
    attributes[3]: Attribute[118,129] name="width" value="100" name[118,123] value[125,128]
    attributes[4]: Attribute[130,151] name="viewBox" value="0 0 100 100" name[130,137] value[139,150]
    childNodes[0]: Text[152,155] value="\n  "
    childNodes[1]: Element[155,303] name="defs" name[156,160] content[161,296] startTag[155,161] endTag[296,303]
      childNodes[0]: Text[161,166] value="\n    "
      childNodes[1]: Element[166,293] name="linearGradient" name[167,181] content[203,276] startTag[166,203] endTag[276,293]
        attributes: Attribute[182,202] name="id" value="linearGradient1" name[182,184] value[186,201]
        childNodes[0]: Text[203,210] value="\n      "
        childNodes[1]: Element[210,228] name="stop" selfClosing name[211,215] content[228,228] startTag[210,228]
          attributes: Attribute[216,226] name="offset" value="0" name[216,222] value[224,225]
        childNodes[2]: Text[228,235] value="\n      "
        childNodes[3]: Element[235,271] name="stop" selfClosing name[236,240] content[271,271] startTag[235,271]
          attributes[0]: Attribute[241,251] name="offset" value="1" name[241,247] value[249,250]
          attributes[1]: Attribute[252,269] name="stop-color" value="blue" name[252,262] value[264,268]
        childNodes[4]: Text[271,276] value="\n    "
      childNodes[2]: Text[293,296] value="\n  "
    childNodes[2]: Text[303,306] value="\n  "
    childNodes[3]: Element[306,417] name="g" name[307,308] content[321,413] startTag[306,321] endTag[413,417]
      attributes: Attribute[309,320] name="id" value="layer1" name[309,311] value[313,319]
      childNodes[0]: Text[321,326] value="\n    "
      childNodes[1]: Element[326,410] name="rect" selfClosing name[327,331] content[410,410] startTag[326,410]
        attributes[0]: Attribute[332,342] name="id" value="rect1" name[332,334] value[336,341]
        attributes[1]: Attribute[343,354] name="height" value="50" name[343,349] value[351,353]
        attributes[2]: Attribute[355,365] name="width" value="50" name[355,360] value[362,364]
        attributes[3]: Attribute[366,372] name="x" value="10" name[366,367] value[369,371]
        attributes[4]: Attribute[373,379] name="y" value="10" name[373,374] value[376,378]
        attributes[5]: Attribute[380,408] name="fill" value="url(#linearGradient1)" name[380,384] value[386,407]
      childNodes[2]: Text[410,413] value="\n  "
    childNodes[4]: Text[417,418] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  id="svg1" xmlns="http://www.w3.org/2000/svg" height="100" width="100"
  viewBox="0 0 100 100"
>
  <defs>
    <linearGradient id="linearGradient1">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
  </defs>
  <g id="layer1">
    <rect
  id="rect1" height="50" width="50" x="10" y="10" fill="url(#linearGradient1)"
/>
  </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg id="svg1" xmlns="http://www.w3.org/2000/svg" height="100" width="100" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="linearGradient1">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
  </defs>
  <g id="layer1">
    <rect id="rect1" height="50" width="50" x="10" y="10" fill="url(#linearGradient1)"/>
  </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg id="svg1" height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg"><linearGradient id="linearGradient1"><stop offset="0"/><stop offset="1" stop-color="blue"/></linearGradient><g id="layer1"><path id="rect1" d="M10 10H60V60H10z" fill="url(#linearGradient1)"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg id="svg1" xmlns="http://www.w3.org/2000/svg" height="100" width="100" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="linearGradient1">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
  </defs>
  <g id="layer1">
    <rect id="rect1" height="50" width="50" x="10" y="10" fill="url(#linearGradient1)"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg id="svg1" xmlns="http://www.w3.org/2000/svg" height="100" width="100" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="linearGradient1">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
  </defs>
  <g id="layer1">
    <rect id="rect1" height="50" width="50" x="10" y="10" fill="url(#linearGradient1)"/>
  </g>
</svg>

```
