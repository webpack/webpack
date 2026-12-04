## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" open[0,54|1,4] text[54,59] attr[65,69|71,74|70,71|74,75]" attr[76,82|84,88|83,84|88,89]" attr[90,91|93,97|92,93|97,98]" open[59,100|60,64|98,99]/ text[100,101] close[101,107|103,106] text[107,108] end=108
```

## parses: tree

```
Document[0,108]
  childNodes: Element[0,107] name="svg" name[1,4] content[54,101] startTag[0,54] endTag[101,107]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    childNodes[0]: Text[54,59] value="\n    "
    childNodes[1]: Element[59,100] name="path" selfClosing name[60,64] content[100,100] startTag[59,100]
      attributes[0]: Attribute[65,75] name="fill" value="red" name[65,69] value[71,74]
      attributes[1]: Attribute[76,89] name="stroke" value="blue" name[76,82] value[84,88]
      attributes[2]: Attribute[90,98] name="d" value="M0 0" name[90,91] value[93,97]
    childNodes[2]: Text[100,101] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
    <path fill="red" stroke="blue" d="M0 0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" fill="red" stroke="blue"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
