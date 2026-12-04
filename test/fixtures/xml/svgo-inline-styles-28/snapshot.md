## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] open[63,70|64,69] text[70,128] close[128,136|130,135] text[136,139] attr[145,149|151,154|150,151|154,155]" attr[156,157|159,166|158,159|166,167]" open[139,169|140,144|167,168]/ text[169,170] close[170,176|172,175] text[176,177] end=177
```

## parses: tree

```
Document[0,177]
  childNodes: Element[0,176] name="svg" name[1,4] content[60,170] startTag[0,60] endTag[170,176]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 50 50" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,136] name="style" name[64,69] content[70,128] startTag[63,70] endTag[128,136]
      childNodes: Text[70,128] value="\n    path:not([fill=red]) {\n      stroke: purple;\n    }\n  "
    childNodes[2]: Text[136,139] value="\n  "
    childNodes[3]: Element[139,169] name="path" selfClosing name[140,144] content[169,169] startTag[139,169]
      attributes[0]: Attribute[145,155] name="fill" value="red" name[145,149] value[151,154]
      attributes[1]: Attribute[156,167] name="d" value="M5 5H10" name[156,157] value[159,166]
    childNodes[4]: Text[169,170] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
  <style>
    path:not([fill=red]) {
      stroke: purple;
    }
  </style>
  <path fill="red" d="M5 5H10"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg"><style>path:not([fill=red]){stroke:purple}</style><path d="M5 5h5" fill="red"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
