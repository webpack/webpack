## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] attr[69,70|72,75|71,72|75,76]" attr[77,78|80,82|79,80|82,83]" attr[84,93|95,120|94,95|120,121]" open[63,122|64,68] text[122,125] close[125,132|127,131] text[132,133] close[133,139|135,138] text[139,140] end=140
```

## parses: tree

```
Document[0,140]
  childNodes: Element[0,139] name="svg" name[1,4] content[60,133] startTag[0,60] endTag[133,139]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 64 64" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,132] name="text" name[64,68] content[122,125] startTag[63,122] endTag[125,132]
      attributes[0]: Attribute[69,76] name="x" value="-32" name[69,70] value[72,75]
      attributes[1]: Attribute[77,83] name="y" value="32" name[77,78] value[80,82]
      attributes[2]: Attribute[84,121] name="transform" value="matrix(-1,0,-0.3,0.9,0,0)" name[84,93] value[95,120]
      childNodes: Text[122,125] value="uwu"
    childNodes[2]: Text[132,133] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <text x="-32" y="32" transform="matrix(-1,0,-0.3,0.9,0,0)">uwu</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><text transform="matrix(-1 0 -.3 .9 0 0)" x="-32" y="32">uwu</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
