## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,58|60,65|59,60|65,66]" attr[67,83|85,90|84,85|90,91]" open[40,93|41,45|91,92]/ close[93,99|95,98] end=99
```

## parses: tree

```
Document[0,99]
  childNodes: Element[0,99] name="svg" name[1,4] content[40,93] startTag[0,40] endTag[93,99]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,93] name="path" selfClosing name[41,45] content[93,93] startTag[40,93]
      attributes[0]: Attribute[46,66] name="stroke-width" value="01 02" name[46,58] value[60,65]
      attributes[1]: Attribute[67,91] name="stroke-dasharray" value="01 02" name[67,83] value[85,90]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="01 02" stroke-dasharray="01 02"/></svg>
```
