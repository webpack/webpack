## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" open[55,109|56,59] text[109,111] open[111,117|112,116] text[117,122] attr[138,140|142,154|141,142|154,155]" attr[156,158|160,161|159,160|161,162]" attr[163,165|167,168|166,167|168,169]" attr[170,172|174,175|173,174|175,176]" attr[177,179|181,182|180,181|182,183]" open[122,184|123,137] text[184,188] attr[194,200|202,204|201,202|204,205]" attr[206,216|218,227|217,218|227,228]" open[188,230|189,193|228,229]/ text[230,234] attr[240,246|248,251|247,248|251,252]" attr[253,263|265,273|264,265|273,274]" open[234,276|235,239|274,275]/ text[276,280] attr[286,292|294,297|293,294|297,298]" attr[299,309|311,319|310,311|319,320]" open[280,322|281,285|320,321]/ text[322,326] attr[332,338|340,344|339,340|344,345]" attr[346,356|358,363|357,358|363,364]" open[326,366|327,331|364,365]/ text[366,371] close[371,388|373,387] text[388,390] close[390,397|392,396] text[397,398] attr[404,409|411,449|410,411|449,450]" attr[451,452|454,455|453,454|455,456]" attr[457,458|460,461|459,460|461,462]" attr[463,469|471,474|470,471|474,475]" attr[476,481|483,486|482,483|486,487]" open[398,489|399,403|487,488]/ text[489,490] close[490,496|492,495] text[496,497] end=497
```

## parses: tree

```
Document[0,497]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,496] name="svg" name[56,59] content[109,490] startTag[55,109] endTag[490,496]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="version" value="1.1" name[95,102] value[104,107]
    childNodes[0]: Text[109,111] value=" \n"
    childNodes[1]: Element[111,397] name="defs" name[112,116] content[117,390] startTag[111,117] endTag[390,397]
      childNodes[0]: Text[117,122] value="\n    "
      childNodes[1]: Element[122,388] name="linearGradient" name[123,137] content[184,371] startTag[122,184] endTag[371,388]
        attributes[0]: Attribute[138,155] name="id" value="sea-gradient" name[138,140] value[142,154]
        attributes[1]: Attribute[156,162] name="x1" value="0" name[156,158] value[160,161]
        attributes[2]: Attribute[163,169] name="x2" value="0" name[163,165] value[167,168]
        attributes[3]: Attribute[170,176] name="y1" value="0" name[170,172] value[174,175]
        attributes[4]: Attribute[177,183] name="y2" value="1" name[177,179] value[181,182]
        childNodes[0]: Text[184,188] value="\n\t\t\t"
        childNodes[1]: Element[188,230] name="stop" selfClosing name[189,193] content[230,230] startTag[188,230]
          attributes[0]: Attribute[194,205] name="offset" value="0%" name[194,200] value[202,204]
          attributes[1]: Attribute[206,228] name="stop-color" value="lightgrey" name[206,216] value[218,227]
        childNodes[2]: Text[230,234] value="\n\t\t\t"
        childNodes[3]: Element[234,276] name="stop" selfClosing name[235,239] content[276,276] startTag[234,276]
          attributes[0]: Attribute[240,252] name="offset" value="0.5" name[240,246] value[248,251]
          attributes[1]: Attribute[253,274] name="stop-color" value="darkgrey" name[253,263] value[265,273]
        childNodes[4]: Text[276,280] value="\n\t\t\t"
        childNodes[5]: Element[280,322] name="stop" selfClosing name[281,285] content[322,322] startTag[280,322]
          attributes[0]: Attribute[286,298] name="offset" value="50%" name[286,292] value[294,297]
          attributes[1]: Attribute[299,320] name="stop-color" value="darkgrey" name[299,309] value[311,319]
        childNodes[6]: Text[322,326] value="\n\t\t\t"
        childNodes[7]: Element[326,366] name="stop" selfClosing name[327,331] content[366,366] startTag[326,366]
          attributes[0]: Attribute[332,345] name="offset" value="100%" name[332,338] value[340,344]
          attributes[1]: Attribute[346,364] name="stop-color" value="white" name[346,356] value[358,363]
        childNodes[8]: Text[366,371] value="\n    "
      childNodes[2]: Text[388,390] value="\n "
    childNodes[2]: Text[397,398] value="\n"
    childNodes[3]: Element[398,489] name="rect" selfClosing name[399,403] content[489,489] startTag[398,489]
      attributes[0]: Attribute[404,450] name="style" value="fill: url(#sea-gradient) rgb(0, 0, 0);" name[404,409] value[411,449]
      attributes[1]: Attribute[451,456] name="y" value="0" name[451,452] value[454,455]
      attributes[2]: Attribute[457,462] name="x" value="0" name[457,458] value[460,461]
      attributes[3]: Attribute[463,475] name="height" value="100" name[463,469] value[471,474]
      attributes[4]: Attribute[476,487] name="width" value="100" name[476,481] value[483,486]
    childNodes[4]: Text[489,490] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1"> 
<defs>
    <linearGradient id="sea-gradient" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0%" stop-color="lightgrey"/>
			<stop offset="0.5" stop-color="darkgrey"/>
			<stop offset="50%" stop-color="darkgrey"/>
			<stop offset="100%" stop-color="white"/>
    </linearGradient>
 </defs>
<rect
  style="fill: url(#sea-gradient) rgb(0, 0, 0);" y="0" x="0" height="100"
  width="100"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1"> 
<defs>
    <linearGradient id="sea-gradient" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0%" stop-color="lightgrey"/>
			<stop offset="0.5" stop-color="darkgrey"/>
			<stop offset="50%" stop-color="darkgrey"/>
			<stop offset="100%" stop-color="white"/>
    </linearGradient>
 </defs>
<rect style="fill: url(#sea-gradient) rgb(0, 0, 0);" y="0" x="0" height="100" width="100"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1"> 
<defs>
    <linearGradient id="sea-gradient" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0%" stop-color="lightgrey"/>
			<stop offset="0.5" stop-color="darkgrey"/>
			<stop offset="50%" stop-color="darkgrey"/>
			<stop offset="100%" stop-color="white"/>
    </linearGradient>
 </defs>
<rect style="fill:url(#sea-gradient)#000" y="0" x="0" height="100" width="100"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="sea-gradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="lightgrey"/><stop offset=".5" stop-color="darkgrey"/><stop offset="50%" stop-color="darkgrey"/><stop offset="100%" stop-color="white"/></linearGradient><rect height="100" style="fill: url(#sea-gradient) rgb(0, 0, 0);" width="100"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1"> 
<defs>
    <linearGradient id="sea-gradient" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0%" stop-color="lightgrey"/>
			<stop offset="0.5" stop-color="darkgrey"/>
			<stop offset="50%" stop-color="darkgrey"/>
			<stop offset="100%" stop-color="white"/>
    </linearGradient>
 </defs>
<rect style="fill: url(#sea-gradient) rgb(0, 0, 0);" y="0" x="0" height="100" width="100"/>
</svg>

```
