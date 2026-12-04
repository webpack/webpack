## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,55|57,62|56,57|62,63]" open[0,64|1,4] text[64,69] attr[76,78|80,85|79,80|85,86]" open[69,87|70,75] text[87,106] close[106,114|108,113] text[114,119] attr[122,132|134,137|133,134|137,138]" open[119,139|120,121] text[139,157] close[157,161|159,160] text[161,162] close[162,168|164,167] text[168,169] end=169
```

## parses: tree

```
Document[0,169]
  childNodes: Element[0,168] name="svg" name[1,4] content[64,162] startTag[0,64] endTag[162,168]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="aria-labelledby" value="title" name[40,55] value[57,62]
    childNodes[0]: Text[64,69] value="\n    "
    childNodes[1]: Element[69,114] name="title" name[70,75] content[87,106] startTag[69,87] endTag[106,114]
      attributes: Attribute[76,86] name="id" value="title" name[76,78] value[80,85]
      childNodes: Text[87,106] value="\n        Title\n    "
    childNodes[2]: Text[114,119] value="\n    "
    childNodes[3]: Element[119,161] name="g" name[120,121] content[139,157] startTag[119,139] endTag[157,161]
      attributes: Attribute[122,138] name="aria-label" value="foo" name[122,132] value[134,137]
      childNodes: Text[139,157] value="\n        test\n    "
    childNodes[4]: Text[161,162] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" aria-labelledby="title">
    <title id="title">
        Title
    </title>
    <g aria-label="foo">
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg aria-labelledby="title" xmlns="http://www.w3.org/2000/svg"><title id="title">
        Title
    </title><g aria-label="foo">
        test
    </g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
