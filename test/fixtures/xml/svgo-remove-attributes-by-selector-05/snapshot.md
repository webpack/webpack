## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] open[67,70|68,69] text[70,79] attr[85,86|88,89|87,88|89,90]" attr[91,92|94,95|93,94|95,96]" attr[97,102|104,107|103,104|107,108]" attr[109,115|117,120|116,117|120,121]" attr[122,126|128,135|127,128|135,136]" open[79,138|80,84|136,137]/ text[138,143] close[143,147|145,146] text[147,148] close[148,154|150,153] text[154,155] end=155
```

## parses: tree

```
Document[0,155]
  childNodes: Element[0,154] name="svg" name[1,4] content[62,148] startTag[0,62] endTag[148,154]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,147] name="g" name[68,69] content[70,143] startTag[67,70] endTag[143,147]
      childNodes[0]: Text[70,79] value="\n        "
      childNodes[1]: Element[79,138] name="rect" selfClosing name[80,84] content[138,138] startTag[79,138]
        attributes[0]: Attribute[85,90] name="x" value="0" name[85,86] value[88,89]
        attributes[1]: Attribute[91,96] name="y" value="0" name[91,92] value[94,95]
        attributes[2]: Attribute[97,108] name="width" value="100" name[97,102] value[104,107]
        attributes[3]: Attribute[109,121] name="height" value="100" name[109,115] value[117,120]
        attributes[4]: Attribute[122,136] name="fill" value="#00ff00" name[122,126] value[128,135]
      childNodes[2]: Text[138,143] value="\n    "
    childNodes[2]: Text[147,148] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <g>
        <rect x="0" y="0" width="100" height="100" fill="#00ff00"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h100v100H0" fill="#0f0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
