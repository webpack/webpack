## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,59] close[59,67|61,66] attr[73,78|80,81|79,80|81,82]" attr[83,88|90,94|89,90|94,95]" open[67,97|68,72|95,96]/ close[97,103|99,102] text[103,104] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,103] name="svg" name[1,4] content[40,97] startTag[0,40] endTag[97,103]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,67] name="style" name[41,46] content[47,59] startTag[40,47] endTag[59,67]
      childNodes: Text[47,59] value=".a{fill:red}"
    childNodes[1]: Element[67,97] name="rect" selfClosing name[68,72] content[97,97] startTag[67,97]
      attributes[0]: Attribute[73,82] name="class" value="a" name[73,78] value[80,81]
      attributes[1]: Attribute[83,95] name="style" value="fill" name[83,88] value[90,94]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a" style="fill"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a" style="fill"/></svg>

```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="fill:red"/></svg>
```
