## tokenizes: tokens

```
doctype[0,98|10,13|22,45|48,96|-1,-1] text[98,99] attr[104,109|111,137|110,111|137,138]" open[99,139|100,103] text[139,149] close[149,155|151,154] text[155,156] end=156
```

## parses: tree

```
Document[0,156]
  childNodes[0]: Doctype[0,98] name="svg" publicId[22,45] systemId[48,96]
  childNodes[1]: Element[99,155] name="svg" name[100,103] content[139,149] startTag[99,139] endTag[149,155]
    attributes: Attribute[104,138] name="xmlns" value="http://www.w3.org/2000/svg" name[104,109] value[111,137]
    childNodes: Text[139,149] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
