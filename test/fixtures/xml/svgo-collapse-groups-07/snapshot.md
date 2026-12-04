## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,59|54,55|59,60]" open[45,61|46,47] text[61,70] attr[73,78|80,84|79,80|84,85]" open[70,86|71,72] text[86,99] attr[105,110|112,116|111,112|116,117]" attr[118,119|121,124|120,121|124,125]" open[99,127|100,104|125,126]/ text[127,136] close[136,140|138,139] text[140,149] attr[152,157|159,163|158,159|163,164]" open[149,165|150,151] text[165,178] attr[184,189|191,195|190,191|195,196]" attr[197,198|200,203|199,200|203,204]" open[178,206|179,183|204,205]/ text[206,215] close[215,219|217,218] text[219,224] close[224,228|226,227] text[228,229] close[229,235|231,234] text[235,236] end=236
```

## parses: tree

```
Document[0,236]
  childNodes: Element[0,235] name="svg" name[1,4] content[40,229] startTag[0,40] endTag[229,235]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,228] name="g" name[46,47] content[61,224] startTag[45,61] endTag[224,228]
      attributes: Attribute[48,60] name="attr1" value="val1" name[48,53] value[55,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,140] name="g" name[71,72] content[86,136] startTag[70,86] endTag[136,140]
        attributes: Attribute[73,85] name="attr2" value="val2" name[73,78] value[80,84]
        childNodes[0]: Text[86,99] value="\n            "
        childNodes[1]: Element[99,127] name="path" selfClosing name[100,104] content[127,127] startTag[99,127]
          attributes[0]: Attribute[105,117] name="attr2" value="val2" name[105,110] value[112,116]
          attributes[1]: Attribute[118,125] name="d" value="..." name[118,119] value[121,124]
        childNodes[2]: Text[127,136] value="\n        "
      childNodes[2]: Text[140,149] value="\n        "
      childNodes[3]: Element[149,219] name="g" name[150,151] content[165,215] startTag[149,165] endTag[215,219]
        attributes: Attribute[152,164] name="attr2" value="val2" name[152,157] value[159,163]
        childNodes[0]: Text[165,178] value="\n            "
        childNodes[1]: Element[178,206] name="path" selfClosing name[179,183] content[206,206] startTag[178,206]
          attributes[0]: Attribute[184,196] name="attr2" value="val3" name[184,189] value[191,195]
          attributes[1]: Attribute[197,204] name="d" value="..." name[197,198] value[200,203]
        childNodes[2]: Text[206,215] value="\n        "
      childNodes[4]: Text[219,224] value="\n    "
    childNodes[2]: Text[228,229] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g attr1="val1">
        <g attr2="val2">
            <path attr2="val2" d="..."/>
        </g>
        <g attr2="val2">
            <path attr2="val3" d="..."/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g attr1="val1"><g attr2="val2"><path attr2="val2" d="..."/></g><g attr2="val2"><path attr2="val3" d="..."/></g></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
