## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,67] attr[73,81|83,88|82,83|88,89]" attr[90,94|96,101|95,96|101,102]" open[67,103|68,72] text[103,115] close[115,122|117,121] text[122,123] close[123,129|125,128] text[129,130] end=130
```

## parses: tree

```
Document[0,130]
  childNodes: Element[0,129] name="svg" name[1,4] content[62,123] startTag[0,62] endTag[123,129]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,122] name="text" name[68,72] content[103,115] startTag[67,103] endTag[115,122]
      attributes[0]: Attribute[73,89] name="xml:lang" value="en-CA" name[73,81] value[83,88]
      attributes[1]: Attribute[90,102] name="lang" value="en-US" name[90,94] value[96,101]
      childNodes: Text[103,115] value="English text"
    childNodes[2]: Text[122,123] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <text xml:lang="en-CA" lang="en-US">English text</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><text lang="en-US" xml:lang="en-CA">English text</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
