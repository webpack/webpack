## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,57] close[57,65|59,64] attr[71,76|78,79|77,78|79,80]" open[65,82|66,70|80,81]/ close[82,88|84,87] text[88,89] end=89
```

## parses: tree

```
Document[0,89]
  childNodes: Element[0,88] name="svg" name[1,4] content[40,82] startTag[0,40] endTag[82,88]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,65] name="style" name[41,46] content[47,57] startTag[40,47] endTag[57,65]
      childNodes: Text[47,57] value=".a{1x:red}"
    childNodes[1]: Element[65,82] name="rect" selfClosing name[66,70] content[82,82] startTag[65,82]
      attributes: Attribute[71,80] name="class" value="a" name[71,76] value[78,79]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{1x:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{1x:red}</style><rect class="a"/></svg>

```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>
```
