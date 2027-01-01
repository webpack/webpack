## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,55] close[55,63|57,62] attr[69,74|76,77|75,76|77,78]" open[63,80|64,68|78,79]/ close[80,86|82,85] text[86,87] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,86] name="svg" name[1,4] content[40,80] startTag[0,40] endTag[80,86]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,63] name="style" name[41,46] content[47,55] startTag[40,47] endTag[55,63]
      childNodes: Text[47,55] value=".a{fill}"
    childNodes[1]: Element[63,80] name="rect" selfClosing name[64,68] content[80,80] startTag[63,80]
      attributes: Attribute[69,78] name="class" value="a" name[69,74] value[76,77]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill}</style><rect class="a"/></svg>

```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>
```
