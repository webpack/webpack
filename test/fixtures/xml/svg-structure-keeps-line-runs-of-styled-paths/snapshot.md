## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,74|54,55|74,75]" attr[76,77|79,92|78,79|92,93]" open[42,95|43,47|93,94]/ text[95,96] close[96,102|98,101] text[102,103] end=103
```

## parses: tree

```
Document[0,103]
  childNodes: Element[0,102] name="svg" name[1,4] content[40,96] startTag[0,40] endTag[96,102]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,95] name="path" selfClosing name[43,47] content[95,95] startTag[42,95]
      attributes[0]: Attribute[48,75] name="style" value="d: path('M0 0h1 1')" name[48,53] value[55,74]
      attributes[1]: Attribute[76,93] name="d" value="M10 50 h10 10" name[76,77] value[79,92]
    childNodes[2]: Text[95,96] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path style="d: path('M0 0h1 1')" d="M10 50 h10 10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path style="d: path('M0 0h1 1')" d="M10 50 h10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path style="d: path('M0 0h1 1')" d="M10 50 h10 10"/>
</svg>

```
