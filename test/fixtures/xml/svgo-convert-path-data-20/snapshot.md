## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] attr[71,72|74,140|73,74|140,141]" open[65,143|66,70|141,142]/ text[143,144] close[144,150|146,149] text[150,151] end=151
```

## parses: tree

```
Document[0,151]
  childNodes: Element[0,150] name="svg" name[1,4] content[60,144] startTag[0,60] endTag[144,150]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 36 36" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,143] name="path" selfClosing name[66,70] content[143,143] startTag[65,143]
      attributes: Attribute[71,141] name="d" value="M32 4a4 4 0 00-4-4H8a4 4 0 01-4 4v28a4 4 0 014 4h20a4 4 0 004-4V4z" name[71,72] value[74,140]
    childNodes[2]: Text[143,144] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
    <path d="M32 4a4 4 0 00-4-4H8a4 4 0 01-4 4v28a4 4 0 014 4h20a4 4 0 004-4V4z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg"><path d="M32 4a4 4 0 00-4-4H8A4 4 0 014 4v28a4 4 0 014 4h20a4 4 0 004-4V4z"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
