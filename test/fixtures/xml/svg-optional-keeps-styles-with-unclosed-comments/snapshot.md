## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,61] close[61,69|63,68] attr[75,80|82,83|81,82|83,84]" open[69,86|70,74|84,85]/ close[86,92|88,91] text[92,93] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,92] name="svg" name[1,4] content[40,86] startTag[0,40] endTag[86,92]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,69] name="style" name[41,46] content[47,61] startTag[40,47] endTag[61,69]
      childNodes: Text[47,61] value=".a{fill:red/*}"
    childNodes[1]: Element[69,86] name="rect" selfClosing name[70,74] content[86,86] startTag[69,86]
      attributes: Attribute[75,84] name="class" value="a" name[75,80] value[82,83]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red/*}</style><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red/*}</style><rect class="a"/></svg>
```
