## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] attr[71,72|74,103|73,74|103,104]" attr[105,111|113,118|112,113|118,119]" open[65,121|66,70|119,120]/ text[121,122] close[122,128|124,127] text[128,129] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,128] name="svg" name[1,4] content[60,122] startTag[0,60] endTag[122,128]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 10 10" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,121] name="path" selfClosing name[66,70] content[121,121] startTag[65,121]
      attributes[0]: Attribute[71,104] name="d" value="m 1 1 a 10000 10000 0 0 0 8 0" name[71,72] value[74,103]
      attributes[1]: Attribute[105,119] name="stroke" value="black" name[105,111] value[113,118]
    childNodes[2]: Text[121,122] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
    <path d="m 1 1 a 10000 10000 0 0 0 8 0" stroke="black"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><path d="m1 1a10000 10000 0 008 0" stroke="#000"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
