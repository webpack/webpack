## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,100] attr[106,110|112,117|111,112|117,118]" attr[119,125|127,131|126,127|131,132]" attr[133,134|136,137|135,136|137,138]" attr[139,140|142,143|141,142|143,144]" attr[145,150|152,153|151,152|153,154]" attr[155,161|163,164|162,163|164,165]" open[100,168|101,105|166,167]/ text[168,173] attr[179,183|185,191|184,185|191,192]" attr[193,199|201,204|200,201|204,205]" attr[206,207|209,210|208,209|210,211]" attr[212,213|215,216|214,215|216,217]" attr[218,223|225,226|224,225|226,227]" attr[228,234|236,237|235,236|237,238]" open[173,241|174,178|239,240]/ text[241,246] attr[252,256|258,262|257,258|262,263]" attr[264,270|272,275|271,272|275,276]" attr[277,278|280,282|279,280|282,283]" attr[284,285|287,288|286,287|288,289]" attr[290,295|297,298|296,297|298,299]" attr[300,306|308,309|307,308|309,310]" open[246,313|247,251|311,312]/ text[313,314] close[314,320|316,319] text[320,321] end=321
```

## parses: tree

```
Document[0,321]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,320] name="svg" name[56,59] content[95,314] startTag[55,95] endTag[314,320]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,100] value="\n    "
    childNodes[1]: Element[100,168] name="rect" selfClosing name[101,105] content[168,168] startTag[100,168]
      attributes[0]: Attribute[106,118] name="fill" value="green" name[106,110] value[112,117]
      attributes[1]: Attribute[119,132] name="stroke" value="blue" name[119,125] value[127,131]
      attributes[2]: Attribute[133,138] name="x" value="0" name[133,134] value[136,137]
      attributes[3]: Attribute[139,144] name="y" value="0" name[139,140] value[142,143]
      attributes[4]: Attribute[145,154] name="width" value="4" name[145,150] value[152,153]
      attributes[5]: Attribute[155,165] name="height" value="4" name[155,161] value[163,164]
    childNodes[2]: Text[168,173] value="\n    "
    childNodes[3]: Element[173,241] name="rect" selfClosing name[174,178] content[241,241] startTag[173,241]
      attributes[0]: Attribute[179,192] name="fill" value="yellow" name[179,183] value[185,191]
      attributes[1]: Attribute[193,205] name="stroke" value="red" name[193,199] value[201,204]
      attributes[2]: Attribute[206,211] name="x" value="8" name[206,207] value[209,210]
      attributes[3]: Attribute[212,217] name="y" value="0" name[212,213] value[215,216]
      attributes[4]: Attribute[218,227] name="width" value="4" name[218,223] value[225,226]
      attributes[5]: Attribute[228,238] name="height" value="4" name[228,234] value[236,237]
    childNodes[4]: Text[241,246] value="\n    "
    childNodes[5]: Element[246,313] name="rect" selfClosing name[247,251] content[313,313] startTag[246,313]
      attributes[0]: Attribute[252,263] name="fill" value="blue" name[252,256] value[258,262]
      attributes[1]: Attribute[264,276] name="stroke" value="red" name[264,270] value[272,275]
      attributes[2]: Attribute[277,283] name="x" value="16" name[277,278] value[280,282]
      attributes[3]: Attribute[284,289] name="y" value="0" name[284,285] value[287,288]
      attributes[4]: Attribute[290,299] name="width" value="4" name[290,295] value[297,298]
      attributes[5]: Attribute[300,310] name="height" value="4" name[300,306] value[308,309]
    childNodes[6]: Text[313,314] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="green" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="yellow" stroke="red" x="8" y="0" width="4" height="4"/>
    <rect fill="blue" stroke="red" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="green" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="yellow" stroke="red" x="8" y="0" width="4" height="4"/>
    <rect fill="blue" stroke="red" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect fill="green" height="4" stroke="blue" width="4"/><rect fill="yellow" height="4" stroke="red" width="4" x="8"/><rect fill="blue" height="4" stroke="red" width="4" x="16"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="green" stroke="blue" x="0" y="0" width="4" height="4"/>
    <rect fill="yellow" stroke="red" x="8" y="0" width="4" height="4"/>
    <rect fill="blue" stroke="red" x="16" y="0" width="4" height="4"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="green" stroke="blue" x="0" y="0" width="4" height="4" />
    <rect fill="yellow" stroke="red" x="8" y="0" width="4" height="4" />
    <rect fill="blue" stroke="red" x="16" y="0" width="4" height="4" />
</svg>

```
