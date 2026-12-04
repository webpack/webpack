## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,58|60,72|59,60|72,73]" attr[74,90|92,104|91,92|104,105]" open[40,107|41,45|105,106]/ close[107,113|109,112] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,113] name="svg" name[1,4] content[40,107] startTag[0,40] endTag[107,113]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,107] name="path" selfClosing name[41,45] content[107,107] startTag[40,107]
      attributes[0]: Attribute[46,73] name="stroke-width" value="var(--width)" name[46,58] value[60,72]
      attributes[1]: Attribute[74,105] name="stroke-dasharray" value="var(--width)" name[74,90] value[92,104]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="var(--width)" stroke-dasharray="var(--width)"/></svg>
```
