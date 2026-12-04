## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,59|54,55|59,60]" open[45,61|46,47] text[61,70] attr[73,77|79,82|78,79|82,83]" open[70,84|71,72] text[84,97] attr[103,107|109,114|108,109|114,115]" attr[116,117|119,122|118,119|122,123]" open[97,125|98,102|123,124]/ text[125,134] close[134,138|136,137] text[138,147] attr[153,154|156,159|155,156|159,160]" open[147,162|148,152|160,161]/ text[162,167] close[167,171|169,170] text[171,172] close[172,178|174,177] text[178,179] end=179
```

## parses: tree

```
Document[0,179]
  childNodes: Element[0,178] name="svg" name[1,4] content[40,172] startTag[0,40] endTag[172,178]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,171] name="g" name[46,47] content[61,167] startTag[45,61] endTag[167,171]
      attributes: Attribute[48,60] name="attr1" value="val1" name[48,53] value[55,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,138] name="g" name[71,72] content[84,134] startTag[70,84] endTag[134,138]
        attributes: Attribute[73,83] name="fill" value="red" name[73,77] value[79,82]
        childNodes[0]: Text[84,97] value="\n            "
        childNodes[1]: Element[97,125] name="path" selfClosing name[98,102] content[125,125] startTag[97,125]
          attributes[0]: Attribute[103,115] name="fill" value="green" name[103,107] value[109,114]
          attributes[1]: Attribute[116,123] name="d" value="..." name[116,117] value[119,122]
        childNodes[2]: Text[125,134] value="\n        "
      childNodes[2]: Text[138,147] value="\n        "
      childNodes[3]: Element[147,162] name="path" selfClosing name[148,152] content[162,162] startTag[147,162]
        attributes: Attribute[153,160] name="d" value="..." name[153,154] value[156,159]
      childNodes[4]: Text[162,167] value="\n    "
    childNodes[2]: Text[171,172] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g attr1="val1">
        <g fill="red">
            <path fill="green" d="..."/>
        </g>
        <path d="..."/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g attr1="val1"><path d="..." fill="green"/><path d="..."/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
