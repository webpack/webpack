## tokenizes: tokens

```
attr[5,6|8,8|7,8|8,9]" attr[10,22|24,24|23,24|24,25]" attr[26,32|34,34|33,34|34,35]" attr[36,40|42,42|41,42|42,43]" attr[44,58|60,60|59,60|60,61]" open[0,62|1,4] close[62,68|64,67] text[68,69] end=69
```

## parses: tree

```
Document[0,69]
  childNodes: Element[0,68] name="svg" name[1,4] content[62,62] startTag[0,62] endTag[62,68]
    attributes[0]: Attribute[5,9] name="a" name[5,6] value[8,8]
    attributes[1]: Attribute[10,25] name="fill-opacity" name[10,22] value[24,24]
    attributes[2]: Attribute[26,35] name="stroke" name[26,32] value[34,34]
    attributes[3]: Attribute[36,43] name="fill" name[36,40] value[42,42]
    attributes[4]: Attribute[44,61] name="stroke-opacity" name[44,58] value[60,60]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg a="" fill-opacity="" stroke="" fill="" stroke-opacity=""/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg a="" fill="" fill-opacity="" stroke="" stroke-opacity=""/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
