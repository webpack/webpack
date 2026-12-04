## tokenizes: tokens

```
comment[0,37|2,35|0,2]<? text[37,38] attr[43,48|50,76|49,50|76,77]" open[38,78|39,42] text[78,88] close[88,94|90,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes[0]: ProcessingInstruction[0,37] name="xml" value="version=\"1.0\" standalone=\"no\""
  childNodes[1]: Element[38,94] name="svg" name[39,42] content[78,88] startTag[38,78] endTag[88,94]
    attributes: Attribute[43,77] name="xmlns" value="http://www.w3.org/2000/svg" name[43,48] value[50,76]
    childNodes: Text[78,88] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
