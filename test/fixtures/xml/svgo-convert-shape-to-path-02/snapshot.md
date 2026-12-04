## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,53|55,59|54,55|59,60]" attr[61,63|65,69|64,65|69,70]" open[45,72|46,50|70,71]/ text[72,77] attr[83,85|87,89|86,87|89,90]" attr[91,93|95,97|94,95|97,98]" open[77,100|78,82|98,99]/ text[100,105] attr[111,113|115,117|114,115|117,118]" attr[119,121|123,125|122,123|125,126]" attr[127,129|131,133|130,131|133,134]" attr[135,137|139,141|138,139|141,142]" open[105,144|106,110|142,143]/ text[144,149] attr[155,161|163,167|162,163|167,168]" attr[169,171|173,175|172,173|175,176]" attr[177,179|181,183|180,181|183,184]" attr[185,187|189,191|188,189|191,192]" attr[193,195|197,199|196,197|199,200]" open[149,202|150,154|200,201]/ text[202,203] close[203,209|205,208] text[209,210] end=210
```

## parses: tree

```
Document[0,210]
  childNodes: Element[0,209] name="svg" name[1,4] content[40,203] startTag[0,40] endTag[203,209]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,72] name="line" selfClosing name[46,50] content[72,72] startTag[45,72]
      attributes[0]: Attribute[51,60] name="x2" value="100%" name[51,53] value[55,59]
      attributes[1]: Attribute[61,70] name="y2" value="100%" name[61,63] value[65,69]
    childNodes[2]: Text[72,77] value="\n    "
    childNodes[3]: Element[77,100] name="line" selfClosing name[78,82] content[100,100] startTag[77,100]
      attributes[0]: Attribute[83,90] name="x1" value="24" name[83,85] value[87,89]
      attributes[1]: Attribute[91,98] name="y2" value="24" name[91,93] value[95,97]
    childNodes[4]: Text[100,105] value="\n    "
    childNodes[5]: Element[105,144] name="line" selfClosing name[106,110] content[144,144] startTag[105,144]
      attributes[0]: Attribute[111,118] name="x1" value="10" name[111,113] value[115,117]
      attributes[1]: Attribute[119,126] name="y1" value="10" name[119,121] value[123,125]
      attributes[2]: Attribute[127,134] name="x2" value="50" name[127,129] value[131,133]
      attributes[3]: Attribute[135,142] name="y2" value="20" name[135,137] value[139,141]
    childNodes[6]: Text[144,149] value="\n    "
    childNodes[7]: Element[149,202] name="line" selfClosing name[150,154] content[202,202] startTag[149,202]
      attributes[0]: Attribute[155,168] name="stroke" value="#000" name[155,161] value[163,167]
      attributes[1]: Attribute[169,176] name="x1" value="10" name[169,171] value[173,175]
      attributes[2]: Attribute[177,184] name="y1" value="10" name[177,179] value[181,183]
      attributes[3]: Attribute[185,192] name="x2" value="50" name[185,187] value[189,191]
      attributes[4]: Attribute[193,200] name="y2" value="20" name[193,195] value[197,199]
    childNodes[8]: Text[202,203] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <line x2="100%" y2="100%"/>
    <line x1="24" y2="24"/>
    <line x1="10" y1="10" x2="50" y2="20"/>
    <line stroke="#000" x1="10" y1="10" x2="50" y2="20"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><line x2="100%" y2="100%"/><path d="M24 0"/><path d="M10 10"/><path d="M10 10l40 10" stroke="#000"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
