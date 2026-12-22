## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] attr[52,54|56,61|55,56|61,62]" attr[63,65|67,69|66,67|69,70]" attr[71,73|75,77|74,75|77,78]" open[43,80|44,51|78,79]/ close[80,84|82,83] attr[93,95|97,98|96,97|98,99]" attr[100,102|104,105|103,104|105,106]" open[84,108|85,92|106,107]/ close[108,114|110,113] end=114
```

## parses: tree

```
Document[0,114]
  childNodes: Element[0,114] name="svg" name[1,4] content[40,108] startTag[0,40] endTag[108,114]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,84] name="g" name[41,42] content[43,80] startTag[40,43] endTag[80,84]
      childNodes: Element[43,80] name="ellipse" selfClosing name[44,51] content[80,80] startTag[43,80]
        attributes[0]: Attribute[52,62] name="id" value="shape" name[52,54] value[56,61]
        attributes[1]: Attribute[63,70] name="rx" value="10" name[63,65] value[67,69]
        attributes[2]: Attribute[71,78] name="ry" value="10" name[71,73] value[75,77]
    childNodes[1]: Element[84,108] name="ellipse" selfClosing name[85,92] content[108,108] startTag[84,108]
      attributes[0]: Attribute[93,99] name="rx" value="5" name[93,95] value[97,98]
      attributes[1]: Attribute[100,106] name="ry" value="5" name[100,102] value[104,105]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><ellipse id="shape" rx="10" ry="10"/></g><ellipse rx="5" ry="5"/></svg>
```

## prints {"cleanupStructure":true,"convertShapes":true,"sortDefinitions":true,"reusePaths":true,"mergePaths":true,"print":"xmlMinify","minimizer":{"asset":"structure.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle id="shape" r="10"/><circle r="5"/></svg>
```
