## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,196] close[196,204|198,203] text[204,209] attr[212,214|216,220|215,216|220,221]" attr[222,227|229,233|228,229|233,234]" open[209,235|210,211] text[235,253] close[253,257|255,256] text[257,258] close[258,264|260,263] text[264,265] end=265
```

## parses: tree

```
Document[0,265]
  childNodes: Element[0,264] name="svg" name[1,4] content[40,258] startTag[0,40] endTag[258,264]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,204] name="style" name[46,51] content[52,196] startTag[45,52] endTag[196,204]
      childNodes: Text[52,196] value="\n        .used { p: 1 }\n        .unused { p: 2 }\n        #used { p: 3 }\n        #unused { p: 4 }\n        g { p: 5 }\n        unused { p: 6 }\n    "
    childNodes[2]: Text[204,209] value="\n    "
    childNodes[3]: Element[209,257] name="g" name[210,211] content[235,253] startTag[209,235] endTag[253,257]
      attributes[0]: Attribute[212,221] name="id" value="used" name[212,214] value[216,220]
      attributes[1]: Attribute[222,234] name="class" value="used" name[222,227] value[229,233]
      childNodes: Text[235,253] value="\n        test\n    "
    childNodes[4]: Text[257,258] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .used { p: 1 }
        .unused { p: 2 }
        #used { p: 3 }
        #unused { p: 4 }
        g { p: 5 }
        unused { p: 6 }
    </style>
    <g id="used" class="used">
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.used{p:1}.unused{p:2}#used{p:3}#unused{p:4}g{p:5}unused{p:6}</style><g class="used" id="used">
        test
    </g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
