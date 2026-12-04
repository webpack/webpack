## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,59|54,55|59,60]" open[45,61|46,47] text[61,70] attr[73,82|84,94|83,84|94,95]" open[70,96|71,72] text[96,109] attr[115,124|126,134|125,126|134,135]" attr[136,137|139,142|138,139|142,143]" open[109,145|110,114|143,144]/ text[145,154] close[154,158|156,157] text[158,167] attr[173,174|176,179|175,176|179,180]" open[167,182|168,172|180,181]/ text[182,187] close[187,191|189,190] text[191,192] close[192,198|194,197] text[198,199] end=199
```

## parses: tree

```
Document[0,199]
  childNodes: Element[0,198] name="svg" name[1,4] content[40,192] startTag[0,40] endTag[192,198]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,191] name="g" name[46,47] content[61,187] startTag[45,61] endTag[187,191]
      attributes: Attribute[48,60] name="attr1" value="val1" name[48,53] value[55,59]
      childNodes[0]: Text[61,70] value="\n        "
      childNodes[1]: Element[70,158] name="g" name[71,72] content[96,154] startTag[70,96] endTag[154,158]
        attributes: Attribute[73,95] name="transform" value="rotate(45)" name[73,82] value[84,94]
        childNodes[0]: Text[96,109] value="\n            "
        childNodes[1]: Element[109,145] name="path" selfClosing name[110,114] content[145,145] startTag[109,145]
          attributes[0]: Attribute[115,135] name="transform" value="scale(2)" name[115,124] value[126,134]
          attributes[1]: Attribute[136,143] name="d" value="..." name[136,137] value[139,142]
        childNodes[2]: Text[145,154] value="\n        "
      childNodes[2]: Text[158,167] value="\n        "
      childNodes[3]: Element[167,182] name="path" selfClosing name[168,172] content[182,182] startTag[167,182]
        attributes: Attribute[173,180] name="d" value="..." name[173,174] value[176,179]
      childNodes[4]: Text[182,187] value="\n    "
    childNodes[2]: Text[191,192] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g attr1="val1">
        <g transform="rotate(45)">
            <path transform="scale(2)" d="..."/>
        </g>
        <path d="..."/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g attr1="val1"><path d="..." transform="rotate(45) scale(2)"/><path d="..."/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
