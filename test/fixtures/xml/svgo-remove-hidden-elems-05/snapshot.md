## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[63,68|70,71|69,70|71,72]" open[57,74|58,62|72,73]/ text[74,83] attr[89,95|97,98|96,97|98,99]" open[83,101|84,88|99,100]/ text[101,106] close[106,110|108,109] text[110,111] close[111,117|113,116] text[117,118] end=118
```

## parses: tree

```
Document[0,118]
  childNodes: Element[0,117] name="svg" name[1,4] content[40,111] startTag[0,40] endTag[111,117]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,110] name="g" name[46,47] content[48,106] startTag[45,48] endTag[106,110]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,74] name="rect" selfClosing name[58,62] content[74,74] startTag[57,74]
        attributes: Attribute[63,72] name="width" value="0" name[63,68] value[70,71]
      childNodes[2]: Text[74,83] value="\n        "
      childNodes[3]: Element[83,101] name="rect" selfClosing name[84,88] content[101,101] startTag[83,101]
        attributes: Attribute[89,99] name="height" value="0" name[89,95] value[97,98]
      childNodes[4]: Text[101,106] value="\n    "
    childNodes[2]: Text[110,111] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <rect width="0"/>
        <rect height="0"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="0"/><rect height="0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
