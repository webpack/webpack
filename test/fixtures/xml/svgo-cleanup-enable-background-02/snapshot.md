## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,80|82,96|81,82|96,97]" open[0,98|1,4] text[98,103] open[103,109|104,108] text[109,118] attr[126,128|130,144|129,130|144,145]" open[118,146|119,125] text[146,159] attr[169,171|173,174|172,173|174,175]" attr[176,178|180,182|179,180|182,183]" open[159,185|160,168|183,184]/ text[185,194] close[194,203|196,202] text[203,208] close[208,215|210,214] text[215,225] close[225,231|227,230] text[231,232] end=232
```

## parses: tree

```
Document[0,232]
  childNodes: Element[0,231] name="svg" name[1,4] content[98,225] startTag[0,98] endTag[225,231]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="50" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="50" name[51,57] value[59,61]
    attributes[3]: Attribute[63,97] name="enable-background" value="new 0 0 100 50" name[63,80] value[82,96]
    childNodes[0]: Text[98,103] value="\n    "
    childNodes[1]: Element[103,215] name="defs" name[104,108] content[109,208] startTag[103,109] endTag[208,215]
      childNodes[0]: Text[109,118] value="\n        "
      childNodes[1]: Element[118,203] name="filter" name[119,125] content[146,194] startTag[118,146] endTag[194,203]
        attributes: Attribute[126,145] name="id" value="ShiftBGAndBlur" name[126,128] value[130,144]
        childNodes[0]: Text[146,159] value="\n            "
        childNodes[1]: Element[159,185] name="feOffset" selfClosing name[160,168] content[185,185] startTag[159,185]
          attributes[0]: Attribute[169,175] name="dx" value="0" name[169,171] value[173,174]
          attributes[1]: Attribute[176,183] name="dy" value="75" name[176,178] value[180,182]
        childNodes[2]: Text[185,194] value="\n        "
      childNodes[2]: Text[203,208] value="\n    "
    childNodes[2]: Text[215,225] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" enable-background="new 0 0 100 50">
    <defs>
        <filter id="ShiftBGAndBlur">
            <feOffset dx="0" dy="75"/>
        </filter>
    </defs>
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg enable-background="new 0 0 100 50" height="50" width="50" xmlns="http://www.w3.org/2000/svg"><filter id="ShiftBGAndBlur"><feOffset dx="0" dy="75"/></filter>
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
