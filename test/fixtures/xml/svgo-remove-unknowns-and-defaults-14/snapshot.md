## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,44|46,49|45,46|49,50]" open[0,51|1,4] text[51,56] open[56,60|57,58|58,59]/ text[60,61] close[61,67|63,66] text[67,68] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,67] name="svg" name[1,4] content[51,61] startTag[0,51] endTag[61,67]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="role" value="img" name[40,44] value[46,49]
    childNodes[0]: Text[51,56] value="\n    "
    childNodes[1]: Element[56,60] name="g" selfClosing name[57,58] content[60,60] startTag[56,60]
    childNodes[2]: Text[60,61] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" role="img">
    <g/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg role="img" xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
