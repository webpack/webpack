## tokenizes: tokens

```
comment[0,51|2,49|0,2]<? text[51,52] attr[57,62|64,90|63,64|90,91]" open[52,92|53,56] text[92,102] close[102,108|104,107] text[108,109] end=109
```

## parses: tree

```
Document[0,109]
  childNodes[0]: ProcessingInstruction[0,51] name="xml-stylesheet" value="href=\"style.css\" type=\"text/css\""
  childNodes[1]: Element[52,108] name="svg" name[53,56] content[92,102] startTag[52,92] endTag[102,108]
    attributes: Attribute[57,91] name="xmlns" value="http://www.w3.org/2000/svg" name[57,62] value[64,90]
    childNodes: Text[92,102] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<?xml-stylesheet href="style.css" type="text/css"?><svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<?xml-stylesheet href="style.css" type="text/css"?><svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
