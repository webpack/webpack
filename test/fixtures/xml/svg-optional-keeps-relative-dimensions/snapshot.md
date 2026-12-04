## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,51|46,47|51,52]" attr[53,59|61,63|60,61|63,64]" open[0,65|1,4] attr[71,76|78,79|77,78|79,80]" attr[81,87|89,90|88,89|90,91]" open[65,93|66,70|91,92]/ close[93,99|95,98] text[99,100] end=100
```

## parses: tree

```
Document[0,100]
  childNodes: Element[0,99] name="svg" name[1,4] content[65,93] startTag[0,65] endTag[93,99]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,52] name="width" value="100%" name[40,45] value[47,51]
    attributes[2]: Attribute[53,64] name="height" value="50" name[53,59] value[61,63]
    childNodes: Element[65,93] name="rect" selfClosing name[66,70] content[93,93] startTag[65,93]
      attributes[0]: Attribute[71,80] name="width" value="1" name[71,76] value[78,79]
      attributes[1]: Attribute[81,91] name="height" value="1" name[81,87] value[89,90]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="50"><rect width="1" height="1"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"removeSvgDimensions":true,"removeSvgViewBox":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="50"><rect width="1" height="1"/></svg>
```
