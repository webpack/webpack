## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[71,72|74,77|73,74|77,78]" attr[79,80|82,85|81,82|85,86]" attr[87,93|95,96|94,95|96,97]" attr[98,103|105,106|104,105|106,107]" attr[108,117|119,140|118,119|140,141]" open[65,144|66,70|142,143]/ text[144,145] close[145,151|147,150] text[151,152] end=152
```

## parses: tree

```
Document[0,152]
  childNodes: Element[0,151] name="svg" name[1,4] content[62,145] startTag[0,62] endTag[145,151]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 128 128" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,144] name="rect" selfClosing name[66,70] content[144,144] startTag[65,144]
      attributes[0]: Attribute[71,78] name="x" value="-45" name[71,72] value[74,77]
      attributes[1]: Attribute[79,86] name="y" value="-77" name[79,80] value[82,85]
      attributes[2]: Attribute[87,97] name="height" value="3" name[87,93] value[95,96]
      attributes[3]: Attribute[98,107] name="width" value="8" name[98,103] value[105,106]
      attributes[4]: Attribute[108,141] name="transform" value="matrix(0,-1,-1,0,0,0)" name[108,117] value[119,140]
    childNodes[2]: Text[144,145] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect x="-45" y="-77" height="3" width="8" transform="matrix(0,-1,-1,0,0,0)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M-45-77h8v3h-8" transform="matrix(0,-1,-1,0,0,0)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
