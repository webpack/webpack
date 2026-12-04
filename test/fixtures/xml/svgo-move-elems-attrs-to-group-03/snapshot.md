## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,59|54,55|59,60]" open[45,61|46,47] text[61,70] attr[73,78|80,84|79,80|84,85]" open[70,86|71,72] text[86,112] close[112,116|114,115] text[116,125] attr[133,138|140,144|139,140|144,145]" attr[146,151|153,157|152,153|157,158]" open[125,160|126,132|158,159]/ text[160,169] attr[175,176|178,181|177,178|181,182]" open[169,184|170,174|182,183]/ text[184,189] close[189,193|191,192] text[193,194] close[194,200|196,199] text[200,201] end=201
```

## parses: tree

```
Document[0,201]
  childNodes: Element[0,200] name="svg" name[1,4] content[40,194] startTag[0,40] endTag[194,200]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,193] name="g" name[46,47] content[61,189] startTag[45,61] endTag[189,193]
      attributes: Attribute[48,60] name="attr1" value="val1" name[48,53] value[55,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,116] name="g" name[71,72] content[86,112] startTag[70,86] endTag[112,116]
        attributes: Attribute[73,85] name="attr2" value="val2" name[73,78] value[80,84]
        childNodes: Text[86,112] value="\n            text\n        "
      childNodes[2]: Text[116,125] value="\n        "
      childNodes[3]: Element[125,160] name="circle" selfClosing name[126,132] content[160,160] startTag[125,160]
        attributes[0]: Attribute[133,145] name="attr2" value="val2" name[133,138] value[140,144]
        attributes[1]: Attribute[146,158] name="attr3" value="val3" name[146,151] value[153,157]
      childNodes[4]: Text[160,169] value="\n        "
      childNodes[5]: Element[169,184] name="path" selfClosing name[170,174] content[184,184] startTag[169,184]
        attributes: Attribute[175,182] name="d" value="..." name[175,176] value[178,181]
      childNodes[6]: Text[184,189] value="\n    "
    childNodes[2]: Text[193,194] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g attr1="val1">
        <g attr2="val2">
            text
        </g>
        <circle attr2="val2" attr3="val3"/>
        <path d="..."/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g attr1="val1"><g attr2="val2">
            text
        </g><circle attr2="val2" attr3="val3"/><path d="..."/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
