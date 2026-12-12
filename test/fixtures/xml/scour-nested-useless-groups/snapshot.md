## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] open[96,99|97,98] text[99,101] attr[104,113|115,131|114,115|131,132]" open[101,133|102,103] text[133,136] attr[142,147|149,152|148,149|152,153]" attr[154,160|162,165|161,162|165,166]" attr[167,171|173,178|172,173|178,179]" open[136,182|137,141|180,181]/ text[182,185] attr[193,195|197,200|196,197|200,201]" attr[202,204|206,209|205,206|209,210]" attr[211,212|214,216|213,214|216,217]" attr[218,222|224,230|223,224|230,231]" open[185,234|186,192|232,233]/ text[234,236] close[236,240|238,239] text[240,241] close[241,245|243,244] text[245,246] close[246,252|248,251] text[252,253] end=253
```

## parses: tree

```
Document[0,253]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,252] name="svg" name[56,59] content[95,246] startTag[55,95] endTag[246,252]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,245] name="g" name[97,98] content[99,241] startTag[96,99] endTag[241,245]
      childNodes[0]: Text[99,101] value="\n "
      childNodes[1]: Element[101,240] name="g" name[102,103] content[133,236] startTag[101,133] endTag[236,240]
        attributes: Attribute[104,132] name="transform" value="translate(50,50)" name[104,113] value[115,131]
        childNodes[0]: Text[133,136] value="\n  "
        childNodes[1]: Element[136,182] name="rect" selfClosing name[137,141] content[182,182] startTag[136,182]
          attributes[0]: Attribute[142,153] name="width" value="300" name[142,147] value[149,152]
          attributes[1]: Attribute[154,166] name="height" value="200" name[154,160] value[162,165]
          attributes[2]: Attribute[167,179] name="fill" value="green" name[167,171] value[173,178]
        childNodes[2]: Text[182,185] value="\n  "
        childNodes[3]: Element[185,234] name="circle" selfClosing name[186,192] content[234,234] startTag[185,234]
          attributes[0]: Attribute[193,201] name="cx" value="200" name[193,195] value[197,200]
          attributes[1]: Attribute[202,210] name="cy" value="100" name[202,204] value[206,209]
          attributes[2]: Attribute[211,217] name="r" value="50" name[211,212] value[214,216]
          attributes[3]: Attribute[218,231] name="fill" value="yellow" name[218,222] value[224,230]
        childNodes[4]: Text[234,236] value="\n "
      childNodes[2]: Text[240,241] value="\n"
    childNodes[2]: Text[245,246] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<g>
 <g transform="translate(50,50)">
  <rect width="300" height="200" fill="green"/>
  <circle cx="200" cy="100" r="50" fill="yellow"/>
 </g>
</g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g>
 <g transform="translate(50,50)">
  <rect width="300" height="200" fill="green"/>
  <circle cx="200" cy="100" r="50" fill="yellow"/>
 </g>
</g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(50,50)"><path fill="green" d="M0 0h300v200H0"/><circle fill="yellow" cx="200" cy="100" r="50"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g>
 <g transform="translate(50,50)">
  <rect width="300" height="200" fill="green"/>
  <circle cx="200" cy="100" r="50" fill="yellow"/>
 </g>
</g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<g>
 <g transform="translate(50,50)">
  <rect width="300" height="200" fill="green" />
  <circle cx="200" cy="100" r="50" fill="yellow" />
 </g>
</g>
</svg>

```
