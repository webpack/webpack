## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] attr[69,70|72,80|71,72|80,81]" open[63,83|64,68|81,82]/ text[83,86] attr[92,96|98,103|97,98|103,104]" attr[105,106|108,139|107,108|139,140]" open[86,142|87,91|140,141]/ text[142,143] close[143,149|145,148] text[149,150] end=150
```

## parses: tree

```
Document[0,150]
  childNodes: Element[0,149] name="svg" name[1,4] content[60,143] startTag[0,60] endTag[143,149]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 24 24" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,83] name="path" selfClosing name[64,68] content[83,83] startTag[63,83]
      attributes: Attribute[69,81] name="d" value="M1 1m1 1" name[69,70] value[72,80]
    childNodes[2]: Text[83,86] value="\n  "
    childNodes[3]: Element[86,142] name="path" selfClosing name[87,91] content[142,142] startTag[86,142]
      attributes[0]: Attribute[92,104] name="fill" value="black" name[92,96] value[98,103]
      attributes[1]: Attribute[105,140] name="d" value="M8.5 12Zm0 8q3.35 0 5.675-2.325" name[105,106] value[108,139]
    childNodes[4]: Text[142,143] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M1 1m1 1"/>
  <path fill="black" d="M8.5 12Zm0 8q3.35 0 5.675-2.325"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M2 2"/><path d="M8.5 20Q11.85 20 14.175 17.675"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
