## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] attr[51,53|55,56|54,55|56,57]" open[43,59|44,50|57,58]/ attr[67,69|71,72|70,71|72,73]" open[59,75|60,66|73,74]/ close[75,79|77,78] attr[87,89|91,96|90,91|96,97]" open[79,99|80,86|97,98]/ close[99,105|101,104] end=105
```

## parses: tree

```
Document[0,105]
  childNodes: Element[0,105] name="svg" name[1,4] content[40,99] startTag[0,40] endTag[99,105]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,79] name="g" name[41,42] content[43,75] startTag[40,43] endTag[75,79]
      childNodes[0]: Element[43,59] name="symbol" selfClosing name[44,50] content[59,59] startTag[43,59]
        attributes: Attribute[51,57] name="id" value="z" name[51,53] value[55,56]
      childNodes[1]: Element[59,75] name="symbol" selfClosing name[60,66] content[75,75] startTag[59,75]
        attributes: Attribute[67,73] name="id" value="a" name[67,69] value[71,72]
    childNodes[1]: Element[79,99] name="symbol" selfClosing name[80,86] content[99,99] startTag[79,99]
      attributes: Attribute[87,97] name="id" value="alone" name[87,89] value[91,96]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><symbol id="z"/><symbol id="a"/></g><symbol id="alone"/></svg>
```
