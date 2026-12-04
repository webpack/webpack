## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[47,52|54,59|53,54|59,60]" open[40,61|41,46] text[61,73] close[73,81|75,80] attr[87,92|94,95|93,94|95,96]" open[81,98|82,86|96,97]/ close[98,104|100,103] text[104,105] end=105
```

## parses: tree

```
Document[0,105]
  childNodes: Element[0,104] name="svg" name[1,4] content[40,98] startTag[0,40] endTag[98,104]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,81] name="style" name[41,46] content[61,73] startTag[40,61] endTag[73,81]
      attributes: Attribute[47,60] name="media" value="print" name[47,52] value[54,59]
      childNodes: Text[61,73] value=".a{fill:red}"
    childNodes[1]: Element[81,98] name="rect" selfClosing name[82,86] content[98,98] startTag[81,98]
      attributes: Attribute[87,96] name="class" value="a" name[87,92] value[94,95]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style media="print">.a{fill:red}</style><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style media="print">.a{fill:red}</style><rect class="a"/></svg>
```
