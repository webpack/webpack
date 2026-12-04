## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,73] close[73,81|75,80] open[81,88|82,86|86,87]/ close[88,94|90,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes: Element[0,94] name="svg" name[1,4] content[40,88] startTag[0,40] endTag[88,94]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,81] name="style" name[41,46] content[47,73] startTag[40,47] endTag[73,81]
      childNodes: Text[47,73] value="rect:not(g rect){fill:red}"
    childNodes[1]: Element[81,88] name="rect" selfClosing name[82,86] content[88,88] startTag[81,88]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:not(g rect){fill:red}</style><rect/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:not(g rect){fill:red}</style><rect/></svg>
```
