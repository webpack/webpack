## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,58|60,73|59,60|73,74]" attr[75,76|78,91|77,78|91,92]" open[42,94|43,47|92,93]/ text[94,96] attr[102,103|105,118|104,105|118,119]" open[96,121|97,101|119,120]/ text[121,122] close[122,128|124,127] text[128,129] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,128] name="svg" name[1,4] content[40,122] startTag[0,40] endTag[122,128]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,94] name="path" selfClosing name[43,47] content[94,94] startTag[42,94]
      attributes[0]: Attribute[48,74] name="marker-end" value="url(#missing)" name[48,58] value[60,73]
      attributes[1]: Attribute[75,92] name="d" value="M10 50 h10 10" name[75,76] value[78,91]
    childNodes[2]: Text[94,96] value="\n\t"
    childNodes[3]: Element[96,121] name="path" selfClosing name[97,101] content[121,121] startTag[96,121]
      attributes: Attribute[102,119] name="d" value="M10 50 h10 10" name[102,103] value[105,118]
    childNodes[4]: Text[121,122] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path marker-end="url(#missing)" d="M10 50 h10 10"/>
	<path d="M10 50 h10 10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path marker-end="url(#missing)" d="M10 50h10 10"/><path d="M10 50h10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path marker-end="url(#missing)" d="M10 50 h10 10"/>
	<path d="M10 50 h10 10"/>
</svg>

```
