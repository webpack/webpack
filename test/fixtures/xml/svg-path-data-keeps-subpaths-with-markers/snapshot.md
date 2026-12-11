## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[49,51|53,54|52,53|54,55]" open[41,56|42,48] attr[62,63|65,71|64,65|71,72]" open[56,74|57,61|72,73]/ close[74,83|76,82] text[83,84] attr[90,91|93,105|92,93|105,106]" open[84,108|85,89|106,107]/ text[108,109] close[109,115|111,114] text[115,116] end=116
```

## parses: tree

```
Document[0,116]
  childNodes: Element[0,115] name="svg" name[1,4] content[40,109] startTag[0,40] endTag[109,115]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,83] name="marker" name[42,48] content[56,74] startTag[41,56] endTag[74,83]
      attributes: Attribute[49,55] name="id" value="m" name[49,51] value[53,54]
      childNodes: Element[56,74] name="path" selfClosing name[57,61] content[74,74] startTag[56,74]
        attributes: Attribute[62,72] name="d" value="M0 0h1" name[62,63] value[65,71]
    childNodes[2]: Text[83,84] value="\n"
    childNodes[3]: Element[84,108] name="path" selfClosing name[85,89] content[108,108] startTag[84,108]
      attributes: Attribute[90,106] name="d" value="M10 50h30-30" name[90,91] value[93,105]
    childNodes[4]: Text[108,109] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<marker id="m"><path d="M0 0h1"/></marker>
<path d="M10 50h30-30"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><path d="M0 0h1"/></marker><path d="M10 50h30-30"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":1}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><path d="M0 0h1"/></marker><path d="M10 50h30-30"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<marker id="m"><path d="M0 0h1"/></marker>
<path d="M10 50h30-30"/>
</svg>

```
