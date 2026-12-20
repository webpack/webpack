## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,74] close[74,82|76,81] text[82,84] open[84,91|85,89|89,90]/ text[91,93] attr[99,104|106,107|105,106|107,108]" attr[109,115|117,118|116,117|118,119]" open[93,121|94,98|119,120]/ text[121,122] close[122,128|124,127] text[128,129] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,128] name="svg" name[1,4] content[40,122] startTag[0,40] endTag[122,128]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,82] name="style" name[43,48] content[49,74] startTag[42,49] endTag[74,82]
      childNodes: Text[49,74] value="test + rect { fill: red }"
    childNodes[2]: Text[82,84] value="\n\t"
    childNodes[3]: Element[84,91] name="test" selfClosing name[85,89] content[91,91] startTag[84,91]
    childNodes[4]: Text[91,93] value="\n\t"
    childNodes[5]: Element[93,121] name="rect" selfClosing name[94,98] content[121,121] startTag[93,121]
      attributes[0]: Attribute[99,108] name="width" value="1" name[99,104] value[106,107]
      attributes[1]: Attribute[109,119] name="height" value="1" name[109,115] value[117,118]
    childNodes[6]: Text[121,122] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>test + rect { fill: red }</style>
	<test/>
	<rect width="1" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeUnknownSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>test + rect { fill: red }</style><test/><rect width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>test + rect { fill: red }</style>
	<test/>
	<rect width="1" height="1"/>
</svg>

```
