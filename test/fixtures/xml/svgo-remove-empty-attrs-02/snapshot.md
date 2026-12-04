## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,64|66,66|65,66|66,67]" open[45,69|46,47|67,68]/ text[69,74] attr[77,95|97,97|96,97|97,98]" open[74,100|75,76|98,99]/ text[100,105] attr[108,122|124,124|123,124|124,125]" open[105,127|106,107|125,126]/ text[127,128] close[128,134|130,133] text[134,135] end=135
```

## parses: tree

```
Document[0,135]
  childNodes: Element[0,134] name="svg" name[1,4] content[40,128] startTag[0,40] endTag[128,134]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,69] name="g" selfClosing name[46,47] content[69,69] startTag[45,69]
      attributes: Attribute[48,67] name="requiredFeatures" name[48,64] value[66,66]
    childNodes[2]: Text[69,74] value="\n    "
    childNodes[3]: Element[74,100] name="g" selfClosing name[75,76] content[100,100] startTag[74,100]
      attributes: Attribute[77,98] name="requiredExtensions" name[77,95] value[97,97]
    childNodes[4]: Text[100,105] value="\n    "
    childNodes[5]: Element[105,127] name="g" selfClosing name[106,107] content[127,127] startTag[105,127]
      attributes: Attribute[108,125] name="systemLanguage" name[108,122] value[124,124]
    childNodes[6]: Text[127,128] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g requiredFeatures=""/>
    <g requiredExtensions=""/>
    <g systemLanguage=""/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g requiredFeatures=""/><g requiredExtensions=""/><g systemLanguage=""/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
