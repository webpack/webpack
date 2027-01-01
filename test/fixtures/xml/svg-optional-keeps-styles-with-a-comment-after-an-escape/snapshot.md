## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,67] close[67,75|69,74] text[75,77] attr[83,88|90,91|89,90|91,92]" attr[93,98|100,101|99,100|101,102]" attr[103,109|111,112|110,111|112,113]" open[77,115|78,82|113,114]/ text[115,116] close[116,122|118,121] text[122,123] end=123
```

## parses: tree

```
Document[0,123]
  childNodes: Element[0,122] name="svg" name[1,4] content[40,116] startTag[0,40] endTag[116,122]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,75] name="style" name[43,48] content[49,67] startTag[42,49] endTag[67,75]
      childNodes: Text[49,67] value=".a{fill:r\\65/**/d}"
    childNodes[2]: Text[75,77] value="\n\t"
    childNodes[3]: Element[77,115] name="rect" selfClosing name[78,82] content[115,115] startTag[77,115]
      attributes[0]: Attribute[83,92] name="class" value="a" name[83,88] value[90,91]
      attributes[1]: Attribute[93,102] name="width" value="1" name[93,98] value[100,101]
      attributes[2]: Attribute[103,113] name="height" value="1" name[103,109] value[111,112]
    childNodes[4]: Text[115,116] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a{fill:r\65/**/d}</style>
	<rect class="a" width="1" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:r\65/**/d}</style><rect class="a" width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a{fill:r\65/**/d}</style>
	<rect class="a" width="1" height="1"/>
</svg>

```
