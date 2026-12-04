## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,56|58,86|57,58|86,87]" attr[88,104|106,114|105,106|114,115]" attr[116,130|132,175|131,132|175,176]" attr[177,191|193,243|192,193|243,244]" open[0,245|1,4] text[245,255] close[255,261|257,260] text[261,262] end=262
```

## parses: tree

```
Document[0,262]
  childNodes: Element[0,261] name="svg" name[1,4] content[245,255] startTag[0,245] endTag[255,261]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,87] name="inkscape:version" value="0.92.2 (5c3e80d, 2017-08-06)" name[40,56] value[58,86]
    attributes[2]: Attribute[88,115] name="sodipodi:docname" value="test.svg" name[88,104] value[106,114]
    attributes[3]: Attribute[116,176] name="xmlns:inkscape" value="http://www.inkscape.org/namespaces/inkscape" name[116,130] value[132,175]
    attributes[4]: Attribute[177,244] name="xmlns:sodipodi" value="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" name[177,191] value[193,243]
    childNodes: Text[245,255] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" inkscape:version="0.92.2 (5c3e80d, 2017-08-06)" sodipodi:docname="test.svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
