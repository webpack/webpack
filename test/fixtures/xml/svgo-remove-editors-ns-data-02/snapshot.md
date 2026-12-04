## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,54|56,106|55,56|106,107]" open[0,108|1,4] text[108,113] open[113,133|114,132] text[133,150] close[150,171|152,170] text[171,177] attr[183,184|186,189|185,186|189,190]" attr[191,209|211,215|210,211|215,216]" open[177,218|178,182|216,217]/ text[218,219] close[219,225|221,224] text[225,226] end=226
```

## parses: tree

```
Document[0,226]
  childNodes: Element[0,225] name="svg" name[1,4] content[108,219] startTag[0,108] endTag[219,225]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,107] name="xmlns:sodipodi" value="http://inkscape.sourceforge.net/DTD/sodipodi-0.dtd" name[40,54] value[56,106]
    childNodes[0]: Text[108,113] value="\n    "
    childNodes[1]: Element[113,171] name="sodipodi:namedview" name[114,132] content[133,150] startTag[113,133] endTag[150,171]
      childNodes: Text[133,150] value="\n        ...\n    "
    childNodes[2]: Text[171,177] value="\n\n    "
    childNodes[3]: Element[177,218] name="path" selfClosing name[178,182] content[218,218] startTag[177,218]
      attributes[0]: Attribute[183,190] name="d" value="..." name[183,184] value[186,189]
      attributes[1]: Attribute[191,216] name="sodipodi:nodetypes" value="cccc" name[191,209] value[211,215]
    childNodes[4]: Text[218,219] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://inkscape.sourceforge.net/DTD/sodipodi-0.dtd">
    <sodipodi:namedview>
        ...
    </sodipodi:namedview>

    <path d="..." sodipodi:nodetypes="cccc"/>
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
