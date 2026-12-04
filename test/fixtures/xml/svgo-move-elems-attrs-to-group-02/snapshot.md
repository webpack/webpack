## tokenizes: tokens

```
open[0,5|1,4] text[5,8] attr[11,15|17,20|16,17|20,21]" open[8,22|9,10] text[22,27] attr[33,37|39,43|38,39|43,44]" open[27,47|28,32|45,46]/ text[47,52] attr[60,64|66,70|65,66|70,71]" open[52,74|53,59|72,73]/ text[74,77] close[77,81|79,80] text[81,82] close[82,88|84,87] text[88,89] end=89
```

## parses: tree

```
Document[0,89]
  childNodes: Element[0,88] name="svg" name[1,4] content[5,82] startTag[0,5] endTag[82,88]
    childNodes[0]: Text[5,8] value="\n  "
    childNodes[1]: Element[8,81] name="g" name[9,10] content[22,77] startTag[8,22] endTag[77,81]
      attributes: Attribute[11,21] name="fill" value="red" name[11,15] value[17,20]
      childNodes[0]: Text[22,27] value="\n    "
      childNodes[1]: Element[27,47] name="rect" selfClosing name[28,32] content[47,47] startTag[27,47]
        attributes: Attribute[33,44] name="fill" value="blue" name[33,37] value[39,43]
      childNodes[2]: Text[47,52] value="\n    "
      childNodes[3]: Element[52,74] name="circle" selfClosing name[53,59] content[74,74] startTag[52,74]
        attributes: Attribute[60,71] name="fill" value="blue" name[60,64] value[66,70]
      childNodes[4]: Text[74,77] value="\n  "
    childNodes[2]: Text[81,82] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg>
  <g fill="red">
    <rect fill="blue"/>
    <circle fill="blue"/>
  </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg>
  <g fill="red">
    <rect fill="blue"/>
    <circle fill="blue"/>
  </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
