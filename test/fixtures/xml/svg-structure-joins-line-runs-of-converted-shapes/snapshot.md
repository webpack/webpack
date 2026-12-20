## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[52,58|60,72|59,60|72,73]" open[42,75|43,51|73,74]/ text[75,76] close[76,82|78,81] text[82,83] end=83
```

## parses: tree

```
Document[0,83]
  childNodes: Element[0,82] name="svg" name[1,4] content[40,76] startTag[0,40] endTag[76,82]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,75] name="polyline" selfClosing name[43,51] content[75,75] startTag[42,75]
      attributes: Attribute[52,73] name="points" value="3 6 5 6 21 6" name[52,58] value[60,72]
    childNodes[2]: Text[75,76] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polyline points="3 6 5 6 21 6"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M3 6"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<polyline points="3 6 5 6 21 6"/>
</svg>

```
