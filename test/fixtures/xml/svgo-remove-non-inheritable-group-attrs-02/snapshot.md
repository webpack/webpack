## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,61|63,81|62,63|81,82]" attr[83,89|91,95|90,91|95,96]" open[45,97|46,47] text[97,106] attr[112,113|115,127|114,115|127,128]" open[106,130|107,111|128,129]/ text[130,135] close[135,139|137,138] text[139,140] close[140,146|142,145] text[146,147] end=147
```

## parses: tree

```
Document[0,147]
  childNodes: Element[0,146] name="svg" name[1,4] content[40,140] startTag[0,40] endTag[140,146]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,139] name="g" name[46,47] content[97,135] startTag[45,97] endTag[135,139]
      attributes[0]: Attribute[48,82] name="vector-effect" value="non-scaling-stroke" name[48,61] value[63,81]
      attributes[1]: Attribute[83,96] name="stroke" value="blue" name[83,89] value[91,95]
      childNodes[0]: Text[97,106] value="\n        "
      childNodes[1]: Element[106,130] name="path" selfClosing name[107,111] content[130,130] startTag[106,130]
        attributes: Attribute[112,128] name="d" value="M0 0 L 10 20" name[112,113] value[115,127]
      childNodes[2]: Text[130,135] value="\n    "
    childNodes[2]: Text[139,140] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g vector-effect="non-scaling-stroke" stroke="blue">
        <path d="M0 0 L 10 20"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0l10 20" stroke="blue"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
