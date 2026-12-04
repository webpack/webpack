## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,67] attr[73,74|76,100|75,76|100,101]" open[67,103|68,72|101,102]/ text[103,108] attr[114,115|117,142|116,117|142,143]" open[108,145|109,113|143,144]/ text[145,150] attr[156,157|159,184|158,159|184,185]" open[150,187|151,155|185,186]/ text[187,192] attr[198,199|201,226|200,201|226,227]" open[192,229|193,197|227,228]/ text[229,234] attr[240,241|243,268|242,243|268,269]" open[234,271|235,239|269,270]/ text[271,272] close[272,278|274,277] text[278,279] end=279
```

## parses: tree

```
Document[0,279]
  childNodes: Element[0,278] name="svg" name[1,4] content[62,272] startTag[0,62] endTag[272,278]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,103] name="path" selfClosing name[68,72] content[103,103] startTag[67,103]
      attributes: Attribute[73,101] name="d" value="M10 10 h 80 v 80 h -80 z" name[73,74] value[76,100]
    childNodes[2]: Text[103,108] value="\n    "
    childNodes[3]: Element[108,145] name="path" selfClosing name[109,113] content[145,145] startTag[108,145]
      attributes: Attribute[114,143] name="d" value="M10 -90 h 80 v 80 h -80 z" name[114,115] value[117,142]
    childNodes[4]: Text[145,150] value="\n    "
    childNodes[5]: Element[150,187] name="path" selfClosing name[151,155] content[187,187] startTag[150,187]
      attributes: Attribute[156,185] name="d" value="M110 10 h 80 v 80 h -80 z" name[156,157] value[159,184]
    childNodes[6]: Text[187,192] value="\n    "
    childNodes[7]: Element[192,229] name="path" selfClosing name[193,197] content[229,229] startTag[192,229]
      attributes: Attribute[198,227] name="d" value="M10 110 h 80 v 80 h -80 z" name[198,199] value[201,226]
    childNodes[8]: Text[229,234] value="\n    "
    childNodes[9]: Element[234,271] name="path" selfClosing name[235,239] content[271,271] startTag[234,271]
      attributes: Attribute[240,269] name="d" value="M-90 10 h 80 v 80 h -80 z" name[240,241] value[243,268]
    childNodes[10]: Text[271,272] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10 h 80 v 80 h -80 z"/>
    <path d="M10 -90 h 80 v 80 h -80 z"/>
    <path d="M110 10 h 80 v 80 h -80 z"/>
    <path d="M10 110 h 80 v 80 h -80 z"/>
    <path d="M-90 10 h 80 v 80 h -80 z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M10 10H90V90H10"/><path d="M10-90h80v80h-80"/><path d="M110 10h80v80h-80"/><path d="M10 110h80v80h-80"/><path d="M-90 10h80v80h-80"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
