## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,69] close[69,77|71,76] attr[83,88|90,91|89,90|91,92]" open[77,94|78,82|92,93]/ open[94,101|95,99|99,100]/ close[101,107|103,106] text[107,108] end=108
```

## parses: tree

```
Document[0,108]
  childNodes: Element[0,107] name="svg" name[1,4] content[40,101] startTag[0,40] endTag[101,107]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,77] name="style" name[41,46] content[47,69] startTag[40,47] endTag[69,77]
      childNodes: Text[47,69] value="rect:not(.b){fill:red}"
    childNodes[1]: Element[77,94] name="rect" selfClosing name[78,82] content[94,94] startTag[77,94]
      attributes: Attribute[83,92] name="class" value="b" name[83,88] value[90,91]
    childNodes[2]: Element[94,101] name="rect" selfClosing name[95,99] content[101,101] startTag[94,101]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:not(.b){fill:red}</style><rect class="b"/><rect/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect class="b"/><rect style="fill:red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:not(.b){fill:red}</style><rect class="b"/><rect/></svg>

```
