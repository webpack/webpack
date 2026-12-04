## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,84|71,72|84,85]" open[0,86|1,4] text[86,91] attr[97,102|104,106|103,104|106,107]" attr[108,114|116,118|115,116|118,119]" attr[120,124|126,147|125,126|147,148]" attr[149,151|153,155|152,153|155,156]" open[91,158|92,96|156,157]/ text[158,159] close[159,165|161,164] text[165,166] end=166
```

## parses: tree

```
Document[0,166]
  childNodes: Element[0,165] name="svg" name[1,4] content[86,159] startTag[0,86] endTag[159,165]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="20" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="20" name[51,57] value[59,61]
    attributes[3]: Attribute[63,85] name="viewBox" value="0, 0, 20, 20" name[63,70] value[72,84]
    childNodes[0]: Text[86,91] value="\n    "
    childNodes[1]: Element[91,158] name="rect" selfClosing name[92,96] content[158,158] startTag[91,158]
      attributes[0]: Attribute[97,107] name="width" value="20" name[97,102] value[104,106]
      attributes[1]: Attribute[108,119] name="height" value="20" name[108,114] value[116,118]
      attributes[2]: Attribute[120,148] name="fill" value="rgba(255,255,255,.85)" name[120,124] value[126,147]
      attributes[3]: Attribute[149,156] name="rx" value="20" name[149,151] value[153,155]
    childNodes[2]: Text[158,159] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0, 0, 20, 20">
    <rect width="20" height="20" fill="rgba(255,255,255,.85)" rx="20"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="20" width="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><rect height="20" width="20" fill="rgba(255,255,255,.85)" rx="20"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
