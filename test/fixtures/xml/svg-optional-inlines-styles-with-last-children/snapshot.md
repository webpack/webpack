## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,72] close[72,80|74,79] open[80,87|81,85|85,86]/ open[87,94|88,92|92,93]/ close[94,100|96,99] text[100,101] end=101
```

## parses: tree

```
Document[0,101]
  childNodes: Element[0,100] name="svg" name[1,4] content[40,94] startTag[0,40] endTag[94,100]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,80] name="style" name[41,46] content[47,72] startTag[40,47] endTag[72,80]
      childNodes: Text[47,72] value="rect:last-child{fill:red}"
    childNodes[1]: Element[80,87] name="rect" selfClosing name[81,85] content[87,87] startTag[80,87]
    childNodes[2]: Element[87,94] name="rect" selfClosing name[88,92] content[94,94] startTag[87,94]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:last-child{fill:red}</style><rect/><rect/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect/><rect style="fill:red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:last-child{fill:red}</style><rect/><rect/></svg>

```
