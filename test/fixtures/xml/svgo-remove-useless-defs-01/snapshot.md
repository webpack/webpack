## tokenizes: tokens

```
open[0,5|1,4] text[5,10] open[10,16|11,15] text[16,25] attr[31,32|34,37|33,34|37,38]" open[25,40|26,30|38,39]/ text[40,49] open[49,52|50,51] text[52,65] attr[71,72|74,77|73,74|77,78]" attr[79,81|83,84|82,83|84,85]" open[65,87|66,70|85,86]/ text[87,96] close[96,100|98,99] text[100,105] close[105,112|107,111] text[112,113] close[113,119|115,118] text[119,120] end=120
```

## parses: tree

```
Document[0,120]
  childNodes: Element[0,119] name="svg" name[1,4] content[5,113] startTag[0,5] endTag[113,119]
    childNodes[0]: Text[5,10] value="\n    "
    childNodes[1]: Element[10,112] name="defs" name[11,15] content[16,105] startTag[10,16] endTag[105,112]
      childNodes[0]: Text[16,25] value="\n        "
      childNodes[1]: Element[25,40] name="path" selfClosing name[26,30] content[40,40] startTag[25,40]
        attributes: Attribute[31,38] name="d" value="..." name[31,32] value[34,37]
      childNodes[2]: Text[40,49] value="\n        "
      childNodes[3]: Element[49,100] name="g" name[50,51] content[52,96] startTag[49,52] endTag[96,100]
        childNodes[0]: Text[52,65] value="\n            "
        childNodes[1]: Element[65,87] name="path" selfClosing name[66,70] content[87,87] startTag[65,87]
          attributes[0]: Attribute[71,78] name="d" value="..." name[71,72] value[74,77]
          attributes[1]: Attribute[79,85] name="id" value="a" name[79,81] value[83,84]
        childNodes[2]: Text[87,96] value="\n        "
      childNodes[4]: Text[100,105] value="\n    "
    childNodes[2]: Text[112,113] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg>
    <defs>
        <path d="..."/>
        <g>
            <path d="..." id="a"/>
        </g>
    </defs>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg>
    <defs>
        <path d="..."/>
        <g>
            <path d="..." id="a"/>
        </g>
    </defs>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
