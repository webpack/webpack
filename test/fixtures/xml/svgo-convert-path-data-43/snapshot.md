## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,78|53,54|78,79]" open[45,81|46,50|79,80]/ text[81,86] attr[92,93|95,126|94,95|126,127]" open[86,129|87,91|127,128]/ text[129,130] close[130,136|132,135] text[136,137] end=137
```

## parses: tree

```
Document[0,137]
  childNodes: Element[0,136] name="svg" name[1,4] content[40,130] startTag[0,40] endTag[130,136]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,81] name="path" selfClosing name[46,50] content[81,81] startTag[45,81]
      attributes: Attribute[51,79] name="d" value="M0 6c0 4 2 6 6 6s6 3 6 6" name[51,52] value[54,78]
    childNodes[2]: Text[81,86] value="\n    "
    childNodes[3]: Element[86,129] name="path" selfClosing name[87,91] content[129,129] startTag[86,129]
      attributes: Attribute[92,127] name="d" value="M0 6C0 10 2 12 6 12S12 15 12 18" name[92,93] value[95,126]
    childNodes[4]: Text[129,130] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M0 6c0 4 2 6 6 6s6 3 6 6"/>
    <path d="M0 6C0 10 2 12 6 12S12 15 12 18"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 6c0 4 2 6 6 6s6 3 6 6"/><path d="M0 6c0 4 2 6 6 6s6 3 6 6"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
