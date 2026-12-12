## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,59|50,51|59,60]" open[0,61|1,4] text[61,63] open[63,66|64,65] attr[72,76|78,82|77,78|82,83]" attr[84,89|91,92|90,91|92,93]" attr[94,100|102,103|101,102|103,104]" open[66,106|67,71|104,105]/ close[106,110|108,109] text[110,112] open[112,115|113,114] text[115,118] attr[124,125|127,136|126,127|136,137]" open[118,139|119,123|137,138]/ text[139,141] close[141,145|143,144] text[145,146] close[146,152|148,151] text[152,153] end=153
```

## parses: tree

```
Document[0,153]
  childNodes: Element[0,152] name="svg" name[1,4] content[61,146] startTag[0,61] endTag[146,152]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,60] name="xml:space" value="preserve" name[40,49] value[51,59]
    childNodes[0]: Text[61,63] value="\n\t"
    childNodes[1]: Element[63,110] name="g" name[64,65] content[66,106] startTag[63,66] endTag[106,110]
      childNodes: Element[66,106] name="rect" selfClosing name[67,71] content[106,106] startTag[66,106]
        attributes[0]: Attribute[72,83] name="fill" value="#000" name[72,76] value[78,82]
        attributes[1]: Attribute[84,93] name="width" value="1" name[84,89] value[91,92]
        attributes[2]: Attribute[94,104] name="height" value="1" name[94,100] value[102,103]
    childNodes[2]: Text[110,112] value="\n\t"
    childNodes[3]: Element[112,145] name="g" name[113,114] content[115,141] startTag[112,115] endTag[141,145]
      childNodes[0]: Text[115,118] value="\n\t\t"
      childNodes[1]: Element[118,139] name="path" selfClosing name[119,123] content[139,139] startTag[118,139]
        attributes: Attribute[124,137] name="d" value="M0 0h1v1z" name[124,125] value[127,136]
      childNodes[2]: Text[139,141] value="\n\t"
    childNodes[4]: Text[145,146] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve">
	<g><rect fill="#000" width="1" height="1"/></g>
	<g>
		<path d="M0 0h1v1z"/>
	</g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve"><rect width="1" height="1"/><path d="M0 0h1v1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve">
	<g><rect fill="#000" width="1" height="1"/></g>
	<g>
		<path d="M0 0h1v1z"/>
	</g>
</svg>

```
