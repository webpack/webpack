## tokenizes: tokens

```
comment[0,65|4,62|0,4]<!-- text[65,66] attr[71,76|78,104|77,78|104,105]" open[66,106|67,70] text[106,116] close[116,122|118,121] text[122,123] end=123
```

## parses: tree

```
Document[0,123]
  childNodes[0]: Comment[0,65] value="!Icon Font v1 by @iconfont - Copyright 2023 Icon Font CIC."
  childNodes[1]: Element[66,122] name="svg" name[67,70] content[106,116] startTag[66,106] endTag[116,122]
    attributes: Attribute[71,105] name="xmlns" value="http://www.w3.org/2000/svg" name[71,76] value[78,104]
    childNodes: Text[106,116] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!--!Icon Font v1 by @iconfont - Copyright 2023 Icon Font CIC.--><svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<!--!Icon Font v1 by @iconfont - Copyright 2023 Icon Font CIC.--><svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
