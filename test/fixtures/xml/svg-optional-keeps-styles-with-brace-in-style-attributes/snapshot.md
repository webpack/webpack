## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,59] close[59,67|61,66] attr[73,78|80,81|79,80|81,82]" attr[83,88|90,98|89,90|98,99]" open[67,101|68,72|99,100]/ close[101,107|103,106] text[107,108] end=108
```

## parses: tree

```
Document[0,108]
  childNodes: Element[0,107] name="svg" name[1,4] content[40,101] startTag[0,40] endTag[101,107]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,67] name="style" name[41,46] content[47,59] startTag[40,47] endTag[59,67]
      childNodes: Text[47,59] value=".a{fill:red}"
    childNodes[1]: Element[67,101] name="rect" selfClosing name[68,72] content[101,101] startTag[67,101]
      attributes[0]: Attribute[73,82] name="class" value="a" name[73,78] value[80,81]
      attributes[1]: Attribute[83,99] name="style" value="fill:{x}" name[83,88] value[90,98]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a" style="fill:{x}"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a" style="fill:{x}"/></svg>
```
