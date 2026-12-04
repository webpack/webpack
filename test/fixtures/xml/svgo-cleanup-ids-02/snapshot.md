## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,95|89,94] text[95,131] close[131,139|133,138] text[139,144] attr[152,154|156,165|155,156|165,166]" attr[167,171|173,176|172,173|176,177]" attr[178,180|182,184|181,182|184,185]" attr[186,188|190,192|189,190|192,193]" attr[194,195|197,199|196,197|199,200]" open[144,202|145,151|200,201]/ text[202,203] close[203,209|205,208] text[209,210] end=210
```

## parses: tree

```
Document[0,210]
  childNodes: Element[0,209] name="svg" name[1,4] content[83,203] startTag[0,83] endTag[203,209]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,139] name="style" name[89,94] content[95,131] startTag[88,95] endTag[131,139]
      childNodes: Text[95,131] value="\n        .cls-1 { fill: #fff; }\n    "
    childNodes[2]: Text[139,144] value="\n    "
    childNodes[3]: Element[144,202] name="circle" selfClosing name[145,151] content[202,202] startTag[144,202]
      attributes[0]: Attribute[152,166] name="id" value="circle001" name[152,154] value[156,165]
      attributes[1]: Attribute[167,177] name="fill" value="red" name[167,171] value[173,176]
      attributes[2]: Attribute[178,185] name="cx" value="60" name[178,180] value[182,184]
      attributes[3]: Attribute[186,193] name="cy" value="60" name[186,188] value[190,192]
      attributes[4]: Attribute[194,200] name="r" value="50" name[194,195] value[197,199]
    childNodes[4]: Text[202,203] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <style>
        .cls-1 { fill: #fff; }
    </style>
    <circle id="circle001" fill="red" cx="60" cy="60" r="50"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.cls-1{fill:#fff}</style><circle cx="60" cy="60" fill="red" id="circle001" r="50"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
