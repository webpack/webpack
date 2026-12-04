## tokenizes: tokens

```
attr[5,10|12,43|11,12|43,44]" attr[45,49|51,59|50,51|59,60]" open[0,61|1,4] text[61,112] close[112,118|114,117] text[118,119] end=119
```

## parses: tree

```
Document[0,119]
  childNodes: Element[0,118] name="svg" name[1,4] content[61,112] startTag[0,61] endTag[112,118]
    attributes[0]: Attribute[5,44] name="xmlns" value="  http://www.w3.org/2000/svg   " name[5,10] value[12,43]
    attributes[1]: Attribute[45,60] name="attr" value="a      b" name[45,49] value[51,59]
    childNodes: Text[61,112] value="\n    test & <& > ' \" &\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="  http://www.w3.org/2000/svg   " attr="a      b"><![CDATA[
    test & <& > ' " &
]]></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg attr="a      b" xmlns="  http://www.w3.org/2000/svg   "><![CDATA[
    test & <& > ' " &
]]></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
