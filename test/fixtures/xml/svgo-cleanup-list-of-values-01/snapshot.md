## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,75|48,49|75,76]" attr[77,94|96,128|95,96|128,129]" open[0,130|1,4] text[130,140] close[140,146|142,145] text[146,147] end=147
```

## parses: tree

```
Document[0,147]
  childNodes: Element[0,146] name="svg" name[1,4] content[130,140] startTag[0,130] endTag[140,146]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,76] name="viewBox" value="0 0 500.2132 500.213823642" name[40,47] value[49,75]
    attributes[2]: Attribute[77,129] name="enable-background" value="new 0 0 500.224551535 500.213262" name[77,94] value[96,128]
    childNodes: Text[130,140] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500.2132 500.213823642" enable-background="new 0 0 500.224551535 500.213262">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 500.2132 500.213823642" xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
