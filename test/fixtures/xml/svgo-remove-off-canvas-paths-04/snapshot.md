## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[73,74|76,185|75,76|185,186]" attr[187,191|193,197|192,193|197,198]" attr[199,205|207,211|206,207|211,212]" attr[213,225|227,228|226,227|228,229]" open[67,231|68,72|229,230]/ text[231,232] close[232,238|234,237] text[238,239] end=239
```

## parses: tree

```
Document[0,239]
  childNodes: Element[0,238] name="svg" name[1,4] content[62,232] startTag[0,62] endTag[232,238]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 128 128" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,231] name="path" selfClosing name[68,72] content[231,231] startTag[67,231]
      attributes[0]: Attribute[73,186] name="d" value="M20.16 107.3l13.18-12.18m-1.6-5.41l-16.32 6.51M13 84.5h18m77 22.8L94.83 95.12m1.6-5.41l16.32 6.51M115 84.5H98" name[73,74] value[76,185]
      attributes[1]: Attribute[187,198] name="fill" value="none" name[187,191] value[193,197]
      attributes[2]: Attribute[199,212] name="stroke" value="#444" name[199,205] value[207,211]
      attributes[3]: Attribute[213,229] name="stroke-width" value="3" name[213,225] value[227,228]
    childNodes[2]: Text[231,232] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path d="M20.16 107.3l13.18-12.18m-1.6-5.41l-16.32 6.51M13 84.5h18m77 22.8L94.83 95.12m1.6-5.41l16.32 6.51M115 84.5H98" fill="none" stroke="#444" stroke-width="3"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M20.16 107.3l13.18-12.18m-1.6-5.41-16.32 6.51M13 84.5h18m77 22.8-13.17-12.18m1.6-5.41 16.32 6.51M115 84.5H98" fill="none" stroke="#444" stroke-width="3"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
