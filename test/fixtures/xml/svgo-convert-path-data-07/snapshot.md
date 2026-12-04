## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,59|53,54|59,60]" open[45,62|46,50|60,61]/ text[62,67] attr[73,74|76,86|75,76|86,87]" open[67,89|68,72|87,88]/ text[89,94] attr[100,101|103,111|102,103|111,112]" open[94,114|95,99|112,113]/ text[114,119] attr[125,126|128,136|127,128|136,137]" open[119,139|120,124|137,138]/ text[139,144] attr[150,151|153,181|152,153|181,182]" open[144,184|145,149|182,183]/ text[184,189] attr[195,196|198,218|197,198|218,219]" open[189,221|190,194|219,220]/ text[221,226] attr[232,233|235,259|234,235|259,260]" open[226,262|227,231|260,261]/ text[262,263] close[263,269|265,268] text[269,270] end=270
```

## parses: tree

```
Document[0,270]
  childNodes: Element[0,269] name="svg" name[1,4] content[40,263] startTag[0,40] endTag[263,269]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,62] name="path" selfClosing name[46,50] content[62,62] startTag[45,62]
      attributes: Attribute[51,60] name="d" value="m 0,0" name[51,52] value[54,59]
    childNodes[2]: Text[62,67] value="\n    "
    childNodes[3]: Element[67,89] name="path" selfClosing name[68,72] content[89,89] startTag[67,89]
      attributes: Attribute[73,87] name="d" value="m 0,0l 0,0" name[73,74] value[76,86]
    childNodes[4]: Text[89,94] value="\n    "
    childNodes[5]: Element[94,114] name="path" selfClosing name[95,99] content[114,114] startTag[94,114]
      attributes: Attribute[100,112] name="d" value="m 0,0h 0" name[100,101] value[103,111]
    childNodes[6]: Text[114,119] value="\n    "
    childNodes[7]: Element[119,139] name="path" selfClosing name[120,124] content[139,139] startTag[119,139]
      attributes: Attribute[125,137] name="d" value="m 0,0v 0" name[125,126] value[128,136]
    childNodes[8]: Text[139,144] value="\n    "
    childNodes[9]: Element[144,184] name="path" selfClosing name[145,149] content[184,184] startTag[144,184]
      attributes: Attribute[150,182] name="d" value="m 0,0c 0,0 0,0 0,0 s 0,0 0,0" name[150,151] value[153,181]
    childNodes[10]: Text[184,189] value="\n    "
    childNodes[11]: Element[189,221] name="path" selfClosing name[190,194] content[221,221] startTag[189,221]
      attributes: Attribute[195,219] name="d" value="m 0,0q 0,0 0,0 t 0,0" name[195,196] value[198,218]
    childNodes[12]: Text[221,226] value="\n    "
    childNodes[13]: Element[226,262] name="path" selfClosing name[227,231] content[262,262] startTag[226,262]
      attributes: Attribute[232,260] name="d" value="m 0,0a 25,25 -30 0,1 0,0" name[232,233] value[235,259]
    childNodes[14]: Text[262,263] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="m 0,0"/>
    <path d="m 0,0l 0,0"/>
    <path d="m 0,0h 0"/>
    <path d="m 0,0v 0"/>
    <path d="m 0,0c 0,0 0,0 0,0 s 0,0 0,0"/>
    <path d="m 0,0q 0,0 0,0 t 0,0"/>
    <path d="m 0,0a 25,25 -30 0,1 0,0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m0 0"/><path d="M0 0"/><path d="M0 0"/><path d="M0 0"/><path d="M0 0"/><path d="M0 0"/><path d="M0 0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
