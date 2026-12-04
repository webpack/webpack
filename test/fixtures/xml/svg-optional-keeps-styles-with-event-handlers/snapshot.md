## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,59] close[59,67|61,66] attr[73,78|80,81|79,80|81,82]" attr[83,90|92,95|91,92|95,96]" open[67,98|68,72|96,97]/ close[98,104|100,103] text[104,105] end=105
```

## parses: tree

```
Document[0,105]
  childNodes: Element[0,104] name="svg" name[1,4] content[40,98] startTag[0,40] endTag[98,104]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,67] name="style" name[41,46] content[47,59] startTag[40,47] endTag[59,67]
      childNodes: Text[47,59] value=".a{fill:red}"
    childNodes[1]: Element[67,98] name="rect" selfClosing name[68,72] content[98,98] startTag[67,98]
      attributes[0]: Attribute[73,82] name="class" value="a" name[73,78] value[80,81]
      attributes[1]: Attribute[83,96] name="onclick" value="f()" name[83,90] value[92,95]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a" onclick="f()"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a" onclick="f()"/></svg>
```
