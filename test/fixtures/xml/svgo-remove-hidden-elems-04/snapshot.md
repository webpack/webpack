## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[66,68|70,71|69,70|71,72]" open[57,74|58,65|72,73]/ text[74,83] attr[92,94|96,97|95,96|97,98]" open[83,100|84,91|98,99]/ text[100,105] close[105,109|107,108] text[109,110] close[110,116|112,115] text[116,117] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,116] name="svg" name[1,4] content[40,110] startTag[0,40] endTag[110,116]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,109] name="g" name[46,47] content[48,105] startTag[45,48] endTag[105,109]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,74] name="ellipse" selfClosing name[58,65] content[74,74] startTag[57,74]
        attributes: Attribute[66,72] name="rx" value="0" name[66,68] value[70,71]
      childNodes[2]: Text[74,83] value="\n        "
      childNodes[3]: Element[83,100] name="ellipse" selfClosing name[84,91] content[100,100] startTag[83,100]
        attributes: Attribute[92,98] name="ry" value="0" name[92,94] value[96,97]
      childNodes[4]: Text[100,105] value="\n    "
    childNodes[2]: Text[109,110] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <ellipse rx="0"/>
        <ellipse ry="0"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><ellipse rx="0"/><ellipse ry="0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
