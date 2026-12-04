## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,56|48,49|56,57]" open[0,58|1,4] text[58,61] open[61,68|62,67] text[68,73] comment[73,85|77,82|73,77]<!-- text[85,98] comment[98,110|102,107|98,102]<!-- text[110,125] close[125,133|127,132] text[133,134] close[134,140|136,139] text[140,141] end=141
```

## parses: tree

```
Document[0,141]
  childNodes: Element[0,140] name="svg" name[1,4] content[58,134] startTag[0,58] endTag[134,140]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,57] name="viewBox" value="0 0 1 1" name[40,47] value[49,56]
    childNodes[0]: Text[58,61] value="\n  "
    childNodes[1]: Element[61,133] name="style" name[62,67] content[68,125] startTag[61,68] endTag[125,133]
      childNodes[0]: Text[68,73] value="\n    "
      childNodes[1]: Comment[73,85] value=" uwu "
      childNodes[2]: Text[85,98] value="\n    #a13 {} "
      childNodes[3]: Comment[98,110] value=" xyz "
      childNodes[4]: Text[110,125] value="\n    #b13 {}\n  "
    childNodes[2]: Text[133,134] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1">
  <style>
    
    #a13 {} 
    #b13 {}
  </style>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 1 1" xmlns="http://www.w3.org/2000/svg"><style/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
