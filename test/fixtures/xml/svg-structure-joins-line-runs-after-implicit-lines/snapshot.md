## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,77|50,51|77,78]" open[42,80|43,47|78,79]/ text[80,82] attr[88,89|91,110|90,91|110,111]" open[82,113|83,87|111,112]/ text[113,115] attr[121,122|124,143|123,124|143,144]" open[115,146|116,120|144,145]/ text[146,147] close[147,153|149,152] text[153,154] end=154
```

## parses: tree

```
Document[0,154]
  childNodes: Element[0,153] name="svg" name[1,4] content[40,147] startTag[0,40] endTag[147,153]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,80] name="path" selfClosing name[43,47] content[80,80] startTag[42,80]
      attributes: Attribute[48,78] name="d" value="M16777216 0 10 10h1 1zh1 1" name[48,49] value[51,77]
    childNodes[2]: Text[80,82] value="\n\t"
    childNodes[3]: Element[82,113] name="path" selfClosing name[83,87] content[113,113] startTag[82,113]
      attributes: Attribute[88,111] name="d" value="M0 0 10 10h1 1zh1 1" name[88,89] value[91,110]
    childNodes[4]: Text[113,115] value="\n\t"
    childNodes[5]: Element[115,146] name="path" selfClosing name[116,120] content[146,146] startTag[115,146]
      attributes: Attribute[121,144] name="d" value="m0 0 10 10h1 1zh1 1" name[121,122] value[124,143]
    childNodes[6]: Text[146,147] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M16777216 0 10 10h1 1zh1 1"/>
	<path d="M0 0 10 10h1 1zh1 1"/>
	<path d="m0 0 10 10h1 1zh1 1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M16777216 0 10 10h2zh1 1"/><path d="M0 0l10 10h2zh2"/><path d="m0 0 10 10h2zh2"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M16777216 0 10 10h1 1zh1 1"/>
	<path d="M0 0 10 10h1 1zh1 1"/>
	<path d="m0 0 10 10h1 1zh1 1"/>
</svg>

```
