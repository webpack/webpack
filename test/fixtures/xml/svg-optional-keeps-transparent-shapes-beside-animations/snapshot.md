## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,58|54,55|58,59]" attr[60,66|68,71|67,68|71,72]" attr[73,85|87,88|86,87|88,89]" open[42,91|43,47|89,90]/ text[91,93] attr[101,102|104,105|103,104|105,106]" open[93,107|94,100] attr[116,129|131,132|130,131|132,133]" attr[134,139|141,146|140,141|146,147]" attr[148,150|152,153|151,152|153,154]" attr[155,158|160,162|159,160|162,163]" open[107,165|108,115|163,164]/ close[165,174|167,173] text[174,175] close[175,181|177,180] text[181,182] end=182
```

## parses: tree

```
Document[0,182]
  childNodes: Element[0,181] name="svg" name[1,4] content[40,175] startTag[0,40] endTag[175,181]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,91] name="rect" selfClosing name[43,47] content[91,91] startTag[42,91]
      attributes[0]: Attribute[48,59] name="width" value="100" name[48,53] value[55,58]
      attributes[1]: Attribute[60,72] name="height" value="100" name[60,66] value[68,71]
      attributes[2]: Attribute[73,89] name="fill-opacity" value="0" name[73,85] value[87,88]
    childNodes[2]: Text[91,93] value="\n\t"
    childNodes[3]: Element[93,174] name="circle" name[94,100] content[107,165] startTag[93,107] endTag[165,174]
      attributes: Attribute[101,106] name="r" value="5" name[101,102] value[104,105]
      childNodes: Element[107,165] name="animate" selfClosing name[108,115] content[165,165] startTag[107,165]
        attributes[0]: Attribute[116,133] name="attributeName" value="r" name[116,129] value[131,132]
        attributes[1]: Attribute[134,147] name="begin" value="click" name[134,139] value[141,146]
        attributes[2]: Attribute[148,154] name="to" value="9" name[148,150] value[152,153]
        attributes[3]: Attribute[155,163] name="dur" value="1s" name[155,158] value[160,162]
    childNodes[4]: Text[174,175] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="100" height="100" fill-opacity="0"/>
	<circle r="5"><animate attributeName="r" begin="click" to="9" dur="1s"/></circle>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill-opacity="0"/><circle r="5"><animate attributeName="r" begin="click" to="9" dur="1s"/></circle></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="100" height="100" fill-opacity="0"/>
	<circle r="5"><animate attributeName="r" begin="click" to="9" dur="1s"/></circle>
</svg>

```
