## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,81] open[81,88|82,87] text[88,92] close[92,100|94,99] text[100,102] open[102,108|103,107] text[108,120] open[120,125|121,124] text[125,129] close[129,135|131,134] close[135,142|137,141] text[142,144] open[144,147|145,146] open[147,154|148,153] text[154,159] close[159,167|161,166] attr[173,178|180,181|179,180|181,182]" attr[183,189|191,192|190,191|192,193]" open[167,195|168,172|193,194]/ close[195,199|197,198] text[199,201] attr[216,221|223,225|222,223|225,226]" attr[227,233|235,237|234,235|237,238]" open[201,239|202,215] open[239,248|240,247] text[248,252] close[252,262|254,261] close[262,278|264,277] text[278,279] close[279,285|281,284] text[285,286] end=286
```

## parses: tree

```
Document[0,286]
  childNodes: Element[0,285] name="svg" name[1,4] content[79,279] startTag[0,79] endTag[279,285]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    childNodes[0]: Text[79,81] value="\n\t"
    childNodes[1]: Element[81,100] name="title" name[82,87] content[88,92] startTag[81,88] endTag[92,100]
      childNodes: Text[88,92] value="Name"
    childNodes[2]: Text[100,102] value="\n\t"
    childNodes[3]: Element[102,142] name="desc" name[103,107] content[108,135] startTag[102,108] endTag[135,142]
      childNodes[0]: Text[108,120] value="Description "
      childNodes[1]: Element[120,135] name="h:b" name[121,124] content[125,129] startTag[120,125] endTag[129,135]
        childNodes: Text[125,129] value="bold"
    childNodes[4]: Text[142,144] value="\n\t"
    childNodes[5]: Element[144,199] name="g" name[145,146] content[147,195] startTag[144,147] endTag[195,199]
      childNodes[0]: Element[147,167] name="title" name[148,153] content[154,159] startTag[147,154] endTag[159,167]
        childNodes: Text[154,159] value="Group"
      childNodes[1]: Element[167,195] name="rect" selfClosing name[168,172] content[195,195] startTag[167,195]
        attributes[0]: Attribute[173,182] name="width" value="1" name[173,178] value[180,181]
        attributes[1]: Attribute[183,193] name="height" value="1" name[183,189] value[191,192]
    childNodes[6]: Text[199,201] value="\n\t"
    childNodes[7]: Element[201,278] name="foreignObject" name[202,215] content[239,262] startTag[201,239] endTag[262,278]
      attributes[0]: Attribute[216,226] name="width" value="10" name[216,221] value[223,225]
      attributes[1]: Attribute[227,238] name="height" value="10" name[227,233] value[235,237]
      childNodes: Element[239,262] name="h:title" name[240,247] content[248,252] startTag[239,248] endTag[252,262]
        childNodes: Text[248,252] value="kept"
    childNodes[8]: Text[278,279] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<title>Name</title>
	<desc>Description <h:b>bold</h:b></desc>
	<g><title>Group</title><rect width="1" height="1"/></g>
	<foreignObject width="10" height="10"><h:title>kept</h:title></foreignObject>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgTitles":true,"removeSvgDescriptions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml"><g><rect width="1" height="1"/></g><foreignObject width="10" height="10"><h:title>kept</h:title></foreignObject></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<title>Name</title>
	<desc>Description <h:b>bold</h:b></desc>
	<g><title>Group</title><rect width="1" height="1"/></g>
	<foreignObject width="10" height="10"><h:title>kept</h:title></foreignObject>
</svg>

```
