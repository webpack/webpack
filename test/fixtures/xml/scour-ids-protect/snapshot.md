## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,85|87,90|86,87|90,91]" attr[92,97|99,102|98,99|102,103]" open[39,104|40,43] text[104,106] attr[112,114|116,121|115,116|121,122]" attr[123,124|126,128|125,126|128,129]" attr[130,131|133,135|132,133|135,136]" open[106,137|107,111] text[137,143] close[143,150|145,149] text[150,152] attr[158,160|162,167|161,162|167,168]" attr[169,170|172,174|171,172|174,175]" attr[176,177|179,181|178,179|181,182]" open[152,183|153,157] text[183,189] close[189,196|191,195] text[196,198] attr[204,206|208,213|207,208|213,214]" attr[215,216|218,220|217,218|220,221]" attr[222,223|225,227|224,225|227,228]" open[198,229|199,203] text[229,235] close[235,242|237,241] text[242,244] attr[250,252|254,265|253,254|265,266]" attr[267,268|270,272|269,270|272,273]" attr[274,275|277,279|276,277|279,280]" open[244,281|245,249] text[281,292] close[292,299|294,298] text[299,301] attr[307,309|311,319|310,311|319,320]" attr[321,322|324,326|323,324|326,327]" attr[328,329|331,334|330,331|334,335]" open[301,336|302,306] text[336,343] close[343,350|345,349] text[350,351] close[351,357|353,356] text[357,358] end=358
```

## parses: tree

```
Document[0,358]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,357] name="svg" name[40,43] content[104,351] startTag[39,104] endTag[351,357]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,91] name="height" value="110" name[79,85] value[87,90]
    attributes[2]: Attribute[92,103] name="width" value="100" name[92,97] value[99,102]
    childNodes[0]: Text[104,106] value="\n "
    childNodes[1]: Element[106,150] name="text" name[107,111] content[137,143] startTag[106,137] endTag[143,150]
      attributes[0]: Attribute[112,122] name="id" value="text1" name[112,114] value[116,121]
      attributes[1]: Attribute[123,129] name="x" value="10" name[123,124] value[126,128]
      attributes[2]: Attribute[130,136] name="y" value="20" name[130,131] value[133,135]
      childNodes: Text[137,143] value="Text 1"
    childNodes[2]: Text[150,152] value="\n "
    childNodes[3]: Element[152,196] name="text" name[153,157] content[183,189] startTag[152,183] endTag[189,196]
      attributes[0]: Attribute[158,168] name="id" value="text2" name[158,160] value[162,167]
      attributes[1]: Attribute[169,175] name="x" value="10" name[169,170] value[172,174]
      attributes[2]: Attribute[176,182] name="y" value="40" name[176,177] value[179,181]
      childNodes: Text[183,189] value="Text 2"
    childNodes[4]: Text[196,198] value="\n "
    childNodes[5]: Element[198,242] name="text" name[199,203] content[229,235] startTag[198,229] endTag[235,242]
      attributes[0]: Attribute[204,214] name="id" value="text3" name[204,206] value[208,213]
      attributes[1]: Attribute[215,221] name="x" value="10" name[215,216] value[218,220]
      attributes[2]: Attribute[222,228] name="y" value="60" name[222,223] value[225,227]
      childNodes: Text[229,235] value="Text 3"
    childNodes[6]: Text[242,244] value="\n "
    childNodes[7]: Element[244,299] name="text" name[245,249] content[281,292] startTag[244,281] endTag[292,299]
      attributes[0]: Attribute[250,266] name="id" value="text_custom" name[250,252] value[254,265]
      attributes[1]: Attribute[267,273] name="x" value="10" name[267,268] value[270,272]
      attributes[2]: Attribute[274,280] name="y" value="80" name[274,275] value[277,279]
      childNodes: Text[281,292] value="Text custom"
    childNodes[8]: Text[299,301] value="\n "
    childNodes[9]: Element[301,350] name="text" name[302,306] content[336,343] startTag[301,336] endTag[343,350]
      attributes[0]: Attribute[307,320] name="id" value="my_text1" name[307,309] value[311,319]
      attributes[1]: Attribute[321,327] name="x" value="10" name[321,322] value[324,326]
      attributes[2]: Attribute[328,335] name="y" value="100" name[328,329] value[331,334]
      childNodes: Text[336,343] value="My text"
    childNodes[10]: Text[350,351] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" height="110" width="100">
 <text id="text1" x="10" y="20">Text 1</text>
 <text id="text2" x="10" y="40">Text 2</text>
 <text id="text3" x="10" y="60">Text 3</text>
 <text id="text_custom" x="10" y="80">Text custom</text>
 <text id="my_text1" x="10" y="100">My text</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" height="110" width="100">
 <text id="text1" x="10" y="20">Text 1</text>
 <text id="text2" x="10" y="40">Text 2</text>
 <text id="text3" x="10" y="60">Text 3</text>
 <text id="text_custom" x="10" y="80">Text custom</text>
 <text id="my_text1" x="10" y="100">My text</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="110" width="100" xmlns="http://www.w3.org/2000/svg"><text id="text1" x="10" y="20">Text 1</text><text id="text2" x="10" y="40">Text 2</text><text id="text3" x="10" y="60">Text 3</text><text id="text_custom" x="10" y="80">Text custom</text><text id="my_text1" x="10" y="100">My text</text></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" height="110" width="100">
 <text id="text1" x="10" y="20">Text 1</text>
 <text id="text2" x="10" y="40">Text 2</text>
 <text id="text3" x="10" y="60">Text 3</text>
 <text id="text_custom" x="10" y="80">Text custom</text>
 <text id="my_text1" x="10" y="100">My text</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" height="110" width="100">
 <text id="text1" x="10" y="20">Text 1</text>
 <text id="text2" x="10" y="40">Text 2</text>
 <text id="text3" x="10" y="60">Text 3</text>
 <text id="text_custom" x="10" y="80">Text custom</text>
 <text id="my_text1" x="10" y="100">My text</text>
</svg>

```
