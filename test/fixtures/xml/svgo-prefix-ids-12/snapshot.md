## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,56|48,49|56,57]" open[0,58|1,4] text[58,61] open[61,68|62,67] text[68,73] comment[73,85|77,82|73,77]<!-- text[85,98] close[98,106|100,105] text[106,107] close[107,113|109,112] text[113,114] end=114
```

## parses: tree

```
Document[0,114]
  childNodes: Element[0,113] name="svg" name[1,4] content[58,107] startTag[0,58] endTag[107,113]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,57] name="viewBox" value="0 0 1 1" name[40,47] value[49,56]
    childNodes[0]: Text[58,61] value="\n  "
    childNodes[1]: Element[61,106] name="style" name[62,67] content[68,98] startTag[61,68] endTag[98,106]
      childNodes[0]: Text[68,73] value="\n    "
      childNodes[1]: Comment[73,85] value=" uwu "
      childNodes[2]: Text[85,98] value="\n    #a {}\n  "
    childNodes[2]: Text[106,107] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1">
  <style>
    
    #a {}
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
