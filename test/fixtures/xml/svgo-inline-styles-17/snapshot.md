## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,63|59,60|63,64]" open[0,65|1,4] text[65,68] attr[83,88|90,94|89,90|94,95]" attr[96,102|104,108|103,104|108,109]" open[68,110|69,82] text[110,115] open[115,122|116,121] text[122,141] close[141,149|143,148] text[149,154] attr[160,165|167,195|166,167|195,196]" open[154,197|155,159] open[197,202|198,201] text[202,214] close[214,220|216,219] close[220,227|222,226] text[227,230] close[230,246|232,245] text[246,247] close[247,253|249,252] text[253,254] end=254
```

## parses: tree

```
Document[0,254]
  childNodes: Element[0,253] name="svg" name[1,4] content[65,247] startTag[0,65] endTag[247,253]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,64] name="height" value="100" name[52,58] value[60,63]
    childNodes[0]: Text[65,68] value="\n  "
    childNodes[1]: Element[68,246] name="foreignObject" name[69,82] content[110,230] startTag[68,110] endTag[230,246]
      attributes[0]: Attribute[83,95] name="width" value="100%" name[83,88] value[90,94]
      attributes[1]: Attribute[96,109] name="height" value="100%" name[96,102] value[104,108]
      childNodes[0]: Text[110,115] value="\n    "
      childNodes[1]: Element[115,149] name="style" name[116,121] content[122,141] startTag[115,122] endTag[141,149]
        childNodes: Text[122,141] value="div { color: red; }"
      childNodes[2]: Text[149,154] value="\n    "
      childNodes[3]: Element[154,227] name="body" name[155,159] content[197,220] startTag[154,197] endTag[220,227]
        attributes: Attribute[160,196] name="xmlns" value="http://www.w3.org/1999/xhtml" name[160,165] value[167,195]
        childNodes: Element[197,220] name="div" name[198,201] content[202,214] startTag[197,202] endTag[214,220]
          childNodes: Text[202,214] value="hello, world"
      childNodes[4]: Text[227,230] value="\n  "
    childNodes[2]: Text[246,247] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">
  <foreignObject width="100%" height="100%">
    <style>div { color: red; }</style>
    <body xmlns="http://www.w3.org/1999/xhtml"><div>hello, world</div></body>
  </foreignObject>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="100" width="100" xmlns="http://www.w3.org/2000/svg"><foreignObject height="100%" width="100%">
    <style>div{color:red}</style>
    <body xmlns="http://www.w3.org/1999/xhtml"><div>hello, world</div></body>
  </foreignObject></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
