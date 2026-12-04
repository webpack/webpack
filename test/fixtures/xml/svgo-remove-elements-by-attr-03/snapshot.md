## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,81|71,72|81,82]" open[0,83|1,4] text[83,88] attr[94,96|98,104|97,98|104,105]" attr[106,111|113,115|112,113|115,116]" attr[117,123|125,127|124,125|127,128]" open[88,130|89,93|128,129]/ text[130,135] attr[141,143|145,154|144,145|154,155]" attr[156,157|159,292|158,159|292,293]" attr[294,303|305,325|304,305|325,326]" open[135,328|136,140|326,327]/ text[328,329] close[329,335|331,334] text[335,336] end=336
```

## parses: tree

```
Document[0,336]
  childNodes: Element[0,335] name="svg" name[1,4] content[83,329] startTag[0,83] endTag[329,335]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="19" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="19" name[51,57] value[59,61]
    attributes[3]: Attribute[63,82] name="viewBox" value="0 0 19 19" name[63,70] value[72,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,130] name="rect" selfClosing name[89,93] content[130,130] startTag[88,130]
      attributes[0]: Attribute[94,105] name="id" value="someID" name[94,96] value[98,104]
      attributes[1]: Attribute[106,116] name="width" value="19" name[106,111] value[113,115]
      attributes[2]: Attribute[117,128] name="height" value="19" name[117,123] value[125,127]
    childNodes[2]: Text[130,135] value="\n    "
    childNodes[3]: Element[135,328] name="path" selfClosing name[136,140] content[328,328] startTag[135,328]
      attributes[0]: Attribute[141,155] name="id" value="anotherID" name[141,143] value[145,154]
      attributes[1]: Attribute[156,293] name="d" value="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" name[156,157] value[159,292]
      attributes[2]: Attribute[294,326] name="transform" value="translate(-1075 -14)" name[294,303] value[305,325]
    childNodes[4]: Text[328,329] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19">
    <rect id="someID" width="19" height="19"/>
    <path id="anotherID" d="M1093.5,31.792l-0.72.721-8.27-8.286-8.28,8.286-0.72-.721,8.28-8.286-8.28-8.286,0.72-.721,8.28,8.286,8.27-8.286,0.72,0.721-8.27,8.286Z" transform="translate(-1075 -14)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="19" viewBox="0 0 19 19" width="19" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H19V19H0z" id="someID"/><path d="m1093.5 31.792-.72.721-8.27-8.286-8.28 8.286-.72-.721 8.28-8.286-8.28-8.286.72-.721 8.28 8.286 8.27-8.286.72.721-8.27 8.286z" id="anotherID" transform="translate(-1075 -14)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
