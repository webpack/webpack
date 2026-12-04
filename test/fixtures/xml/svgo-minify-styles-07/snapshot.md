## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,105] close[105,113|107,112] text[113,118] open[118,126|119,125] text[126,192] close[192,201|194,200] text[201,206] attr[209,214|216,220|215,216|220,221]" open[206,222|207,208] text[222,240] close[240,244|242,243] text[244,245] close[245,251|247,250] text[251,252] end=252
```

## parses: tree

```
Document[0,252]
  childNodes: Element[0,251] name="svg" name[1,4] content[40,245] startTag[0,40] endTag[245,251]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,113] name="style" name[46,51] content[52,105] startTag[45,52] endTag[105,113]
      childNodes: Text[52,105] value="\n        .used { p: 1 }\n        .unused { p: 2 }\n    "
    childNodes[2]: Text[113,118] value="\n    "
    childNodes[3]: Element[118,201] name="script" name[119,125] content[126,192] startTag[118,126] endTag[192,201]
      childNodes: Text[126,192] value="\n        /* script element prevents removing unused styles */\n    "
    childNodes[4]: Text[201,206] value="\n    "
    childNodes[5]: Element[206,244] name="g" name[207,208] content[222,240] startTag[206,222] endTag[240,244]
      attributes: Attribute[209,221] name="class" value="used" name[209,214] value[216,220]
      childNodes: Text[222,240] value="\n        test\n    "
    childNodes[6]: Text[244,245] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .used { p: 1 }
        .unused { p: 2 }
    </style>
    <script>
        /* script element prevents removing unused styles */
    </script>
    <g class="used">
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.used{p:1}.unused{p:2}</style><script>
        /* script element prevents removing unused styles */
    </script><g class="used">
        test
    </g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
