## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,60] close[60,68|62,67] attr[74,79|81,82|80,81|82,83]" open[68,85|69,73|83,84]/ close[85,91|87,90] text[91,92] end=92
```

## parses: tree

```
Document[0,92]
  childNodes: Element[0,91] name="svg" name[1,4] content[40,85] startTag[0,40] endTag[85,91]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,68] name="style" name[41,46] content[47,60] startTag[40,47] endTag[60,68]
      childNodes: Text[47,60] value=".a{fill:red)}"
    childNodes[1]: Element[68,85] name="rect" selfClosing name[69,73] content[85,85] startTag[68,85]
      attributes: Attribute[74,83] name="class" value="a" name[74,79] value[81,82]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red)}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red)}</style><rect class="a"/></svg>

```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="fill:red)"/></svg>
```
