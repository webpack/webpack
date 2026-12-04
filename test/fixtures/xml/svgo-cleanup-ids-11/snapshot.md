## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[68,70|72,75|71,72|75,76]" attr[77,79|81,84|80,81|84,85]" attr[86,87|89,91|88,89|91,92]" attr[93,95|97,103|96,97|103,104]" open[60,106|61,67|104,105]/ text[106,115] attr[124,126|128,130|127,128|130,131]" attr[132,134|136,138|135,136|138,139]" attr[140,142|144,146|143,144|146,147]" attr[148,150|152,154|151,152|154,155]" attr[156,158|160,167|159,160|167,168]" open[115,170|116,123|168,169]/ text[170,179] attr[185,186|188,191|187,188|191,192]" attr[193,194|196,198|195,196|198,199]" attr[200,205|207,209|206,207|209,210]" attr[211,217|219,221|218,219|221,222]" attr[223,225|227,231|226,227|231,232]" open[179,234|180,184|232,233]/ text[234,239] close[239,246|241,245] text[246,247] close[247,253|249,252] text[253,254] end=254
```

## parses: tree

```
Document[0,254]
  childNodes: Element[0,253] name="svg" name[1,4] content[40,247] startTag[0,40] endTag[247,253]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,246] name="defs" name[46,50] content[51,239] startTag[45,51] endTag[239,246]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,106] name="circle" selfClosing name[61,67] content[106,106] startTag[60,106]
        attributes[0]: Attribute[68,76] name="cx" value="100" name[68,70] value[72,75]
        attributes[1]: Attribute[77,85] name="cy" value="100" name[77,79] value[81,84]
        attributes[2]: Attribute[86,92] name="r" value="50" name[86,87] value[89,91]
        attributes[3]: Attribute[93,104] name="id" value="circle" name[93,95] value[97,103]
      childNodes[2]: Text[106,115] value="\n        "
      childNodes[3]: Element[115,170] name="ellipse" selfClosing name[116,123] content[170,170] startTag[115,170]
        attributes[0]: Attribute[124,131] name="cx" value="50" name[124,126] value[128,130]
        attributes[1]: Attribute[132,139] name="cy" value="50" name[132,134] value[136,138]
        attributes[2]: Attribute[140,147] name="rx" value="50" name[140,142] value[144,146]
        attributes[3]: Attribute[148,155] name="ry" value="10" name[148,150] value[152,154]
        attributes[4]: Attribute[156,168] name="id" value="ellipse" name[156,158] value[160,167]
      childNodes[4]: Text[170,179] value="\n        "
      childNodes[5]: Element[179,234] name="rect" selfClosing name[180,184] content[234,234] startTag[179,234]
        attributes[0]: Attribute[185,192] name="x" value="100" name[185,186] value[188,191]
        attributes[1]: Attribute[193,199] name="y" value="50" name[193,194] value[196,198]
        attributes[2]: Attribute[200,210] name="width" value="50" name[200,205] value[207,209]
        attributes[3]: Attribute[211,222] name="height" value="10" name[211,217] value[219,221]
        attributes[4]: Attribute[223,232] name="id" value="rect" name[223,225] value[227,231]
      childNodes[6]: Text[234,239] value="\n    "
    childNodes[2]: Text[246,247] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <circle cx="100" cy="100" r="50" id="circle"/>
        <ellipse cx="50" cy="50" rx="50" ry="10" id="ellipse"/>
        <rect x="100" y="50" width="50" height="10" id="rect"/>
    </defs>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><circle id="circle" cx="100" cy="100" r="50"/><ellipse id="ellipse" cx="50" cy="50" rx="50" ry="10"/><path id="rect" d="M100 50h50v10h-50z"/></defs></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
