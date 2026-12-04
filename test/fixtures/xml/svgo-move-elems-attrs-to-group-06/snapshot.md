## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[63,72|74,82|73,74|82,83]" attr[84,85|87,98|86,87|98,99]" open[57,101|58,62|99,100]/ text[101,110] attr[116,125|127,135|126,127|135,136]" attr[137,138|140,152|139,140|152,153]" open[110,155|111,115|153,154]/ text[155,160] close[160,164|162,163] text[164,165] close[165,171|167,170] text[171,172] end=172
```

## parses: tree

```
Document[0,172]
  childNodes: Element[0,171] name="svg" name[1,4] content[40,165] startTag[0,40] endTag[165,171]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,164] name="g" name[46,47] content[48,160] startTag[45,48] endTag[160,164]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,101] name="path" selfClosing name[58,62] content[101,101] startTag[57,101]
        attributes[0]: Attribute[63,83] name="transform" value="scale(2)" name[63,72] value[74,82]
        attributes[1]: Attribute[84,99] name="d" value="M0,0 L10,20" name[84,85] value[87,98]
      childNodes[2]: Text[101,110] value="\n        "
      childNodes[3]: Element[110,155] name="path" selfClosing name[111,115] content[155,155] startTag[110,155]
        attributes[0]: Attribute[116,136] name="transform" value="scale(2)" name[116,125] value[127,135]
        attributes[1]: Attribute[137,153] name="d" value="M0,10 L20,30" name[137,138] value[140,152]
      childNodes[4]: Text[155,160] value="\n    "
    childNodes[2]: Text[164,165] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <path transform="scale(2)" d="M0,0 L10,20"/>
        <path transform="scale(2)" d="M0,10 L20,30"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)"><path d="M0 0"/><path d="M0 10"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
