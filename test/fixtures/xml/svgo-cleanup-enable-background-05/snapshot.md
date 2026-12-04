## tokenizes: tokens

```
attr[5,11|13,16|12,13|16,17]" attr[18,23|25,28|24,25|28,29]" attr[30,35|37,70|36,37|70,71]" open[0,72|1,4] text[72,75] attr[83,85|87,89|86,87|89,90]" attr[91,93|95,97|94,95|97,98]" attr[99,100|102,104|101,102|104,105]" attr[106,112|114,118|113,114|118,119]" attr[120,132|134,135|133,134|135,136]" attr[137,141|143,146|142,143|146,147]" open[75,149|76,82|147,148]/ text[149,150] close[150,156|152,155] text[156,157] end=157
```

## parses: tree

```
Document[0,157]
  childNodes: Element[0,156] name="svg" name[1,4] content[72,150] startTag[0,72] endTag[150,156]
    attributes[0]: Attribute[5,17] name="height" value="100" name[5,11] value[13,16]
    attributes[1]: Attribute[18,29] name="width" value="100" name[18,23] value[25,28]
    attributes[2]: Attribute[30,71] name="style" value="enable-background:new 0 0 100 100" name[30,35] value[37,70]
    childNodes[0]: Text[72,75] value="\n  "
    childNodes[1]: Element[75,149] name="circle" selfClosing name[76,82] content[149,149] startTag[75,149]
      attributes[0]: Attribute[83,90] name="cx" value="50" name[83,85] value[87,89]
      attributes[1]: Attribute[91,98] name="cy" value="50" name[91,93] value[95,97]
      attributes[2]: Attribute[99,105] name="r" value="40" name[99,100] value[102,104]
      attributes[3]: Attribute[106,119] name="stroke" value="#000" name[106,112] value[114,118]
      attributes[4]: Attribute[120,136] name="stroke-width" value="3" name[120,132] value[134,135]
      attributes[5]: Attribute[137,147] name="fill" value="red" name[137,141] value[143,146]
    childNodes[2]: Text[149,150] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg height="100" width="100" style="enable-background:new 0 0 100 100">
  <circle cx="50" cy="50" r="40" stroke="#000" stroke-width="3" fill="red"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="100" style="enable-background:new 0 0 100 100" width="100">
  <circle cx="50" cy="50" fill="red" r="40" stroke="#000" stroke-width="3"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
