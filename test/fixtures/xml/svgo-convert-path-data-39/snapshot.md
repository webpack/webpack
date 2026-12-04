## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] attr[71,72|74,90|73,74|90,91]" attr[92,98|100,104|99,100|104,105]" attr[106,120|122,127|121,122|127,128]" attr[129,144|146,151|145,146|151,152]" open[65,155|66,70|153,154]/ text[155,156] close[156,162|158,161] text[162,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes: Element[0,162] name="svg" name[1,4] content[60,156] startTag[0,60] endTag[156,162]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 20 20" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,155] name="path" selfClosing name[66,70] content[155,155] startTag[65,155]
      attributes[0]: Attribute[71,91] name="d" value="M 10 50 h 10 v 0" name[71,72] value[74,90]
      attributes[1]: Attribute[92,105] name="stroke" value="#00f" name[92,98] value[100,104]
      attributes[2]: Attribute[106,128] name="stroke-linecap" value="round" name[106,120] value[122,127]
      attributes[3]: Attribute[129,152] name="stroke-linejoin" value="round" name[129,144] value[146,151]
    childNodes[2]: Text[155,156] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
    <path d="M 10 50 h 10 v 0" stroke="#00f" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 50h10v0" stroke="#00f" stroke-linecap="round" stroke-linejoin="round"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
