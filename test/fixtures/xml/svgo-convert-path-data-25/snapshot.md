## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" attr[62,66|68,75|67,68|75,76]" open[0,77|1,4] text[77,80] attr[90,91|93,212|92,93|212,213]" attr[218,227|229,248|228,229|248,249]" open[80,254|81,85|252,253]/ text[254,255] close[255,261|257,260] text[261,262] end=262
```

## parses: tree

```
Document[0,262]
  childNodes: Element[0,261] name="svg" name[1,4] content[77,255] startTag[0,77] endTag[255,261]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 800 400" name[40,47] value[49,60]
    attributes[2]: Attribute[62,76] name="fill" value="#E7DACB" name[62,66] value[68,75]
    childNodes[0]: Text[77,80] value="\n  "
    childNodes[1]: Element[80,254] name="path" selfClosing name[81,85] content[254,254] startTag[80,254]
      attributes[0]: Attribute[90,213] name="d" value="       M 152 65       V 158       H 49       V 65       z       m -14 75       V 83       H 67       V 141       z     " name[90,91] value[93,212]
      attributes[1]: Attribute[218,249] name="transform" value="translate(-24, -41)" name[218,227] value[229,248]
    childNodes[2]: Text[254,255] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" fill="#E7DACB">
  <path d="       M 152 65       V 158       H 49       V 65       z       m -14 75       V 83       H 67       V 141       z     " transform="translate(-24, -41)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg fill="#e7dacb" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg"><path d="M152 65v93H49V65m89 75V83H67v58" transform="translate(-24 -41)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
