## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,52|54,59|53,54|59,60]" open[45,61|46,47] text[61,70] attr[73,77|79,82|78,79|82,83]" open[70,84|71,72] text[84,97] attr[103,107|109,112|108,109|112,113]" attr[114,115|117,134|116,117|134,135]" open[97,137|98,102|135,136]/ text[137,146] close[146,150|148,149] text[150,155] close[155,159|157,158] text[159,160] close[160,166|162,165] text[166,167] end=167
```

## parses: tree

```
Document[0,167]
  childNodes: Element[0,166] name="svg" name[1,4] content[40,160] startTag[0,40] endTag[160,166]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,159] name="g" name[46,47] content[61,155] startTag[45,61] endTag[155,159]
      attributes: Attribute[48,60] name="fill" value="black" name[48,52] value[54,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,150] name="g" name[71,72] content[84,146] startTag[70,84] endTag[146,150]
        attributes: Attribute[73,83] name="fill" value="red" name[73,77] value[79,82]
        childNodes[0]: Text[84,97] value="\n            "
        childNodes[1]: Element[97,137] name="path" selfClosing name[98,102] content[137,137] startTag[97,137]
          attributes[0]: Attribute[103,113] name="fill" value="red" name[103,107] value[109,112]
          attributes[1]: Attribute[114,135] name="d" value="M118.8 186.9l79.2" name[114,115] value[117,134]
        childNodes[2]: Text[137,146] value="\n        "
      childNodes[2]: Text[150,155] value="\n    "
    childNodes[2]: Text[159,160] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g fill="black">
        <g fill="red">
            <path fill="red" d="M118.8 186.9l79.2"/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M118.8 186.9l79.2" fill="red"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
