## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,81] open[81,88|82,87] open[88,95|89,94] text[95,109] close[109,117|111,116] close[117,125|119,124] text[125,127] open[127,133|128,132] open[133,142|134,141] text[142,156] close[156,166|158,165] close[166,173|168,172] text[173,175] open[175,182|176,181] attr[190,193|195,205|194,195|205,206]" attr[207,211|213,218|212,213|218,219]" open[182,221|183,189|219,220]/ close[221,229|223,228] text[229,231] open[231,241|232,240] open[241,248|242,247] text[248,262] close[262,270|264,269] close[270,281|272,280] text[281,283] open[283,290|284,289] text[290,294] close[294,302|296,301] text[302,304] attr[310,315|317,319|316,317|319,320]" attr[321,327|329,331|328,329|331,332]" open[304,334|305,309|332,333]/ text[334,335] close[335,341|337,340] text[341,342] end=342
```

## parses: tree

```
Document[0,342]
  childNodes: Element[0,341] name="svg" name[1,4] content[79,335] startTag[0,79] endTag[335,341]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    childNodes[0]: Text[79,81] value="\n\t"
    childNodes[1]: Element[81,125] name="title" name[82,87] content[88,117] startTag[81,88] endTag[117,125]
      childNodes: Element[88,117] name="style" name[89,94] content[95,109] startTag[88,95] endTag[109,117]
        childNodes: Text[95,109] value="rect{fill:red}"
    childNodes[2]: Text[125,127] value="\n\t"
    childNodes[3]: Element[127,173] name="desc" name[128,132] content[133,166] startTag[127,133] endTag[166,173]
      childNodes: Element[133,166] name="h:style" name[134,141] content[142,156] startTag[133,142] endTag[156,166]
        childNodes: Text[142,156] value="rect{fill:red}"
    childNodes[4]: Text[173,175] value="\n\t"
    childNodes[5]: Element[175,229] name="title" name[176,181] content[182,221] startTag[175,182] endTag[221,229]
      childNodes: Element[182,221] name="h:link" selfClosing name[183,189] content[221,221] startTag[182,221]
        attributes[0]: Attribute[190,206] name="rel" value="stylesheet" name[190,193] value[195,205]
        attributes[1]: Attribute[207,219] name="href" value="a.css" name[207,211] value[213,218]
    childNodes[6]: Text[229,231] value="\n\t"
    childNodes[7]: Element[231,281] name="metadata" name[232,240] content[241,270] startTag[231,241] endTag[270,281]
      childNodes: Element[241,270] name="style" name[242,247] content[248,262] startTag[241,248] endTag[262,270]
        childNodes: Text[248,262] value="rect{fill:red}"
    childNodes[8]: Text[281,283] value="\n\t"
    childNodes[9]: Element[283,302] name="title" name[284,289] content[290,294] startTag[283,290] endTag[294,302]
      childNodes: Text[290,294] value="Gone"
    childNodes[10]: Text[302,304] value="\n\t"
    childNodes[11]: Element[304,334] name="rect" selfClosing name[305,309] content[334,334] startTag[304,334]
      attributes[0]: Attribute[310,320] name="width" value="50" name[310,315] value[317,319]
      attributes[1]: Attribute[321,332] name="height" value="50" name[321,327] value[329,331]
    childNodes[12]: Text[334,335] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<title><style>rect{fill:red}</style></title>
	<desc><h:style>rect{fill:red}</h:style></desc>
	<title><h:link rel="stylesheet" href="a.css"/></title>
	<metadata><style>rect{fill:red}</style></metadata>
	<title>Gone</title>
	<rect width="50" height="50"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgTitles":true,"removeSvgDescriptions":true,"removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<title><style>rect{fill:red}</style></title>
	<desc><h:style>rect{fill:red}</h:style></desc>
	<title><h:link rel="stylesheet" href="a.css"/></title>
	<metadata><style>rect{fill:red}</style></metadata>
	
	<rect width="50" height="50"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<title><style>rect{fill:red}</style></title>
	<desc><h:style>rect{fill:red}</h:style></desc>
	<title><h:link rel="stylesheet" href="a.css"/></title>
	<metadata><style>rect{fill:red}</style></metadata>
	<title>Gone</title>
	<rect width="50" height="50"/>
</svg>

```
