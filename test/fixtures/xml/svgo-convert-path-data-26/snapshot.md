## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,62|48,49|62,63]" open[0,64|1,4] text[64,67] attr[73,74|76,116|75,76|116,117]" attr[118,127|129,143|128,129|143,144]" open[67,146|68,72|144,145]/ text[146,147] close[147,153|149,152] text[153,154] end=154
```

## parses: tree

```
Document[0,154]
  childNodes: Element[0,153] name="svg" name[1,4] content[64,147] startTag[0,64] endTag[147,153]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="viewBox" value="0 0 31.6 31.6" name[40,47] value[49,62]
    childNodes[0]: Text[64,67] value="\n  "
    childNodes[1]: Element[67,146] name="path" selfClosing name[68,72] content[146,146] startTag[67,146]
      attributes[0]: Attribute[73,117] name="d" value="m5.25,2.2H25.13a0,0,0,0,1-.05-.05V14.18Z" name[73,74] value[76,116]
      attributes[1]: Attribute[118,144] name="transform" value="translate(0 0)" name[118,127] value[129,143]
    childNodes[2]: Text[146,147] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 31.6 31.6">
  <path d="m5.25,2.2H25.13a0,0,0,0,1-.05-.05V14.18Z" transform="translate(0 0)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 31.6 31.6" xmlns="http://www.w3.org/2000/svg"><path d="m5.25 2.2h19.88a0 0 0 01-.05-.05v12.03z"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
