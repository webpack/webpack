## tokenizes: tokens

```
attr[5,10|12,23|11,12|23,24]" attr[25,32|34,60|33,34|60,61]" open[0,62|1,4] attr[72,74|76,77|75,76|77,78]" open[62,80|63,71|78,79]/ attr[90,92|94,95|93,94|95,96]" open[80,98|81,89|96,97]/ close[98,104|100,103] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,104] name="svg" name[1,4] content[62,98] startTag[0,62] endTag[98,104]
    attributes[0]: Attribute[5,24] name="xmlns" value="urn:foreign" name[5,10] value[12,23]
    attributes[1]: Attribute[25,61] name="xmlns:s" value="http://www.w3.org/2000/svg" name[25,32] value[34,60]
    childNodes[0]: Element[62,80] name="s:symbol" selfClosing name[63,71] content[80,80] startTag[62,80]
      attributes: Attribute[72,78] name="id" value="z" name[72,74] value[76,77]
    childNodes[1]: Element[80,98] name="s:symbol" selfClosing name[81,89] content[98,98] startTag[80,98]
      attributes: Attribute[90,96] name="id" value="a" name[90,92] value[94,95]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="urn:foreign" xmlns:s="http://www.w3.org/2000/svg"><s:symbol id="z"/><s:symbol id="a"/></svg>
```
