## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,50|52,58|51,52|58,59]" attr[60,61|63,69|62,63|69,70]" open[42,72|43,47|70,71]/ text[72,74] attr[80,86|88,93|87,88|93,94]" attr[95,96|98,104|97,98|104,105]" open[74,107|75,79|105,106]/ text[107,108] close[108,114|110,113] text[114,115] end=115
```

## parses: tree

```
Document[0,115]
  childNodes: Element[0,114] name="svg" name[1,4] content[40,108] startTag[0,40] endTag[108,114]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,72] name="path" selfClosing name[43,47] content[72,72] startTag[42,72]
      attributes[0]: Attribute[48,59] name="id" value="unused" name[48,50] value[52,58]
      attributes[1]: Attribute[60,70] name="d" value="M0 0h1" name[60,61] value[63,69]
    childNodes[2]: Text[72,74] value="\n\t"
    childNodes[3]: Element[74,107] name="path" selfClosing name[75,79] content[107,107] startTag[74,107]
      attributes[0]: Attribute[80,94] name="xml:id" value="other" name[80,86] value[88,93]
      attributes[1]: Attribute[95,105] name="d" value="M0 0h1" name[95,96] value[98,104]
    childNodes[4]: Text[107,108] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path id="unused" d="M0 0h1"/>
	<path xml:id="other" d="M0 0h1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="unused" d="M0 0h1"/><path xml:id="other" d="M0 0h1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path id="unused" d="M0 0h1"/>
	<path xml:id="other" d="M0 0h1"/>
</svg>

```
