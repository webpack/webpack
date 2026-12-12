## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,84] close[84,92|86,91] text[92,94] attr[100,101|103,116|102,103|116,117]" open[94,119|95,99|117,118]/ text[119,120] close[120,126|122,125] text[126,127] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,126] name="svg" name[1,4] content[40,120] startTag[0,40] endTag[120,126]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,92] name="style" name[43,48] content[49,84] startTag[42,49] endTag[84,92]
      childNodes: Text[49,84] value="path{marker-mid:url(symbols.svg#m)}"
    childNodes[2]: Text[92,94] value="\n\t"
    childNodes[3]: Element[94,119] name="path" selfClosing name[95,99] content[119,119] startTag[94,119]
      attributes: Attribute[100,117] name="d" value="M10 50 h10 10" name[100,101] value[103,116]
    childNodes[4]: Text[119,120] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>path{marker-mid:url(symbols.svg#m)}</style>
	<path d="M10 50 h10 10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>path{marker-mid:url(symbols.svg#m)}</style><path d="M10 50h10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>path{marker-mid:url(symbols.svg#m)}</style>
	<path d="M10 50 h10 10"/>
</svg>

```
