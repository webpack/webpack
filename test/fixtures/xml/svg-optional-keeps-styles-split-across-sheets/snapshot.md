## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,51] close[51,59|53,58] text[59,61] open[61,68|62,67] text[68,78] close[78,86|80,85] text[86,88] attr[94,99|101,102|100,101|102,103]" open[88,105|89,93|103,104]/ text[105,106] close[106,112|108,111] text[112,113] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,112] name="svg" name[1,4] content[40,106] startTag[0,40] endTag[106,112]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,59] name="style" name[43,48] content[49,51] startTag[42,49] endTag[51,59]
      childNodes: Text[49,51] value=".a"
    childNodes[2]: Text[59,61] value="\n\t"
    childNodes[3]: Element[61,86] name="style" name[62,67] content[68,78] startTag[61,68] endTag[78,86]
      childNodes: Text[68,78] value="{fill:red}"
    childNodes[4]: Text[86,88] value="\n\t"
    childNodes[5]: Element[88,105] name="rect" selfClosing name[89,93] content[105,105] startTag[88,105]
      attributes: Attribute[94,103] name="class" value="a" name[94,99] value[101,102]
    childNodes[6]: Text[105,106] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a</style>
	<style>{fill:red}</style>
	<rect class="a"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a</style><style>{fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a</style>
	<style>{fill:red}</style>
	<rect class="a"/>
</svg>

```
