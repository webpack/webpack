## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,52|54,59|53,54|59,60]" open[40,62|41,45|60,61]/ close[62,68|64,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,68] name="svg" name[1,4] content[40,62] startTag[0,40] endTag[62,68]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,62] name="stop" selfClosing name[41,45] content[62,62] startTag[40,62]
      attributes: Attribute[46,60] name="offset" value="01 02" name[46,52] value[54,59]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><stop offset="01 02"/></svg>
```
