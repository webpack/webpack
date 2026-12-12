## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,97|99,102|98,99|102,103]" open[55,104|56,59] text[104,105] open[105,111|106,110] text[111,114] attr[121,123|125,131|124,125|131,132]" open[114,133|115,120] text[133,138] close[138,146|140,145] text[146,149] attr[155,157|159,161|158,159|161,162]' open[149,165|150,154|163,164]/ text[165,168] attr[184,186|188,205|187,188|205,206]" open[168,207|169,183] text[207,212] attr[218,224|226,229|225,226|229,230]" attr[231,241|243,247|242,243|247,248]" attr[249,251|253,261|252,253|261,262]" open[212,264|213,217|262,263]/ text[264,267] close[267,284|269,283] text[284,285] close[285,292|287,291] text[292,293] attr[299,301|303,305|302,303|305,306]' attr[307,311|313,336|312,313|336,337]" open[293,340|294,298|338,339]/ text[340,341] close[341,347|343,346] text[347,348] end=348
```

## parses: tree

```
Document[0,348]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,347] name="svg" name[56,59] content[104,341] startTag[55,104] endTag[341,347]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,103] name="id" value="boo" name[95,97] value[99,102]
    childNodes[0]: Text[104,105] value="\n"
    childNodes[1]: Element[105,292] name="defs" name[106,110] content[111,285] startTag[105,111] endTag[285,292]
      childNodes[0]: Text[111,114] value="\n  "
      childNodes[1]: Element[114,146] name="title" name[115,120] content[133,138] startTag[114,133] endTag[138,146]
        attributes: Attribute[121,132] name="id" value="title1" name[121,123] value[125,131]
        childNodes: Text[133,138] value="Fooey"
      childNodes[2]: Text[146,149] value="\n  "
      childNodes[3]: Element[149,165] name="rect" selfClosing name[150,154] content[165,165] startTag[149,165]
        attributes: Attribute[155,162] name="id" value="r1" name[155,157] value[159,161]
      childNodes[4]: Text[165,168] value="\n  "
      childNodes[5]: Element[168,284] name="linearGradient" name[169,183] content[207,267] startTag[168,207] endTag[267,284]
        attributes: Attribute[184,206] name="id" value="Polka_Dot_Pattern" name[184,186] value[188,205]
        childNodes[0]: Text[207,212] value="\n    "
        childNodes[1]: Element[212,264] name="stop" selfClosing name[213,217] content[264,264] startTag[212,264]
          attributes[0]: Attribute[218,230] name="offset" value="0.5" name[218,224] value[226,229]
          attributes[1]: Attribute[231,248] name="stop-color" value="blue" name[231,241] value[243,247]
          attributes[2]: Attribute[249,262] name="id" value="stop1234" name[249,251] value[253,261]
        childNodes[2]: Text[264,267] value="\n  "
      childNodes[6]: Text[284,285] value="\n"
    childNodes[2]: Text[292,293] value="\n"
    childNodes[3]: Element[293,340] name="rect" selfClosing name[294,298] content[340,340] startTag[293,340]
      attributes[0]: Attribute[299,306] name="id" value="r2" name[299,301] value[303,305]
      attributes[1]: Attribute[307,337] name="fill" value="url(#Polka_Dot_Pattern)" name[307,311] value[313,336]
    childNodes[4]: Text[340,341] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" id="boo">
<defs>
  <title id="title1">Fooey</title>
  <rect id='r1'/>
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id='r2' fill="url(#Polka_Dot_Pattern)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" id="boo">
<defs>
  <title id="title1">Fooey</title>
  <rect id="r1"/>
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id="r2" fill="url(#Polka_Dot_Pattern)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg id="boo" xmlns="http://www.w3.org/2000/svg"><defs><title id="title1">Fooey</title><rect id="r1"/><linearGradient id="Polka_Dot_Pattern"><stop id="stop1234" offset=".5" stop-color="blue"/></linearGradient></defs><rect id="r2" fill="url(#Polka_Dot_Pattern)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" id="boo">
<defs>
  <title id="title1">Fooey</title>
  <rect id="r1"/>
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id="r2" fill="url(#Polka_Dot_Pattern)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" id="boo">
<defs>
  <title id="title1">Fooey</title>
  <rect id='r1' />
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id='r2' fill="url(#Polka_Dot_Pattern)" />
</svg>

```
