## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,52|54,58|53,54|58,59]" open[40,61|41,45|59,60]/ close[61,67|63,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[0,67] name="svg" name[1,4] content[40,61] startTag[0,40] endTag[61,67]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,61] name="stop" selfClosing name[41,45] content[61,61] startTag[40,61]
      attributes: Attribute[46,59] name="offset" value="01px" name[46,52] value[54,58]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><stop offset="01px"/></svg>
```
