## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,58|60,66|59,60|66,67]" attr[68,84|86,92|85,86|92,93]" open[40,95|41,45|93,94]/ close[95,101|97,100] end=101
```

## parses: tree

```
Document[0,101]
  childNodes: Element[0,101] name="svg" name[1,4] content[40,95] startTag[0,40] endTag[95,101]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,95] name="path" selfClosing name[41,45] content[95,95] startTag[40,95]
      attributes[0]: Attribute[46,67] name="stroke-width" value="01px02" name[46,58] value[60,66]
      attributes[1]: Attribute[68,93] name="stroke-dasharray" value="01px02" name[68,84] value[86,92]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="01px02" stroke-dasharray="01px02"/></svg>
```
