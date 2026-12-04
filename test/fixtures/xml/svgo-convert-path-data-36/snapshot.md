## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,57|48,49|57,58]" open[0,59|1,4] text[59,62] attr[68,69|71,119|70,71|119,120]" open[62,122|63,67|120,121]/ text[122,123] close[123,129|125,128] text[129,130] end=130
```

## parses: tree

```
Document[0,130]
  childNodes: Element[0,129] name="svg" name[1,4] content[59,123] startTag[0,59] endTag[123,129]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,58] name="viewBox" value="0 0 1 20" name[40,47] value[49,57]
    childNodes[0]: Text[59,62] value="\n  "
    childNodes[1]: Element[62,122] name="path" selfClosing name[63,67] content[122,122] startTag[62,122]
      attributes: Attribute[68,120] name="d" value="M-6.3 9.9q.7-4.5.2-5-.5-.5-1.5-.5l0 0q-.4 0-2 .3" name[68,69] value[71,119]
    childNodes[2]: Text[122,123] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 20">
  <path d="M-6.3 9.9q.7-4.5.2-5-.5-.5-1.5-.5l0 0q-.4 0-2 .3"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 1 20" xmlns="http://www.w3.org/2000/svg"><path d="M-6.3 9.9q.7-4.5.2-5-.5-.5-1.5-.5v0q-.4 0-2 .3"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
