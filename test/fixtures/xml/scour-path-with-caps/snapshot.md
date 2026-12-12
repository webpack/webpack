## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[103,105|107,111|106,107|111,112]" attr[113,114|116,124|115,116|124,125]" open[97,127|98,102|125,126]/ text[127,129] attr[135,137|139,148|138,139|148,149]" attr[150,151|153,161|152,153|161,162]" attr[163,177|179,183|178,179|183,184]" open[129,186|130,134|184,185]/ text[186,188] attr[194,196|198,208|197,198|208,209]" attr[210,211|213,221|212,213|221,222]" attr[223,237|239,244|238,239|244,245]" open[188,247|189,193|245,246]/ text[247,249] attr[255,257|259,270|258,259|270,271]" attr[272,273|275,283|274,275|283,284]" attr[285,299|301,307|300,301|307,308]" open[249,310|250,254|308,309]/ text[310,312] attr[318,320|322,332|321,322|332,333]" attr[334,335|337,345|336,337|345,346]" attr[347,352|354,373|353,354|373,374]" open[312,376|313,317|374,375]/ text[376,378] attr[384,386|388,399|387,388|399,400]" attr[401,402|404,412|403,404|412,413]" attr[414,419|421,441|420,421|441,442]" open[378,444|379,383|442,443]/ text[444,446] attr[452,454|456,468|455,456|468,469]" attr[470,471|473,481|472,473|481,482]" attr[483,488|490,511|489,490|511,512]" open[446,514|447,451|512,513]/ text[514,515] close[515,521|517,520] text[521,522] end=522
```

## parses: tree

```
Document[0,522]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,521] name="svg" name[56,59] content[95,515] startTag[55,95] endTag[515,521]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n "
    childNodes[1]: Element[97,127] name="path" selfClosing name[98,102] content[127,127] startTag[97,127]
      attributes[0]: Attribute[103,112] name="id" value="none" name[103,105] value[107,111]
      attributes[1]: Attribute[113,125] name="d" value="m0 0 0 0" name[113,114] value[116,124]
    childNodes[2]: Text[127,129] value="\n "
    childNodes[3]: Element[129,186] name="path" selfClosing name[130,134] content[186,186] startTag[129,186]
      attributes[0]: Attribute[135,149] name="id" value="attr_butt" name[135,137] value[139,148]
      attributes[1]: Attribute[150,162] name="d" value="m0 0 0 0" name[150,151] value[153,161]
      attributes[2]: Attribute[163,184] name="stroke-linecap" value="butt" name[163,177] value[179,183]
    childNodes[4]: Text[186,188] value="\n "
    childNodes[5]: Element[188,247] name="path" selfClosing name[189,193] content[247,247] startTag[188,247]
      attributes[0]: Attribute[194,209] name="id" value="attr_round" name[194,196] value[198,208]
      attributes[1]: Attribute[210,222] name="d" value="m0 0 0 0" name[210,211] value[213,221]
      attributes[2]: Attribute[223,245] name="stroke-linecap" value="round" name[223,237] value[239,244]
    childNodes[6]: Text[247,249] value="\n "
    childNodes[7]: Element[249,310] name="path" selfClosing name[250,254] content[310,310] startTag[249,310]
      attributes[0]: Attribute[255,271] name="id" value="attr_square" name[255,257] value[259,270]
      attributes[1]: Attribute[272,284] name="d" value="m0 0 0 0" name[272,273] value[275,283]
      attributes[2]: Attribute[285,308] name="stroke-linecap" value="square" name[285,299] value[301,307]
    childNodes[8]: Text[310,312] value="\n "
    childNodes[9]: Element[312,376] name="path" selfClosing name[313,317] content[376,376] startTag[312,376]
      attributes[0]: Attribute[318,333] name="id" value="style_butt" name[318,320] value[322,332]
      attributes[1]: Attribute[334,346] name="d" value="m0 0 0 0" name[334,335] value[337,345]
      attributes[2]: Attribute[347,374] name="style" value="stroke-linecap:butt" name[347,352] value[354,373]
    childNodes[10]: Text[376,378] value="\n "
    childNodes[11]: Element[378,444] name="path" selfClosing name[379,383] content[444,444] startTag[378,444]
      attributes[0]: Attribute[384,400] name="id" value="style_round" name[384,386] value[388,399]
      attributes[1]: Attribute[401,413] name="d" value="m0 0 0 0" name[401,402] value[404,412]
      attributes[2]: Attribute[414,442] name="style" value="stroke-linecap:round" name[414,419] value[421,441]
    childNodes[12]: Text[444,446] value="\n "
    childNodes[13]: Element[446,514] name="path" selfClosing name[447,451] content[514,514] startTag[446,514]
      attributes[0]: Attribute[452,469] name="id" value="style_square" name[452,454] value[456,468]
      attributes[1]: Attribute[470,482] name="d" value="m0 0 0 0" name[470,471] value[473,481]
      attributes[2]: Attribute[483,512] name="style" value="stroke-linecap:square" name[483,488] value[490,511]
    childNodes[14]: Text[514,515] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <path id="none" d="m0 0 0 0"/>
 <path id="attr_butt" d="m0 0 0 0" stroke-linecap="butt"/>
 <path id="attr_round" d="m0 0 0 0" stroke-linecap="round"/>
 <path id="attr_square" d="m0 0 0 0" stroke-linecap="square"/>
 <path id="style_butt" d="m0 0 0 0" style="stroke-linecap:butt"/>
 <path id="style_round" d="m0 0 0 0" style="stroke-linecap:round"/>
 <path id="style_square" d="m0 0 0 0" style="stroke-linecap:square"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <path id="none" d="m0 0 0 0"/>
 <path id="attr_butt" d="m0 0 0 0" stroke-linecap="butt"/>
 <path id="attr_round" d="m0 0 0 0" stroke-linecap="round"/>
 <path id="attr_square" d="m0 0 0 0" stroke-linecap="square"/>
 <path id="style_butt" d="m0 0 0 0" style="stroke-linecap:butt"/>
 <path id="style_round" d="m0 0 0 0" style="stroke-linecap:round"/>
 <path id="style_square" d="m0 0 0 0" style="stroke-linecap:square"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m0 0v0" id="none"/><path d="m0 0v0" id="attr_butt" stroke-linecap="butt"/><path d="m0 0v0" id="attr_round" stroke-linecap="round"/><path d="m0 0v0" id="attr_square" stroke-linecap="square"/><path d="m0 0v0" id="style_butt" stroke-linecap="butt"/><path d="m0 0v0" id="style_round" stroke-linecap="round"/><path d="m0 0v0" id="style_square" stroke-linecap="square"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <path id="none" d="m0 0 0 0"/>
 <path id="attr_butt" d="m0 0 0 0" stroke-linecap="butt"/>
 <path id="attr_round" d="m0 0 0 0" stroke-linecap="round"/>
 <path id="attr_square" d="m0 0 0 0" stroke-linecap="square"/>
 <path id="style_butt" d="m0 0 0 0" style="stroke-linecap:butt"/>
 <path id="style_round" d="m0 0 0 0" style="stroke-linecap:round"/>
 <path id="style_square" d="m0 0 0 0" style="stroke-linecap:square"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
 <path id="none" d="m0 0 0 0"/>
 <path id="attr_butt" d="m0 0 0 0" stroke-linecap="butt"/>
 <path id="attr_round" d="m0 0 0 0" stroke-linecap="round"/>
 <path id="attr_square" d="m0 0 0 0" stroke-linecap="square"/>
 <path id="style_butt" d="m0 0 0 0" style="stroke-linecap:butt"/>
 <path id="style_round" d="m0 0 0 0" style="stroke-linecap:round"/>
 <path id="style_square" d="m0 0 0 0" style="stroke-linecap:square"/>
</svg>

```
