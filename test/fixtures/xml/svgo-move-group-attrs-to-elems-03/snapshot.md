## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,69|58,59|69,70]" open[45,71|46,47] text[71,80] attr[83,92|94,102|93,94|102,103]" open[80,104|81,82] text[104,117] attr[123,124|126,137|125,126|137,138]" open[117,140|118,122|138,139]/ text[140,153] attr[159,160|162,174|161,162|174,175]" open[153,177|154,158|175,176]/ text[177,186] close[186,190|188,189] text[190,195] close[195,199|197,198] text[199,200] close[200,206|202,205] text[206,207] end=207
```

## parses: tree

```
Document[0,207]
  childNodes: Element[0,206] name="svg" name[1,4] content[40,200] startTag[0,40] endTag[200,206]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,199] name="g" name[46,47] content[71,195] startTag[45,71] endTag[195,199]
      attributes: Attribute[48,70] name="transform" value="rotate(30)" name[48,57] value[59,69]
      childNodes[0]: Text[71,80] value="\n        "
      childNodes[1]: Element[80,190] name="g" name[81,82] content[104,186] startTag[80,104] endTag[186,190]
        attributes: Attribute[83,103] name="transform" value="scale(2)" name[83,92] value[94,102]
        childNodes[0]: Text[104,117] value="\n            "
        childNodes[1]: Element[117,140] name="path" selfClosing name[118,122] content[140,140] startTag[117,140]
          attributes: Attribute[123,138] name="d" value="M0,0 L10,20" name[123,124] value[126,137]
        childNodes[2]: Text[140,153] value="\n            "
        childNodes[3]: Element[153,177] name="path" selfClosing name[154,158] content[177,177] startTag[153,177]
          attributes: Attribute[159,175] name="d" value="M0,10 L20,30" name[159,160] value[162,174]
        childNodes[4]: Text[177,186] value="\n        "
      childNodes[2]: Text[190,195] value="\n    "
    childNodes[2]: Text[199,200] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(30)">
        <g transform="scale(2)">
            <path d="M0,0 L10,20"/>
            <path d="M0,10 L20,30"/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="rotate(30) scale(2)"><path d="M0 0"/><path d="M0 10"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
