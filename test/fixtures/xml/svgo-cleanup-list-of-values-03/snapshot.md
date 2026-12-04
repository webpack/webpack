## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,90|53,54|90,91]" attr[92,93|95,131|94,95|131,132]" attr[133,135|137,173|136,137|173,174]" attr[175,177|179,215|178,179|215,216]" open[45,217|46,50] text[217,235] close[235,242|237,241] text[242,243] close[243,249|245,248] text[249,250] end=250
```

## parses: tree

```
Document[0,250]
  childNodes: Element[0,249] name="svg" name[1,4] content[40,243] startTag[0,40] endTag[243,249]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,242] name="text" name[46,50] content[217,235] startTag[45,217] endTag[235,242]
      attributes[0]: Attribute[51,91] name="x" value="23.2350 20.2268px 0.22356em 80.0005%" name[51,52] value[54,90]
      attributes[1]: Attribute[92,132] name="y" value="23.2350 20.2268px 0.22356em 80.0005%" name[92,93] value[95,131]
      attributes[2]: Attribute[133,174] name="dx" value="23.2350 20.2268px 0.22356em 80.0005%" name[133,135] value[137,173]
      attributes[3]: Attribute[175,216] name="dy" value="23.2350 20.2268px 0.22356em 80.0005%" name[175,177] value[179,215]
      childNodes: Text[217,235] value="\n        test\n    "
    childNodes[2]: Text[242,243] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <text x="23.2350 20.2268px 0.22356em 80.0005%" y="23.2350 20.2268px 0.22356em 80.0005%" dx="23.2350 20.2268px 0.22356em 80.0005%" dy="23.2350 20.2268px 0.22356em 80.0005%">
        test
    </text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text dx="23.235 20.2268 .22356em 80.0005%" dy="23.235 20.2268 .22356em 80.0005%" x="23.235 20.2268 .22356em 80.0005%" y="23.235 20.2268 .22356em 80.0005%">
        test
    </text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
