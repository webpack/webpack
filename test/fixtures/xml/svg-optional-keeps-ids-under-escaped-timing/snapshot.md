## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[51,53|55,58|54,55|58,59]" attr[60,73|75,76|74,75|76,77]" attr[78,81|83,85|82,83|85,86]" open[42,88|43,50|86,87]/ text[88,90] attr[99,101|103,109|102,103|109,110]" attr[111,124|126,127|125,126|127,128]" attr[129,134|136,144|135,136|144,145]" attr[146,149|151,153|150,151|153,154]" open[90,156|91,98|154,155]/ text[156,157] close[157,163|159,162] text[163,164] end=164
```

## parses: tree

```
Document[0,164]
  childNodes: Element[0,163] name="svg" name[1,4] content[40,157] startTag[0,40] endTag[157,163]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,88] name="animate" selfClosing name[43,50] content[88,88] startTag[42,88]
      attributes[0]: Attribute[51,59] name="id" value="a.b" name[51,53] value[55,58]
      attributes[1]: Attribute[60,77] name="attributeName" value="r" name[60,73] value[75,76]
      attributes[2]: Attribute[78,86] name="dur" value="1s" name[78,81] value[83,85]
    childNodes[2]: Text[88,90] value="\n\t"
    childNodes[3]: Element[90,156] name="animate" selfClosing name[91,98] content[156,156] startTag[90,156]
      attributes[0]: Attribute[99,110] name="id" value="unused" name[99,101] value[103,109]
      attributes[1]: Attribute[111,128] name="attributeName" value="r" name[111,124] value[126,127]
      attributes[2]: Attribute[129,145] name="begin" value="a\\.b.end" name[129,134] value[136,144]
      attributes[3]: Attribute[146,154] name="dur" value="1s" name[146,149] value[151,153]
    childNodes[4]: Text[156,157] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<animate id="a.b" attributeName="r" dur="1s"/>
	<animate id="unused" attributeName="r" begin="a\.b.end" dur="1s"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><animate id="a.b" attributeName="r" dur="1s"/><animate id="unused" attributeName="r" begin="a\.b.end" dur="1s"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<animate id="a.b" attributeName="r" dur="1s"/>
	<animate id="unused" attributeName="r" begin="a\.b.end" dur="1s"/>
</svg>

```
