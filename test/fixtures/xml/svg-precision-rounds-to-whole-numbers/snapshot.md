## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,62|48,49|62,63]" open[40,65|41,45|63,64]/ attr[71,76|78,81|77,78|81,82]" attr[83,89|91,95|90,91|95,96]" open[65,98|66,70|96,97]/ close[98,104|100,103] text[104,105] end=105
```

## parses: tree

```
Document[0,105]
  childNodes: Element[0,104] name="svg" name[1,4] content[40,98] startTag[0,40] endTag[98,104]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,65] name="path" selfClosing name[41,45] content[65,65] startTag[40,65]
      attributes: Attribute[46,63] name="d" value="M.4.6l1.5 1.5" name[46,47] value[49,62]
    childNodes[1]: Element[65,98] name="rect" selfClosing name[66,70] content[98,98] startTag[65,98]
      attributes[0]: Attribute[71,82] name="width" value="2.5" name[71,76] value[78,81]
      attributes[1]: Attribute[83,96] name="height" value="-2.5" name[83,89] value[91,95]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M.4.6l1.5 1.5"/><rect width="2.5" height="-2.5"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":0}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m0 1"/><rect width="3" height="-3"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M.4.6l1.5 1.5"/><rect width="2.5" height="-2.5"/></svg>

```
