## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,62|54,55|62,63]" open[45,65|46,47|63,64]/ text[65,70] attr[73,78|80,84|79,80|84,85]" open[70,87|71,72|85,86]/ text[87,88] close[88,94|90,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes: Element[0,94] name="svg" name[1,4] content[40,88] startTag[0,40] endTag[88,94]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,65] name="g" selfClosing name[46,47] content[65,65] startTag[45,65]
      attributes: Attribute[48,63] name="color" value="#FF0000" name[48,53] value[55,62]
    childNodes[2]: Text[65,70] value="\n    "
    childNodes[3]: Element[70,87] name="g" selfClosing name[71,72] content[87,87] startTag[70,87]
      attributes: Attribute[73,85] name="color" value="#f00" name[73,78] value[80,84]
    childNodes[4]: Text[87,88] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g color="#FF0000"/>
    <g color="#f00"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g color="red"/><g color="red"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
