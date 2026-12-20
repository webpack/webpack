## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,66|48,49|66,67]" open[40,69|41,45|67,68]/ close[69,75|71,74] text[75,76] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,75] name="svg" name[1,4] content[40,69] startTag[0,40] endTag[69,75]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,69] name="path" selfClosing name[41,45] content[69,69] startTag[40,69]
      attributes: Attribute[46,67] name="d" value="M.44.66l1.55 1.55" name[46,47] value[49,66]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M.44.66l1.55 1.55"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":1.5}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M.44.66"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M.44.66l1.55 1.55"/></svg>

```
