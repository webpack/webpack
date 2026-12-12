## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[49,51|53,54|52,53|54,55]" open[41,56|42,48] attr[62,63|65,71|64,65|71,72]" open[56,74|57,61|72,73]/ close[74,83|76,82] text[83,84] attr[90,91|93,117|92,93|117,118]" open[84,120|85,89|118,119]/ text[120,121] close[121,127|123,126] text[127,128] end=128
```

## parses: tree

```
Document[0,128]
  childNodes: Element[0,127] name="svg" name[1,4] content[40,121] startTag[0,40] endTag[121,127]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,83] name="marker" name[42,48] content[56,74] startTag[41,56] endTag[74,83]
      attributes: Attribute[49,55] name="id" value="m" name[49,51] value[53,54]
      childNodes: Element[56,74] name="path" selfClosing name[57,61] content[74,74] startTag[56,74]
        attributes: Attribute[62,72] name="d" value="M0 0h1" name[62,63] value[65,71]
    childNodes[2]: Text[83,84] value="\n"
    childNodes[3]: Element[84,120] name="path" selfClosing name[85,89] content[120,120] startTag[84,120]
      attributes: Attribute[90,118] name="d" value="M0 0c2.761 0 5 2.239 5 5" name[90,91] value[93,117]
    childNodes[4]: Text[120,121] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<marker id="m"><path d="M0 0h1"/></marker>
<path d="M0 0c2.761 0 5 2.239 5 5"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"convertSvgCurvesToArcs":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><path d="M0 0h1"/></marker><path d="M0 0c2.761 0 5 2.239 5 5"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"convertSvgCurvesToArcs":true,"svgPrecision":1}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><path d="M0 0h1"/></marker><path d="M0 0c2.8 0 5 2.2 5 5"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<marker id="m"><path d="M0 0h1"/></marker>
<path d="M0 0c2.761 0 5 2.239 5 5"/>
</svg>

```
