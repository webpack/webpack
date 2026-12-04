## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,120] close[120,128|122,127] text[128,133] open[133,140|134,139] text[140,149] comment[149,202|158,199|149,158]<![CDATA[ text[202,207] close[207,215|209,214] text[215,216] close[216,222|218,221] text[222,223] end=223
```

## parses: tree

```
Document[0,223]
  childNodes: Element[0,222] name="svg" name[1,4] content[72,216] startTag[0,72] endTag[216,222]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,128] name="style" name[78,83] content[84,120] startTag[77,84] endTag[120,128]
      childNodes: Text[84,120] value="\n        .st0 { fill: yellow; }\n    "
    childNodes[2]: Text[128,133] value="\n    "
    childNodes[3]: Element[133,215] name="style" name[134,139] content[140,207] startTag[133,140] endTag[207,215]
      childNodes: Text[140,207] value="\n        \n            .st1 { fill: red; }\n        \n    "
    childNodes[4]: Text[215,216] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0 { fill: yellow; }
    </style>
    <style>
        
            .st1 { fill: red; }
        
    </style>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0{fill:#ff0}</style><style>.st1{fill:red}</style></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
