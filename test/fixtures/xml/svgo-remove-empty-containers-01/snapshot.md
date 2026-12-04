## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,55|46,53|53,54]/ text[55,60] open[60,63|61,62] text[63,72] open[72,80|73,79] text[80,93] open[93,97|94,95|95,96]/ text[97,106] close[106,115|108,114] text[115,120] close[120,124|122,123] text[124,129] attr[135,136|138,141|137,138|141,142]" open[129,144|130,134|142,143]/ text[144,145] close[145,151|147,150] text[151,152] end=152
```

## parses: tree

```
Document[0,152]
  childNodes: Element[0,151] name="svg" name[1,4] content[40,145] startTag[0,40] endTag[145,151]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,55] name="pattern" selfClosing name[46,53] content[55,55] startTag[45,55]
    childNodes[2]: Text[55,60] value="\n    "
    childNodes[3]: Element[60,124] name="g" name[61,62] content[63,120] startTag[60,63] endTag[120,124]
      childNodes[0]: Text[63,72] value="\n        "
      childNodes[1]: Element[72,115] name="marker" name[73,79] content[80,106] startTag[72,80] endTag[106,115]
        childNodes[0]: Text[80,93] value="\n            "
        childNodes[1]: Element[93,97] name="a" selfClosing name[94,95] content[97,97] startTag[93,97]
        childNodes[2]: Text[97,106] value="\n        "
      childNodes[2]: Text[115,120] value="\n    "
    childNodes[4]: Text[124,129] value="\n    "
    childNodes[5]: Element[129,144] name="path" selfClosing name[130,134] content[144,144] startTag[129,144]
      attributes: Attribute[135,142] name="d" value="..." name[135,136] value[138,141]
    childNodes[6]: Text[144,145] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <pattern/>
    <g>
        <marker>
            <a/>
        </marker>
    </g>
    <path d="..."/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="..."/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
