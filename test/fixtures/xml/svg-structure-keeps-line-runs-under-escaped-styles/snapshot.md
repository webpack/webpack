## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,99|54,55|99,100]" attr[101,102|104,117|103,104|117,118]" open[42,120|43,47|118,119]/ text[120,122] attr[128,129|131,144|130,131|144,145]" open[122,147|123,127|145,146]/ text[147,148] close[148,154|150,153] text[154,155] end=155
```

## parses: tree

```
Document[0,155]
  childNodes: Element[0,154] name="svg" name[1,4] content[40,148] startTag[0,40] endTag[148,154]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,120] name="path" selfClosing name[43,47] content[120,120] startTag[42,120]
      attributes[0]: Attribute[48,100] name="style" value="--unused:{};m\\61 rker-mid:url(symbols.svg#m)" name[48,53] value[55,99]
      attributes[1]: Attribute[101,118] name="d" value="M10 50 h10 10" name[101,102] value[104,117]
    childNodes[2]: Text[120,122] value="\n\t"
    childNodes[3]: Element[122,147] name="path" selfClosing name[123,127] content[147,147] startTag[122,147]
      attributes: Attribute[128,145] name="d" value="M10 50 h10 10" name[128,129] value[131,144]
    childNodes[4]: Text[147,148] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path style="--unused:{};m\61 rker-mid:url(symbols.svg#m)" d="M10 50 h10 10"/>
	<path d="M10 50 h10 10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path style="--unused:{};m\61 rker-mid:url(symbols.svg#m)" d="M10 50h10 10"/><path d="M10 50h10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path style="--unused:{};m\61 rker-mid:url(symbols.svg#m)" d="M10 50 h10 10"/>
	<path d="M10 50 h10 10"/>
</svg>

```
