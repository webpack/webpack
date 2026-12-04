## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[73,74|76,78|75,76|78,79]" attr[80,81|83,85|82,83|85,86]" attr[87,92|94,96|93,94|96,97]" attr[98,104|106,108|105,106|108,109]" attr[110,119|121,174|120,121|174,175]" open[67,177|68,72|175,176]/ text[177,178] close[178,184|180,183] text[184,185] end=185
```

## parses: tree

```
Document[0,185]
  childNodes: Element[0,184] name="svg" name[1,4] content[62,178] startTag[0,62] endTag[178,184]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 200 200" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,177] name="rect" selfClosing name[68,72] content[177,177] startTag[67,177]
      attributes[0]: Attribute[73,79] name="x" value="20" name[73,74] value[76,78]
      attributes[1]: Attribute[80,86] name="y" value="30" name[80,81] value[83,85]
      attributes[2]: Attribute[87,97] name="width" value="40" name[87,92] value[94,96]
      attributes[3]: Attribute[98,109] name="height" value="50" name[98,104] value[106,108]
      attributes[4]: Attribute[110,175] name="transform" value="matrix(-1,-4.371139e-8,4.371139e-8,-1,139.2007,136.8)" name[110,119] value[121,174]
    childNodes[2]: Text[177,178] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <rect x="20" y="30" width="40" height="50" transform="matrix(-1,-4.371139e-8,4.371139e-8,-1,139.2007,136.8)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><path d="M20 30H60V80H20" transform="matrix(-1,-4.371139e-8,4.371139e-8,-1,139.2007,136.8)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
