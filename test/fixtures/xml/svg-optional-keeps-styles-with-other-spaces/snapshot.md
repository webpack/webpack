## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,65] close[65,73|67,72] text[73,75] attr[81,86|88,89|87,88|89,90]" attr[91,96|98,99|97,98|99,100]" attr[101,107|109,110|108,109|110,111]" open[75,113|76,80|111,112]/ text[113,114] close[114,120|116,119] text[120,121] end=121
```

## parses: tree

```
Document[0,121]
  childNodes: Element[0,120] name="svg" name[1,4] content[40,114] startTag[0,40] endTag[114,120]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,73] name="style" name[43,48] content[49,65] startTag[42,49] endTag[65,73]
      childNodes: Text[49,65] value=".a { fill: red }"
    childNodes[2]: Text[73,75] value="\n\t"
    childNodes[3]: Element[75,113] name="rect" selfClosing name[76,80] content[113,113] startTag[75,113]
      attributes[0]: Attribute[81,90] name="class" value="a" name[81,86] value[88,89]
      attributes[1]: Attribute[91,100] name="width" value="1" name[91,96] value[98,99]
      attributes[2]: Attribute[101,111] name="height" value="1" name[101,107] value[109,110]
    childNodes[4]: Text[113,114] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a { fill: red }</style>
	<rect class="a" width="1" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a { fill: red }</style><rect class="a" width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a { fill: red }</style>
	<rect class="a" width="1" height="1"/>
</svg>

```
