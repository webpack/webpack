## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,47|49,52|48,49|52,53]" attr[54,60|62,66|61,62|66,67]" open[40,68|41,42] attr[74,75|77,83|76,77|83,84]" attr[85,89|91,103|90,91|103,104]" open[68,106|69,73|104,105]/ close[106,110|108,109] close[110,116|112,115] text[116,117] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,116] name="svg" name[1,4] content[40,110] startTag[0,40] endTag[110,116]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,110] name="g" name[41,42] content[68,106] startTag[40,68] endTag[106,110]
      attributes[0]: Attribute[43,53] name="fill" value="red" name[43,47] value[49,52]
      attributes[1]: Attribute[54,67] name="stroke" value="blue" name[54,60] value[62,66]
      childNodes: Element[68,106] name="path" selfClosing name[69,73] content[106,106] startTag[68,106]
        attributes[0]: Attribute[74,84] name="d" value="M0 0h1" name[74,75] value[77,83]
        attributes[1]: Attribute[85,104] name="fill" value="currentColor" name[85,89] value[91,103]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="red" stroke="blue"><path d="M0 0h1" fill="currentColor"/></g></svg>
```

## prints {"xml":true,"mode":"minify","cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="red" stroke="blue"><path d="M0 0h1" fill="currentColor"/></g></svg>
```
