## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,96|89,95] text[96,111] close[111,120|113,119] text[120,125] attr[133,135|137,146|136,137|146,147]" attr[148,152|154,157|153,154|157,158]" attr[159,161|163,165|162,163|165,166]" attr[167,169|171,173|170,171|173,174]" attr[175,176|178,180|177,178|180,181]" open[125,183|126,132|181,182]/ text[183,184] close[184,190|186,189] text[190,191] end=191
```

## parses: tree

```
Document[0,191]
  childNodes: Element[0,190] name="svg" name[1,4] content[83,184] startTag[0,83] endTag[184,190]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,120] name="script" name[89,95] content[96,111] startTag[88,96] endTag[111,120]
      childNodes: Text[96,111] value="\n        …\n    "
    childNodes[2]: Text[120,125] value="\n    "
    childNodes[3]: Element[125,183] name="circle" selfClosing name[126,132] content[183,183] startTag[125,183]
      attributes[0]: Attribute[133,147] name="id" value="circle001" name[133,135] value[137,146]
      attributes[1]: Attribute[148,158] name="fill" value="red" name[148,152] value[154,157]
      attributes[2]: Attribute[159,166] name="cx" value="60" name[159,161] value[163,165]
      attributes[3]: Attribute[167,174] name="cy" value="60" name[167,169] value[171,173]
      attributes[4]: Attribute[175,181] name="r" value="50" name[175,176] value[178,180]
    childNodes[4]: Text[183,184] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <script>
        …
    </script>
    <circle id="circle001" fill="red" cx="60" cy="60" r="50"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><script>
        …
    </script><circle cx="60" cy="60" fill="red" id="circle001" r="50"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
