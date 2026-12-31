## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,84] close[84,92|86,91] text[92,94] attr[100,105|107,108|106,107|108,109]" attr[110,115|117,118|116,117|118,119]" attr[120,126|128,129|127,128|129,130]" open[94,132|95,99|130,131]/ text[132,133] close[133,139|135,138] text[139,140] end=140
```

## parses: tree

```
Document[0,140]
  childNodes: Element[0,139] name="svg" name[1,4] content[40,133] startTag[0,40] endTag[133,139]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,92] name="style" name[43,48] content[49,84] startTag[42,49] endTag[84,92]
      childNodes: Text[49,84] value=".a{fill: /**/red;stroke:blue /**/ }"
    childNodes[2]: Text[92,94] value="\n\t"
    childNodes[3]: Element[94,132] name="rect" selfClosing name[95,99] content[132,132] startTag[94,132]
      attributes[0]: Attribute[100,109] name="class" value="a" name[100,105] value[107,108]
      attributes[1]: Attribute[110,119] name="width" value="1" name[110,115] value[117,118]
      attributes[2]: Attribute[120,130] name="height" value="1" name[120,126] value[128,129]
    childNodes[4]: Text[132,133] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a{fill: /**/red;stroke:blue /**/ }</style>
	<rect class="a" width="1" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:  red;stroke:blue"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a{fill: /**/red;stroke:blue /**/ }</style>
	<rect class="a" width="1" height="1"/>
</svg>

```
