## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,95|89,94] text[95,110] close[110,118|112,117] text[118,123] attr[131,133|135,144|134,135|144,145]" attr[146,150|152,155|151,152|155,156]" attr[157,159|161,163|160,161|163,164]" attr[165,167|169,171|168,169|171,172]" attr[173,174|176,178|175,176|178,179]" open[123,181|124,130|179,180]/ text[181,182] close[182,188|184,187] text[188,189] end=189
```

## parses: tree

```
Document[0,189]
  childNodes: Element[0,188] name="svg" name[1,4] content[83,182] startTag[0,83] endTag[182,188]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,118] name="style" name[89,94] content[95,110] startTag[88,95] endTag[110,118]
      childNodes: Text[95,110] value="\n        …\n    "
    childNodes[2]: Text[118,123] value="\n    "
    childNodes[3]: Element[123,181] name="circle" selfClosing name[124,130] content[181,181] startTag[123,181]
      attributes[0]: Attribute[131,145] name="id" value="circle001" name[131,133] value[135,144]
      attributes[1]: Attribute[146,156] name="fill" value="red" name[146,150] value[152,155]
      attributes[2]: Attribute[157,164] name="cx" value="60" name[157,159] value[161,163]
      attributes[3]: Attribute[165,172] name="cy" value="60" name[165,167] value[169,171]
      attributes[4]: Attribute[173,179] name="r" value="50" name[173,174] value[176,178]
    childNodes[4]: Text[181,182] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <style>
        …
    </style>
    <circle id="circle001" fill="red" cx="60" cy="60" r="50"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/><circle cx="60" cy="60" fill="red" id="circle001" r="50"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
