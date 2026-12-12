## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,100] attr[106,110|112,115|111,112|115,116]" attr[117,123|125,129|124,125|129,130]" attr[131,132|134,135|133,134|135,136]" attr[137,138|140,141|139,140|141,142]" attr[143,148|150,151|149,150|151,152]" attr[153,159|161,162|160,161|162,163]" open[100,166|101,105|164,165]/ text[166,171] attr[177,181|183,186|182,183|186,187]" attr[188,194|196,200|195,196|200,201]" attr[202,203|205,206|204,205|206,207]" attr[208,209|211,212|210,211|212,213]" attr[214,219|221,222|220,221|222,223]" attr[224,230|232,233|231,232|233,234]" open[171,237|172,176|235,236]/ text[237,242] attr[248,252|254,257|253,254|257,258]" attr[259,265|267,271|266,267|271,272]" attr[273,274|276,278|275,276|278,279]" attr[280,281|283,284|282,283|284,285]" attr[286,291|293,294|292,293|294,295]" attr[296,302|304,305|303,304|305,306]" open[242,309|243,247|307,308]/ text[309,310] close[310,316|312,315] text[316,317] end=317
```

## parses: tree

```
Document[0,317]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,316] name="svg" name[56,59] content[95,310] startTag[55,95] endTag[310,316]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,100] value="\n    "
    childNodes[1]: Element[100,166] name="rect" selfClosing name[101,105] content[166,166] startTag[100,166]
      attributes[0]: Attribute[106,116] name="fill" value="red" name[106,110] value[112,115]
      attributes[1]: Attribute[117,130] name="stroke" value="blue" name[117,123] value[125,129]
      attributes[2]: Attribute[131,136] name="x" value="0" name[131,132] value[134,135]
      attributes[3]: Attribute[137,142] name="y" value="0" name[137,138] value[140,141]
      attributes[4]: Attribute[143,152] name="width" value="4" name[143,148] value[150,151]
      attributes[5]: Attribute[153,163] name="height" value="4" name[153,159] value[161,162]
    childNodes[2]: Text[166,171] value="\n    "
    childNodes[3]: Element[171,237] name="rect" selfClosing name[172,176] content[237,237] startTag[171,237]
      attributes[0]: Attribute[177,187] name="fill" value="red" name[177,181] value[183,186]
      attributes[1]: Attribute[188,201] name="stroke" value="blue" name[188,194] value[196,200]
      attributes[2]: Attribute[202,207] name="x" value="8" name[202,203] value[205,206]
      attributes[3]: Attribute[208,213] name="y" value="0" name[208,209] value[211,212]
      attributes[4]: Attribute[214,223] name="width" value="4" name[214,219] value[221,222]
      attributes[5]: Attribute[224,234] name="height" value="4" name[224,230] value[232,233]
    childNodes[4]: Text[237,242] value="\n    "
    childNodes[5]: Element[242,309] name="rect" selfClosing name[243,247] content[309,309] startTag[242,309]
      attributes[0]: Attribute[248,258] name="fill" value="red" name[248,252] value[254,257]
      attributes[1]: Attribute[259,272] name="stroke" value="blue" name[259,265] value[267,271]
      attributes[2]: Attribute[273,279] name="x" value="16" name[273,274] value[276,278]
      attributes[3]: Attribute[280,285] name="y" value="0" name[280,281] value[283,284]
      attributes[4]: Attribute[286,295] name="width" value="4" name[286,291] value[293,294]
      attributes[5]: Attribute[296,306] name="height" value="4" name[296,302] value[304,305]
    childNodes[6]: Text[309,310] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="red" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="8" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="red" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="8" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect fill="red" height="4" stroke="blue" width="4"/><rect fill="red" height="4" stroke="blue" width="4" x="8"/><rect fill="red" height="4" stroke="blue" width="4" x="16"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="red" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="8" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"minify","convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="red" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="8" y="0" width="4" height="4"/>
    <rect fill="red" stroke="blue" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="red" stroke="blue" x="0" y="0" width="4" height="4" />
    <rect fill="red" stroke="blue" x="8" y="0" width="4" height="4" />
    <rect fill="red" stroke="blue" x="16" y="0" width="4" height="4" />
</svg>

```
