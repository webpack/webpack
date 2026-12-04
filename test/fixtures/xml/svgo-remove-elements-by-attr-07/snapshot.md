## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,81|71,72|81,82]" open[0,83|1,4] text[83,88] attr[94,99|101,111|100,101|111,112]" attr[113,118|120,122|119,120|122,123]" attr[124,130|132,134|131,132|134,135]" open[88,137|89,93|135,136]/ text[137,138] close[138,144|140,143] text[144,145] end=145
```

## parses: tree

```
Document[0,145]
  childNodes: Element[0,144] name="svg" name[1,4] content[83,138] startTag[0,83] endTag[138,144]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="19" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="19" name[51,57] value[59,61]
    attributes[3]: Attribute[63,82] name="viewBox" value="0 0 19 19" name[63,70] value[72,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,137] name="rect" selfClosing name[89,93] content[137,137] startTag[88,137]
      attributes[0]: Attribute[94,112] name="class" value="some-class" name[94,99] value[101,111]
      attributes[1]: Attribute[113,123] name="width" value="19" name[113,118] value[120,122]
      attributes[2]: Attribute[124,135] name="height" value="19" name[124,130] value[132,134]
    childNodes[2]: Text[137,138] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect class="some-class" width="19" height="19"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="19" viewBox="0 0 19 19" width="19" xmlns="http://www.w3.org/2000/svg"><path class="some-class" d="M0 0H19V19H0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
