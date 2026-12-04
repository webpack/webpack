## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,58|60,67|59,60|67,68]" attr[69,85|87,94|86,87|94,95]" open[40,97|41,45|95,96]/ close[97,103|99,102] end=103
```

## parses: tree

```
Document[0,103]
  childNodes: Element[0,103] name="svg" name[1,4] content[40,97] startTag[0,40] endTag[97,103]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,97] name="path" selfClosing name[41,45] content[97,97] startTag[40,97]
      attributes[0]: Attribute[46,68] name="stroke-width" value="inherit" name[46,58] value[60,67]
      attributes[1]: Attribute[69,95] name="stroke-dasharray" value="inherit" name[69,85] value[87,94]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="inherit" stroke-dasharray="inherit"/></svg>
```
