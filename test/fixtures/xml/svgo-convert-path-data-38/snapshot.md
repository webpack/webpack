## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] attr[71,72|74,81|73,74|81,82]" attr[83,89|91,95|90,91|95,96]" attr[97,111|113,118|112,113|118,119]" attr[120,135|137,142|136,137|142,143]" open[65,146|66,70|144,145]/ text[146,147] close[147,153|149,152] text[153,154] end=154
```

## parses: tree

```
Document[0,154]
  childNodes: Element[0,153] name="svg" name[1,4] content[60,147] startTag[0,60] endTag[147,153]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 20 20" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,146] name="path" selfClosing name[66,70] content[146,146] startTag[65,146]
      attributes[0]: Attribute[71,82] name="d" value="M10 10z" name[71,72] value[74,81]
      attributes[1]: Attribute[83,96] name="stroke" value="#00f" name[83,89] value[91,95]
      attributes[2]: Attribute[97,119] name="stroke-linecap" value="round" name[97,111] value[113,118]
      attributes[3]: Attribute[120,143] name="stroke-linejoin" value="round" name[120,135] value[137,142]
    childNodes[2]: Text[146,147] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
    <path d="M10 10z" stroke="#00f" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 10z" stroke="#00f" stroke-linecap="round" stroke-linejoin="round"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
