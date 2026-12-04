## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[65,66|68,69|67,68|69,70]" open[57,72|58,64|70,71]/ text[72,77] close[77,81|79,80] text[81,86] attr[94,96|98,100|97,98|100,101]" attr[102,104|106,107|105,106|107,108]" attr[109,110|112,113|111,112|113,114]" open[86,115|87,93] text[115,124] attr[133,146|148,149|147,148|149,150]" attr[151,157|159,166|158,159|166,167]" attr[168,171|173,175|172,173|175,176]" attr[177,188|190,200|189,190|200,201]" attr[202,207|209,210|208,209|210,211]" attr[212,222|224,271|223,224|271,272]" attr[273,281|283,289|282,283|289,290]" open[124,292|125,132|290,291]/ text[292,297] close[297,306|299,305] text[306,307] close[307,313|309,312] text[313,314] end=314
```

## parses: tree

```
Document[0,314]
  childNodes: Element[0,313] name="svg" name[1,4] content[40,307] startTag[0,40] endTag[307,313]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,81] name="g" name[46,47] content[48,77] startTag[45,48] endTag[77,81]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,72] name="circle" selfClosing name[58,64] content[72,72] startTag[57,72]
        attributes: Attribute[65,70] name="r" value="0" name[65,66] value[68,69]
      childNodes[2]: Text[72,77] value="\n    "
    childNodes[2]: Text[81,86] value="\n    "
    childNodes[3]: Element[86,306] name="circle" name[87,93] content[115,297] startTag[86,115] endTag[297,306]
      attributes[0]: Attribute[94,101] name="cx" value="16" name[94,96] value[98,100]
      attributes[1]: Attribute[102,108] name="cy" value="3" name[102,104] value[106,107]
      attributes[2]: Attribute[109,114] name="r" value="0" name[109,110] value[112,113]
      childNodes[0]: Text[115,124] value="\n        "
      childNodes[1]: Element[124,292] name="animate" selfClosing name[125,132] content[292,292] startTag[124,292]
        attributes[0]: Attribute[133,150] name="attributeName" value="r" name[133,146] value[148,149]
        attributes[1]: Attribute[151,167] name="values" value="0;3;0;0" name[151,157] value[159,166]
        attributes[2]: Attribute[168,176] name="dur" value="1s" name[168,171] value[173,175]
        attributes[3]: Attribute[177,201] name="repeatCount" value="indefinite" name[177,188] value[190,200]
        attributes[4]: Attribute[202,211] name="begin" value="0" name[202,207] value[209,210]
        attributes[5]: Attribute[212,272] name="keySplines" value="0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8" name[212,222] value[224,271]
        attributes[6]: Attribute[273,290] name="calcMode" value="spline" name[273,281] value[283,289]
      childNodes[2]: Text[292,297] value="\n    "
    childNodes[4]: Text[306,307] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <circle r="0"/>
    </g>
    <circle cx="16" cy="3" r="0">
        <animate attributeName="r" values="0;3;0;0" dur="1s" repeatCount="indefinite" begin="0" keySplines="0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8" calcMode="spline"/>
    </circle>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><circle r="0"/></g><circle r="0" cx="16" cy="3">
        <animate attributeName="r" begin="0" calcMode="spline" dur="1s" keySplines="0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8" repeatCount="indefinite" values="0;3;0;0"/>
    </circle></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
