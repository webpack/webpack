## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,51|53,54|52,53|54,55]" attr[56,62|64,65|63,64|65,66]" open[40,68|41,45|66,67]/ close[68,74|70,73] text[74,75] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,74] name="svg" name[1,4] content[40,68] startTag[0,40] endTag[68,74]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,68] name="rect" selfClosing name[41,45] content[68,68] startTag[40,68]
      attributes[0]: Attribute[46,55] name="width" value="1" name[46,51] value[53,54]
      attributes[1]: Attribute[56,66] name="height" value="1" name[56,62] value[64,65]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1"/></svg>
```

## prints {"xml":true,"mode":"minify","removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1"/></svg>
```
