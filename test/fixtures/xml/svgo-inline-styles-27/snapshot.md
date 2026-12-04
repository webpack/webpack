## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] open[63,70|64,69] text[70,129] close[129,137|131,136] text[137,140] attr[146,150|152,155|151,152|155,156]" attr[157,158|160,167|159,160|167,168]" open[140,170|141,145|168,169]/ text[170,171] close[171,177|173,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes: Element[0,177] name="svg" name[1,4] content[60,171] startTag[0,60] endTag[171,177]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 50 50" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,137] name="style" name[64,69] content[70,129] startTag[63,70] endTag[129,137]
      childNodes: Text[70,129] value="\n    path:not([fill=blue]) {\n      stroke: purple;\n    }\n  "
    childNodes[2]: Text[137,140] value="\n  "
    childNodes[3]: Element[140,170] name="path" selfClosing name[141,145] content[170,170] startTag[140,170]
      attributes[0]: Attribute[146,156] name="fill" value="red" name[146,150] value[152,155]
      attributes[1]: Attribute[157,168] name="d" value="M5 5H10" name[157,158] value[160,167]
    childNodes[4]: Text[170,171] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
  <style>
    path:not([fill=blue]) {
      stroke: purple;
    }
  </style>
  <path fill="red" d="M5 5H10"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg"><style>path:not([fill=blue]){stroke:purple}</style><path d="M5 5h5" fill="red"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
