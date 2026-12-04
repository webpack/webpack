## tokenizes: tokens

```
attr[5,12|14,27|13,14|27,28]" attr[29,34|36,62|35,36|62,63]" open[0,64|1,4] text[64,69] attr[76,80|82,90|81,82|90,91]" open[69,92|70,75] text[92,211] close[211,219|213,218] text[219,224] attr[230,235|237,240|236,237|240,241]" attr[242,251|253,275|252,253|275,276]" open[224,277|225,229] text[277,321] close[321,328|323,327] text[328,329] close[329,335|331,334] text[335,336] end=336
```

## parses: tree

```
Document[0,336]
  childNodes: Element[0,335] name="svg" name[1,4] content[64,329] startTag[0,64] endTag[329,335]
    attributes[0]: Attribute[5,28] name="viewBox" value="0 0 2203 1777" name[5,12] value[14,27]
    attributes[1]: Attribute[29,63] name="xmlns" value="http://www.w3.org/2000/svg" name[29,34] value[36,62]
    childNodes[0]: Text[64,69] value="\n    "
    childNodes[1]: Element[69,219] name="style" name[70,75] content[92,211] startTag[69,92] endTag[211,219]
      attributes: Attribute[76,91] name="type" value="text/css" name[76,80] value[82,90]
      childNodes: Text[92,211] value="\n        .st6{font-family:Helvetica LT Std, Helvetica, Arial; font-size:118px;; stroke-opacity:0; fill-opacity:0;}\n    "
    childNodes[2]: Text[219,224] value="\n    "
    childNodes[3]: Element[224,328] name="text" name[225,229] content[277,321] startTag[224,277] endTag[321,328]
      attributes[0]: Attribute[230,241] name="class" value="st6" name[230,235] value[237,240]
      attributes[1]: Attribute[242,276] name="transform" value="translate(353.67 1514)" name[242,251] value[253,275]
      childNodes: Text[277,321] value="\n        tell stories in 250 characters\n    "
    childNodes[4]: Text[328,329] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 2203 1777" xmlns="http://www.w3.org/2000/svg">
    <style type="text/css">
        .st6{font-family:Helvetica LT Std, Helvetica, Arial; font-size:118px;; stroke-opacity:0; fill-opacity:0;}
    </style>
    <text class="st6" transform="translate(353.67 1514)">
        tell stories in 250 characters
    </text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 2203 1777" xmlns="http://www.w3.org/2000/svg"><style type="text/css">.st6{stroke-opacity:0;fill-opacity:0;font-family:Helvetica LT Std,Helvetica,Arial;font-size:118px}</style><text class="st6" transform="translate(353.67 1514)">
        tell stories in 250 characters
    </text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
