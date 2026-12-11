## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[100,104|106,110|105,106|110,111]" attr[112,118|120,124|119,120|124,125]" open[97,126|98,99] text[126,129] attr[135,141|143,147|142,143|147,148]" attr[149,161|163,164|162,163|164,165]" attr[166,171|173,176|172,173|176,177]" attr[178,184|186,189|185,186|189,190]" open[129,192|130,134|190,191]/ text[192,195] attr[201,205|207,211|206,207|211,212]" attr[213,219|221,225|220,221|225,226]" attr[227,232|234,237|233,234|237,238]" attr[239,245|247,250|246,247|250,251]" open[195,253|196,200|251,252]/ text[253,256] attr[264,268|270,274|269,270|274,275]" attr[276,282|284,288|283,284|288,289]" attr[290,292|294,296|293,294|296,297]" attr[298,300|302,304|301,302|304,305]" attr[306,307|309,311|308,309|311,312]" open[256,314|257,263|312,313]/ text[314,316] close[316,320|318,319] text[320,321] close[321,327|323,326] text[327,328] end=328
```

## parses: tree

```
Document[0,328]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,327] name="svg" name[56,59] content[95,321] startTag[55,95] endTag[321,327]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n "
    childNodes[1]: Element[97,320] name="g" name[98,99] content[126,316] startTag[97,126] endTag[316,320]
      attributes[0]: Attribute[100,111] name="fill" value="#0F0" name[100,104] value[106,110]
      attributes[1]: Attribute[112,125] name="stroke" value="#000" name[112,118] value[120,124]
      childNodes[0]: Text[126,129] value="\n  "
      childNodes[1]: Element[129,192] name="rect" selfClosing name[130,134] content[192,192] startTag[129,192]
        attributes[0]: Attribute[135,148] name="stroke" value="#0F0" name[135,141] value[143,147]
        attributes[1]: Attribute[149,165] name="stroke-width" value="5" name[149,161] value[163,164]
        attributes[2]: Attribute[166,177] name="width" value="100" name[166,171] value[173,176]
        attributes[3]: Attribute[178,190] name="height" value="300" name[178,184] value[186,189]
      childNodes[2]: Text[192,195] value="\n  "
      childNodes[3]: Element[195,253] name="rect" selfClosing name[196,200] content[253,253] startTag[195,253]
        attributes[0]: Attribute[201,212] name="fill" value="#FFF" name[201,205] value[207,211]
        attributes[1]: Attribute[213,226] name="stroke" value="#000" name[213,219] value[221,225]
        attributes[2]: Attribute[227,238] name="width" value="200" name[227,232] value[234,237]
        attributes[3]: Attribute[239,251] name="height" value="100" name[239,245] value[247,250]
      childNodes[4]: Text[253,256] value="\n  "
      childNodes[5]: Element[256,314] name="circle" selfClosing name[257,263] content[314,314] startTag[256,314]
        attributes[0]: Attribute[264,275] name="fill" value="#0F0" name[264,268] value[270,274]
        attributes[1]: Attribute[276,289] name="stroke" value="#0F0" name[276,282] value[284,288]
        attributes[2]: Attribute[290,297] name="cx" value="50" name[290,292] value[294,296]
        attributes[3]: Attribute[298,305] name="cy" value="50" name[298,300] value[302,304]
        attributes[4]: Attribute[306,312] name="r" value="20" name[306,307] value[309,311]
      childNodes[6]: Text[314,316] value="\n "
    childNodes[2]: Text[320,321] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <g fill="#0F0" stroke="#000">
  <rect stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#FFF" stroke="#000" width="200" height="100"/>
  <circle fill="#0F0" stroke="#0F0" cx="50" cy="50" r="20"/>
 </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <g fill="#0F0" stroke="#000">
  <rect stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#FFF" stroke="#000" width="200" height="100"/>
  <circle fill="#0F0" stroke="#0F0" cx="50" cy="50" r="20"/>
 </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g stroke="#000" fill="#0F0"><rect stroke="#0F0" height="300" width="100" stroke-width="5"/><rect fill="#FFF" height="100" width="200"/><circle stroke="#0F0" cx="50" cy="50" r="20"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <g fill="#0F0" stroke="#000">
  <rect stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#FFF" stroke="#000" width="200" height="100"/>
  <circle fill="#0F0" stroke="#0F0" cx="50" cy="50" r="20"/>
 </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
 <g fill="#0F0" stroke="#000">
  <rect stroke="#0F0" stroke-width="5" width="100" height="300"/>
  <rect fill="#FFF" stroke="#000" width="200" height="100"/>
  <circle fill="#0F0" stroke="#0F0" cx="50" cy="50" r="20"/>
 </g>
</svg>

```
