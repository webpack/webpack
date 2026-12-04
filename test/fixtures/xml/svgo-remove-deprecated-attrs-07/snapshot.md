## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,67] attr[73,81|83,88|82,83|88,89]" open[67,90|68,72] text[90,102] close[102,109|104,108] text[109,110] close[110,116|112,115] text[116,117] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,116] name="svg" name[1,4] content[62,110] startTag[0,62] endTag[110,116]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,109] name="text" name[68,72] content[90,102] startTag[67,90] endTag[102,109]
      attributes: Attribute[73,89] name="xml:lang" value="en-US" name[73,81] value[83,88]
      childNodes: Text[90,102] value="English text"
    childNodes[2]: Text[109,110] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <text xml:lang="en-US">English text</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><text xml:lang="en-US">English text</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
