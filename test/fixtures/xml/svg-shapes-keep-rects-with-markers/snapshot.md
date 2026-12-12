## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[49,51|53,54|52,53|54,55]" open[41,56|42,48] attr[62,63|65,71|64,65|71,72]" open[56,74|57,61|72,73]/ close[74,83|76,82] text[83,84] attr[90,95|97,99|96,97|99,100]" attr[101,107|109,111|108,109|111,112]" open[84,114|85,89|112,113]/ text[114,115] close[115,121|117,120] text[121,122] end=122
```

## parses: tree

```
Document[0,122]
  childNodes: Element[0,121] name="svg" name[1,4] content[40,115] startTag[0,40] endTag[115,121]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,83] name="marker" name[42,48] content[56,74] startTag[41,56] endTag[74,83]
      attributes: Attribute[49,55] name="id" value="m" name[49,51] value[53,54]
      childNodes: Element[56,74] name="path" selfClosing name[57,61] content[74,74] startTag[56,74]
        attributes: Attribute[62,72] name="d" value="M0 0h1" name[62,63] value[65,71]
    childNodes[2]: Text[83,84] value="\n"
    childNodes[3]: Element[84,114] name="rect" selfClosing name[85,89] content[114,114] startTag[84,114]
      attributes[0]: Attribute[90,100] name="width" value="32" name[90,95] value[97,99]
      attributes[1]: Attribute[101,112] name="height" value="32" name[101,107] value[109,111]
    childNodes[4]: Text[114,115] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<marker id="m"><path d="M0 0h1"/></marker>
<rect width="32" height="32"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><path d="M0 0h1"/></marker><rect width="32" height="32"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><path d="M0 0h1"/></marker><rect width="32" height="32"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<marker id="m"><path d="M0 0h1"/></marker>
<rect width="32" height="32"/>
</svg>

```
