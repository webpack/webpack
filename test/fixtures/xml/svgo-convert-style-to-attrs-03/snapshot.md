## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,112|54,55|112,113]" open[45,115|46,47|113,114]/ text[115,120] attr[123,128|130,171|129,130|171,172]" open[120,174|121,122|172,173]/ text[174,175] close[175,181|177,180] text[181,182] end=182
```

## parses: tree

```
Document[0,182]
  childNodes: Element[0,181] name="svg" name[1,4] content[40,175] startTag[0,40] endTag[175,181]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,115] name="g" selfClosing name[46,47] content[115,115] startTag[45,115]
      attributes: Attribute[48,113] name="style" value="background/*-image*/:url(data:image/png;base64,iVBORw...)" name[48,53] value[55,112]
    childNodes[2]: Text[115,120] value="\n    "
    childNodes[3]: Element[120,174] name="g" selfClosing name[121,122] content[174,174] startTag[120,174]
      attributes: Attribute[123,172] name="style" value="fill:url(data:image/png;base64,iVBORw...)" name[123,128] value[130,171]
    childNodes[4]: Text[174,175] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g style="background/*-image*/:url(data:image/png;base64,iVBORw...)"/>
    <g style="fill:url(data:image/png;base64,iVBORw...)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="background:url(data:image/png;base64,iVBORw...)"/><g fill="url(data:image/png;base64,iVBORw...)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
