## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,55|57,64|56,57|64,65]" attr[66,71|73,75|72,73|75,76]" attr[77,83|85,87|84,85|87,88]" open[45,90|46,50|88,89]/ text[90,95] open[95,101|96,100] text[101,110] attr[126,128|130,131|129,130|131,132]" open[110,133|111,125] text[133,142] close[142,159|144,158] text[159,164] close[164,171|166,170] text[171,172] close[172,178|174,177] text[178,179] end=179
```

## parses: tree

```
Document[0,179]
  childNodes: Element[0,178] name="svg" name[1,4] content[40,172] startTag[0,40] endTag[172,178]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,90] name="rect" selfClosing name[46,50] content[90,90] startTag[45,90]
      attributes[0]: Attribute[51,65] name="fill" value="url(#a)" name[51,55] value[57,64]
      attributes[1]: Attribute[66,76] name="width" value="64" name[66,71] value[73,75]
      attributes[2]: Attribute[77,88] name="height" value="64" name[77,83] value[85,87]
    childNodes[2]: Text[90,95] value="\n    "
    childNodes[3]: Element[95,171] name="defs" name[96,100] content[101,164] startTag[95,101] endTag[164,171]
      childNodes[0]: Text[101,110] value="\n        "
      childNodes[1]: Element[110,159] name="linearGradient" name[111,125] content[133,142] startTag[110,133] endTag[142,159]
        attributes: Attribute[126,132] name="id" value="a" name[126,128] value[130,131]
        childNodes: Text[133,142] value="\n        "
      childNodes[2]: Text[159,164] value="\n    "
    childNodes[4]: Text[171,172] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect fill="url(#a)" width="64" height="64"/>
    <defs>
        <linearGradient id="a">
        </linearGradient>
    </defs>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0H64V64H0z" fill="url(#a)"/><linearGradient id="a"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
