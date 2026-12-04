## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,48|41,47] attr[62,72|74,77|73,74|77,78]" open[48,80|49,61|78,79]/ attr[98,103|105,110|104,105|110,111]" open[80,113|81,97|111,112]/ close[113,122|115,121] close[122,128|124,127] end=128
```

## parses: tree

```
Document[0,128]
  childNodes: Element[0,128] name="svg" name[1,4] content[40,122] startTag[0,40] endTag[122,128]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,122] name="filter" name[41,47] content[48,113] startTag[40,48] endTag[113,122]
      childNodes[0]: Element[48,80] name="feTurbulence" selfClosing name[49,61] content[80,80] startTag[48,80]
        attributes: Attribute[62,78] name="numOctaves" value="1.5" name[62,72] value[74,77]
      childNodes[1]: Element[80,113] name="feConvolveMatrix" selfClosing name[81,97] content[113,113] startTag[80,113]
        attributes: Attribute[98,111] name="order" value="1 2.5" name[98,103] value[105,110]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><filter><feTurbulence numOctaves="1.5"/><feConvolveMatrix order="1 2.5"/></filter></svg>
```
