## tokenizes: tokens

```
attr[5,6|8,8|7,8|8,9]" attr[10,11|13,13|12,13|13,14]" attr[15,17|19,19|18,19|19,20]" attr[21,23|25,25|24,25|25,26]" attr[27,29|31,31|30,31|31,32]" attr[33,34|36,36|35,36|36,37]" attr[38,39|41,41|40,41|41,42]" attr[43,45|47,47|46,47|47,48]" attr[49,51|53,53|52,53|53,54]" attr[55,57|59,59|58,59|59,60]" attr[61,62|64,64|63,64|64,65]" open[0,66|1,4] close[66,72|68,71] text[72,73] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,72] name="svg" name[1,4] content[66,66] startTag[0,66] endTag[66,72]
    attributes[0]: Attribute[5,9] name="r" name[5,6] value[8,8]
    attributes[1]: Attribute[10,14] name="b" name[10,11] value[13,13]
    attributes[2]: Attribute[15,20] name="x2" name[15,17] value[19,19]
    attributes[3]: Attribute[21,26] name="cx" name[21,23] value[25,25]
    attributes[4]: Attribute[27,32] name="y1" name[27,29] value[31,31]
    attributes[5]: Attribute[33,37] name="a" name[33,34] value[36,36]
    attributes[6]: Attribute[38,42] name="y" name[38,39] value[41,41]
    attributes[7]: Attribute[43,48] name="y2" name[43,45] value[47,47]
    attributes[8]: Attribute[49,54] name="x1" name[49,51] value[53,53]
    attributes[9]: Attribute[55,60] name="cy" name[55,57] value[59,59]
    attributes[10]: Attribute[61,65] name="x" name[61,62] value[64,64]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg r="" b="" x2="" cx="" y1="" a="" y="" y2="" x1="" cy="" x=""/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg a="" b="" cx="" cy="" r="" x="" x1="" x2="" y="" y1="" y2=""/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
