## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[48,50|52,53|51,52|53,54]" open[40,56|41,47|54,55]/ attr[64,70|72,73|71,72|73,74]" open[56,76|57,63|74,75]/ attr[84,86|88,89|87,88|89,90]" open[76,92|77,83|90,91]/ close[92,98|94,97] end=98
```

## parses: tree

```
Document[0,98]
  childNodes: Element[0,98] name="svg" name[1,4] content[40,92] startTag[0,40] endTag[92,98]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,56] name="symbol" selfClosing name[41,47] content[56,56] startTag[40,56]
      attributes: Attribute[48,54] name="id" value="z" name[48,50] value[52,53]
    childNodes[1]: Element[56,76] name="symbol" selfClosing name[57,63] content[76,76] startTag[56,76]
      attributes: Attribute[64,74] name="xml:id" value="z" name[64,70] value[72,73]
    childNodes[2]: Element[76,92] name="symbol" selfClosing name[77,83] content[92,92] startTag[76,92]
      attributes: Attribute[84,90] name="id" value="a" name[84,86] value[88,89]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="z"/><symbol xml:id="z"/><symbol id="a"/></svg>
```
