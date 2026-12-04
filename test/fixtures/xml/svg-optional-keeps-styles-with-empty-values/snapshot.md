## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,56] close[56,64|58,63] attr[70,75|77,78|76,77|78,79]" open[64,81|65,69|79,80]/ close[81,87|83,86] text[87,88] end=88
```

## parses: tree

```
Document[0,88]
  childNodes: Element[0,87] name="svg" name[1,4] content[40,81] startTag[0,40] endTag[81,87]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,64] name="style" name[41,46] content[47,56] startTag[40,47] endTag[56,64]
      childNodes: Text[47,56] value=".a{fill:}"
    childNodes[1]: Element[64,81] name="rect" selfClosing name[65,69] content[81,81] startTag[64,81]
      attributes: Attribute[70,79] name="class" value="a" name[70,75] value[77,78]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:}</style><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:}</style><rect class="a"/></svg>
```
