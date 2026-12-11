## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,91] close[91,99|93,98] open[99,106|100,104|104,105]/ close[106,112|108,111] text[112,113] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,112] name="svg" name[1,4] content[40,106] startTag[0,40] endTag[106,112]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,99] name="style" name[41,46] content[47,91] startTag[40,47] endTag[91,99]
      childNodes: Text[47,91] value="svg:root>rect{fill:red}rect:root{stroke:red}"
    childNodes[1]: Element[99,106] name="rect" selfClosing name[100,104] content[106,106] startTag[99,106]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>svg:root>rect{fill:red}rect:root{stroke:red}</style><rect/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="fill:red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>svg:root>rect{fill:red}rect:root{stroke:red}</style><rect/></svg>

```
