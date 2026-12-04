## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[73,74|76,96|75,76|96,97]" attr[98,102|104,107|103,104|107,108]" attr[109,118|120,138|119,120|138,139]" open[67,141|68,72|139,140]/ text[141,146] attr[149,158|160,178|159,160|178,179]" open[146,180|147,148] text[180,189] attr[195,196|198,218|197,198|218,219]" attr[220,224|226,230|225,226|230,231]" open[189,233|190,194|231,232]/ text[233,238] close[238,242|240,241] text[242,243] close[243,249|245,248] text[249,250] end=250
```

## parses: tree

```
Document[0,250]
  childNodes: Element[0,249] name="svg" name[1,4] content[62,243] startTag[0,62] endTag[243,249]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,141] name="path" selfClosing name[68,72] content[141,141] startTag[67,141]
      attributes[0]: Attribute[73,97] name="d" value="M-100-100h50v50h-50z" name[73,74] value[76,96]
      attributes[1]: Attribute[98,108] name="fill" value="red" name[98,102] value[104,107]
      attributes[2]: Attribute[109,139] name="transform" value="translate(100 100)" name[109,118] value[120,138]
    childNodes[2]: Text[141,146] value="\n    "
    childNodes[3]: Element[146,242] name="g" name[147,148] content[180,238] startTag[146,180] endTag[238,242]
      attributes: Attribute[149,179] name="transform" value="translate(150 150)" name[149,158] value[160,178]
      childNodes[0]: Text[180,189] value="\n        "
      childNodes[1]: Element[189,233] name="path" selfClosing name[190,194] content[233,233] startTag[189,233]
        attributes[0]: Attribute[195,219] name="d" value="M-100-100h50v50h-50z" name[195,196] value[198,218]
        attributes[1]: Attribute[220,231] name="fill" value="blue" name[220,224] value[226,230]
      childNodes[2]: Text[233,238] value="\n    "
    childNodes[4]: Text[242,243] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M-100-100h50v50h-50z" fill="red" transform="translate(100 100)"/>
    <g transform="translate(150 150)">
        <path d="M-100-100h50v50h-50z" fill="blue"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M-100-100h50v50h-50" fill="red" transform="translate(100 100)"/><path d="M-100-100h50v50h-50" fill="blue" transform="translate(150 150)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
