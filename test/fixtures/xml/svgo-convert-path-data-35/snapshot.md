## tokenizes: tokens

```
open[0,5|1,4] text[5,10] attr[16,17|19,41|18,19|41,42]" open[10,44|11,15|42,43]/ text[44,45] close[45,51|47,50] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,51] name="svg" name[1,4] content[5,45] startTag[0,5] endTag[45,51]
    childNodes[0]: Text[5,10] value="\n    "
    childNodes[1]: Element[10,44] name="path" selfClosing name[11,15] content[44,44] startTag[10,44]
      attributes: Attribute[16,42] name="d" value="m 0 12 C 4 4 8 4 12 12" name[16,17] value[19,41]
    childNodes[2]: Text[44,45] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg>
    <path d="m 0 12 C 4 4 8 4 12 12"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg>
    <path d="m 0 12 C 4 4 8 4 12 12"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
