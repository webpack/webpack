## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[76,78|80,81|79,80|81,82]" open[60,83|61,75] text[83,92] close[92,109|94,108] text[109,114] close[114,121|116,120] text[121,122] close[122,128|124,127] text[128,129] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,128] name="svg" name[1,4] content[40,122] startTag[0,40] endTag[122,128]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,121] name="defs" name[46,50] content[51,114] startTag[45,51] endTag[114,121]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,109] name="linearGradient" name[61,75] content[83,92] startTag[60,83] endTag[92,109]
        attributes: Attribute[76,82] name="id" value="a" name[76,78] value[80,81]
        childNodes: Text[83,92] value="\n        "
      childNodes[2]: Text[109,114] value="\n    "
    childNodes[2]: Text[121,122] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="a">
        </linearGradient>
    </defs>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="a"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
