## tokenizes: tokens

```
attr[5,12|14,23|13,14|23,24]" open[0,25|1,4] text[25,30] attr[36,37|39,63|38,39|63,64]" open[30,66|31,35|64,65]/ text[66,71] attr[77,78|80,104|79,80|104,105]" open[71,107|72,76|105,106]/ text[107,108] close[108,114|110,113] text[114,115] end=115
```

## parses: tree

```
Document[0,115]
  childNodes: Element[0,114] name="svg" name[1,4] content[25,108] startTag[0,25] endTag[108,114]
    attributes: Attribute[5,24] name="viewBox" value="0 0 20 20" name[5,12] value[14,23]
    childNodes[0]: Text[25,30] value="\n    "
    childNodes[1]: Element[30,66] name="path" selfClosing name[31,35] content[66,66] startTag[30,66]
      attributes: Attribute[36,64] name="d" value="M0 0q2 0 5 5t5 5q5 0 5 5" name[36,37] value[39,63]
    childNodes[2]: Text[66,71] value="\n    "
    childNodes[3]: Element[71,107] name="path" selfClosing name[72,76] content[107,107] startTag[71,107]
      attributes: Attribute[77,105] name="d" value="M0 0q2 0 5 5t5 5q2 0 5-2" name[77,78] value[80,104]
    childNodes[4]: Text[107,108] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 20 20">
    <path d="M0 0q2 0 5 5t5 5q5 0 5 5"/>
    <path d="M0 0q2 0 5 5t5 5q2 0 5-2"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 20 20">
    <path d="M0 0q2 0 5 5t5 5q5 0 5 5"/>
    <path d="M0 0q2 0 5 5t5 5q2 0 5-2"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
