## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,66|68,71|67,68|71,72]" attr[73,78|80,83|79,80|83,84]" attr[85,90|92,118|91,92|118,119]" open[55,121|56,59] text[121,123] open[123,129|124,128] text[129,132] attr[139,140|142,144|141,142|144,145]" attr[146,147|149,151|148,149|151,152]" attr[153,158|160,182|159,160|182,183]" open[132,184|133,138] text[184,189] close[189,197|191,196] text[197,200] attr[207,208|210,212|209,210|212,213]" attr[214,215|217,219|216,217|219,220]" attr[221,226|228,250|227,228|250,251]" open[200,252|201,206] text[252,257] close[257,265|259,264] text[265,268] attr[275,276|278,280|277,278|280,281]" attr[282,283|285,287|284,285|287,288]" attr[289,294|296,318|295,296|318,319]" open[268,320|269,274] text[320,325] close[325,333|327,332] text[333,335] close[335,342|337,341] text[342,343] close[343,349|345,348] text[349,350] end=350
```

## parses: tree

```
Document[0,350]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,349] name="svg" name[56,59] content[121,343] startTag[55,121] endTag[343,349]
    attributes[0]: Attribute[60,72] name="height" value="100" name[60,66] value[68,71]
    attributes[1]: Attribute[73,84] name="width" value="100" name[73,78] value[80,83]
    attributes[2]: Attribute[85,119] name="xmlns" value="http://www.w3.org/2000/svg" name[85,90] value[92,118]
    childNodes[0]: Text[121,123] value="\n "
    childNodes[1]: Element[123,342] name="text" name[124,128] content[129,335] startTag[123,129] endTag[335,342]
      childNodes[0]: Text[129,132] value="\n  "
      childNodes[1]: Element[132,197] name="tspan" name[133,138] content[184,189] startTag[132,184] endTag[189,197]
        attributes[0]: Attribute[139,145] name="x" value="10" name[139,140] value[142,144]
        attributes[1]: Attribute[146,152] name="y" value="30" name[146,147] value[149,151]
        attributes[2]: Attribute[153,183] name="style" value="font-family:sans-serif" name[153,158] value[160,182]
        childNodes: Text[184,189] value="text1"
      childNodes[2]: Text[197,200] value="\n  "
      childNodes[3]: Element[200,265] name="tspan" name[201,206] content[252,257] startTag[200,252] endTag[257,265]
        attributes[0]: Attribute[207,213] name="x" value="10" name[207,208] value[210,212]
        attributes[1]: Attribute[214,220] name="y" value="50" name[214,215] value[217,219]
        attributes[2]: Attribute[221,251] name="style" value="font-family:sans-serif" name[221,226] value[228,250]
        childNodes: Text[252,257] value="text2"
      childNodes[4]: Text[265,268] value="\n  "
      childNodes[5]: Element[268,333] name="tspan" name[269,274] content[320,325] startTag[268,320] endTag[325,333]
        attributes[0]: Attribute[275,281] name="x" value="10" name[275,276] value[278,280]
        attributes[1]: Attribute[282,288] name="y" value="70" name[282,283] value[285,287]
        attributes[2]: Attribute[289,319] name="style" value="font-family:sans-serif" name[289,294] value[296,318]
        childNodes: Text[320,325] value="text3"
      childNodes[6]: Text[333,335] value="\n "
    childNodes[2]: Text[342,343] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg height="100" width="100" xmlns="http://www.w3.org/2000/svg">
 <text>
  <tspan x="10" y="30" style="font-family:sans-serif">text1</tspan>
  <tspan x="10" y="50" style="font-family:sans-serif">text2</tspan>
  <tspan x="10" y="70" style="font-family:sans-serif">text3</tspan>
 </text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg height="100" width="100" xmlns="http://www.w3.org/2000/svg">
 <text>
  <tspan x="10" y="30" style="font-family:sans-serif">text1</tspan>
  <tspan x="10" y="50" style="font-family:sans-serif">text2</tspan>
  <tspan x="10" y="70" style="font-family:sans-serif">text3</tspan>
 </text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="100" width="100" xmlns="http://www.w3.org/2000/svg"><text>
  <tspan style="font-family:sans-serif" x="10" y="30">text1</tspan>
  <tspan style="font-family:sans-serif" x="10" y="50">text2</tspan>
  <tspan style="font-family:sans-serif" x="10" y="70">text3</tspan>
 </text></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg height="100" width="100" xmlns="http://www.w3.org/2000/svg">
 <text>
  <tspan x="10" y="30" style="font-family:sans-serif">text1</tspan>
  <tspan x="10" y="50" style="font-family:sans-serif">text2</tspan>
  <tspan x="10" y="70" style="font-family:sans-serif">text3</tspan>
 </text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg height="100" width="100" xmlns="http://www.w3.org/2000/svg" >
 <text>
  <tspan x="10" y="30" style="font-family:sans-serif">text1</tspan>
  <tspan x="10" y="50" style="font-family:sans-serif">text2</tspan>
  <tspan x="10" y="70" style="font-family:sans-serif">text3</tspan>
 </text>
</svg>

```
