## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,67] attr[73,75|77,80|76,77|80,81]" attr[82,89|91,102|90,91|102,103]" attr[104,114|116,116|115,116|116,117]" open[67,119|68,72|117,118]/ text[119,120] close[120,126|122,125] text[126,127] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,126] name="svg" name[1,4] content[62,120] startTag[0,62] endTag[120,126]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,119] name="view" selfClosing name[68,72] content[119,119] startTag[67,119]
      attributes[0]: Attribute[73,81] name="id" value="one" name[73,75] value[77,80]
      attributes[1]: Attribute[82,103] name="viewBox" value="0 0 100 100" name[82,89] value[91,102]
      attributes[2]: Attribute[104,117] name="viewTarget" name[104,114] value[116,116]
    childNodes[2]: Text[119,120] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <view id="one" viewBox="0 0 100 100" viewTarget=""/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><view viewBox="0 0 100 100" id="one"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
