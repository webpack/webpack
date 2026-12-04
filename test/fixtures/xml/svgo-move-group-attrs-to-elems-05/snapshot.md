## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,67|58,59|67,68]" attr[69,78|80,87|79,80|87,88]" open[45,89|46,47] text[89,98] attr[104,105|107,118|106,107|118,119]" open[98,121|99,103|119,120]/ text[121,130] attr[136,137|139,151|138,139|151,152]" open[130,154|131,135|152,153]/ text[154,159] close[159,163|161,162] text[163,164] close[164,170|166,169] text[170,171] end=171
```

## parses: tree

```
Document[0,171]
  childNodes: Element[0,170] name="svg" name[1,4] content[40,164] startTag[0,40] endTag[164,170]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,163] name="g" name[46,47] content[89,159] startTag[45,89] endTag[159,163]
      attributes[0]: Attribute[48,68] name="transform" value="scale(2)" name[48,57] value[59,67]
      attributes[1]: Attribute[69,88] name="clip-path" value="url(#a)" name[69,78] value[80,87]
      childNodes[0]: Text[89,98] value="\n        "
      childNodes[1]: Element[98,121] name="path" selfClosing name[99,103] content[121,121] startTag[98,121]
        attributes: Attribute[104,119] name="d" value="M0,0 L10,20" name[104,105] value[107,118]
      childNodes[2]: Text[121,130] value="\n        "
      childNodes[3]: Element[130,154] name="path" selfClosing name[131,135] content[154,154] startTag[130,154]
        attributes: Attribute[136,152] name="d" value="M0,10 L20,30" name[136,137] value[139,151]
      childNodes[4]: Text[154,159] value="\n    "
    childNodes[2]: Text[163,164] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="scale(2)" clip-path="url(#a)">
        <path d="M0,0 L10,20"/>
        <path d="M0,10 L20,30"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#a)" transform="scale(2)"><path d="M0 0l10 20"/><path d="M0 10l20 20"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
