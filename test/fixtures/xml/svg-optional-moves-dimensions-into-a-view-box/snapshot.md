## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,55|46,47|55,56]" attr[57,63|65,67|64,65|67,68]" open[0,69|1,4] attr[75,80|82,83|81,82|83,84]" attr[85,91|93,94|92,93|94,95]" open[69,97|70,74|95,96]/ close[97,103|99,102] text[103,104] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,103] name="svg" name[1,4] content[69,97] startTag[0,69] endTag[97,103]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,56] name="width" value="100.50px" name[40,45] value[47,55]
    attributes[2]: Attribute[57,68] name="height" value="50" name[57,63] value[65,67]
    childNodes: Element[69,97] name="rect" selfClosing name[70,74] content[97,97] startTag[69,97]
      attributes[0]: Attribute[75,84] name="width" value="1" name[75,80] value[82,83]
      attributes[1]: Attribute[85,95] name="height" value="1" name[85,91] value[93,94]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100.50px" height="50"><rect width="1" height="1"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgDimensions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100.5 50"><rect width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100.50px" height="50"><rect width="1" height="1"/></svg>

```
