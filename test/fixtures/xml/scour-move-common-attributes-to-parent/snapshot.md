## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] attr[99,111|113,116|112,113|116,117]" open[96,118|97,98] text[118,121] attr[127,131|133,137|132,133|137,138]" attr[139,145|147,151|146,147|151,152]" attr[153,165|167,168|166,167|168,169]" attr[170,175|177,180|176,177|180,181]" attr[182,188|190,193|189,190|193,194]" open[121,196|122,126|194,195]/ text[196,199] attr[205,209|211,215|210,211|215,216]" attr[217,222|224,227|223,224|227,228]" attr[229,235|237,240|236,237|240,241]" open[199,244|200,204|242,243]/ text[244,247] attr[255,259|261,265|260,261|265,266]" attr[267,273|275,278|274,275|278,279]" attr[280,282|284,286|283,284|286,287]" attr[288,290|292,294|291,292|294,295]" attr[296,297|299,301|298,299|301,302]" open[247,305|248,254|303,304]/ text[305,306] close[306,310|308,309] text[310,311] open[311,317|312,316] text[317,323] attr[330,340|342,348|341,342|348,349]" open[323,350|324,329] text[350,356] close[356,364|358,363] text[364,373] attr[380,390|392,398|391,392|398,399]" open[373,400|374,379] text[400,412] close[412,420|414,419] text[420,421] close[421,428|423,427] text[428,429] close[429,435|431,434] text[435,436] end=436
```

## parses: tree

```
Document[0,436]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,435] name="svg" name[56,59] content[95,429] startTag[55,95] endTag[429,435]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,310] name="g" name[97,98] content[118,306] startTag[96,118] endTag[306,310]
      attributes: Attribute[99,117] name="fill-opacity" value="0.4" name[99,111] value[113,116]
      childNodes[0]: Text[118,121] value="\n  "
      childNodes[1]: Element[121,196] name="rect" selfClosing name[122,126] content[196,196] startTag[121,196]
        attributes[0]: Attribute[127,138] name="fill" value="#0F0" name[127,131] value[133,137]
        attributes[1]: Attribute[139,152] name="stroke" value="#0F0" name[139,145] value[147,151]
        attributes[2]: Attribute[153,169] name="stroke-width" value="5" name[153,165] value[167,168]
        attributes[3]: Attribute[170,181] name="width" value="100" name[170,175] value[177,180]
        attributes[4]: Attribute[182,194] name="height" value="300" name[182,188] value[190,193]
      childNodes[2]: Text[196,199] value="\n  "
      childNodes[3]: Element[199,244] name="rect" selfClosing name[200,204] content[244,244] startTag[199,244]
        attributes[0]: Attribute[205,216] name="fill" value="#0F0" name[205,209] value[211,215]
        attributes[1]: Attribute[217,228] name="width" value="200" name[217,222] value[224,227]
        attributes[2]: Attribute[229,241] name="height" value="100" name[229,235] value[237,240]
      childNodes[4]: Text[244,247] value="\n  "
      childNodes[5]: Element[247,305] name="circle" selfClosing name[248,254] content[305,305] startTag[247,305]
        attributes[0]: Attribute[255,266] name="fill" value="#0F0" name[255,259] value[261,265]
        attributes[1]: Attribute[267,279] name="stroke" value="0F0" name[267,273] value[275,278]
        attributes[2]: Attribute[280,287] name="cx" value="50" name[280,282] value[284,286]
        attributes[3]: Attribute[288,295] name="cy" value="50" name[288,290] value[292,294]
        attributes[4]: Attribute[296,302] name="r" value="20" name[296,297] value[299,301]
      childNodes[6]: Text[305,306] value="\n"
    childNodes[2]: Text[310,311] value="\n"
    childNodes[3]: Element[311,428] name="text" name[312,316] content[317,421] startTag[311,317] endTag[421,428]
      childNodes[0]: Text[317,323] value="Hello\n"
      childNodes[1]: Element[323,364] name="tspan" name[324,329] content[350,356] startTag[323,350] endTag[356,364]
        attributes: Attribute[330,349] name="font-style" value="italic" name[330,340] value[342,348]
        childNodes: Text[350,356] value="World!"
      childNodes[2]: Text[364,373] value="\nGoodbye\n"
      childNodes[3]: Element[373,420] name="tspan" name[374,379] content[400,412] startTag[373,400] endTag[412,420]
        attributes: Attribute[380,399] name="font-style" value="italic" name[380,390] value[392,398]
        childNodes: Text[400,412] value="Cruel World!"
      childNodes[4]: Text[420,421] value="\n"
    childNodes[4]: Text[428,429] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<g fill-opacity="0.4">
  <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#0F0" width="200" height="100"/>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/>
</g>
<text>Hello
<tspan font-style="italic">World!</tspan>
Goodbye
<tspan font-style="italic">Cruel World!</tspan>
</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g fill-opacity="0.4">
  <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#0F0" width="200" height="100"/>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/>
</g>
<text>Hello
<tspan font-style="italic">World!</tspan>
Goodbye
<tspan font-style="italic">Cruel World!</tspan>
</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="#0F0" fill-opacity=".4"><rect stroke="#0F0" height="300" stroke-width="5" width="100"/><path d="M0 0h200v100H0"/><circle stroke="0F0" cx="50" cy="50" r="20"/></g><text>Hello
<tspan font-style="italic">World!</tspan>
Goodbye
<tspan font-style="italic">Cruel World!</tspan>
</text></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g fill-opacity="0.4">
  <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#0F0" width="200" height="100"/>
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20"/>
</g>
<text>Hello
<tspan font-style="italic">World!</tspan>
Goodbye
<tspan font-style="italic">Cruel World!</tspan>
</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<g fill-opacity="0.4">
  <rect fill="#0F0" stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#0F0" width="200" height="100" />
  <circle fill="#0F0" stroke="0F0" cx="50" cy="50" r="20" />
</g>
<text>Hello
<tspan font-style="italic">World!</tspan>
Goodbye
<tspan font-style="italic">Cruel World!</tspan>
</text>
</svg>

```
