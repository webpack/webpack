## tokenizes: tokens

```
attr[5,11|13,17|12,13|17,18]" attr[19,24|26,30|25,26|30,31]" attr[32,37|39,65|38,39|65,66]" open[0,67|1,4] text[67,72] attr[78,79|81,105|80,81|105,106]" open[72,108|73,77|106,107]/ text[108,113] attr[119,120|122,147|121,122|147,148]" open[113,150|114,118|148,149]/ text[150,155] attr[161,162|164,189|163,164|189,190]" open[155,192|156,160|190,191]/ text[192,197] attr[203,204|206,231|205,206|231,232]" open[197,234|198,202|232,233]/ text[234,239] attr[245,246|248,273|247,248|273,274]" open[239,276|240,244|274,275]/ text[276,277] close[277,283|279,282] text[283,284] end=284
```

## parses: tree

```
Document[0,284]
  childNodes: Element[0,283] name="svg" name[1,4] content[67,277] startTag[0,67] endTag[277,283]
    attributes[0]: Attribute[5,18] name="height" value="1000" name[5,11] value[13,17]
    attributes[1]: Attribute[19,31] name="width" value="1000" name[19,24] value[26,30]
    attributes[2]: Attribute[32,66] name="xmlns" value="http://www.w3.org/2000/svg" name[32,37] value[39,65]
    childNodes[0]: Text[67,72] value="\n    "
    childNodes[1]: Element[72,108] name="path" selfClosing name[73,77] content[108,108] startTag[72,108]
      attributes: Attribute[78,106] name="d" value="M10 10 h 80 v 80 h -80 z" name[78,79] value[81,105]
    childNodes[2]: Text[108,113] value="\n    "
    childNodes[3]: Element[113,150] name="path" selfClosing name[114,118] content[150,150] startTag[113,150]
      attributes: Attribute[119,148] name="d" value="M10 -90 h 80 v 80 h -80 z" name[119,120] value[122,147]
    childNodes[4]: Text[150,155] value="\n    "
    childNodes[5]: Element[155,192] name="path" selfClosing name[156,160] content[192,192] startTag[155,192]
      attributes: Attribute[161,190] name="d" value="M110 10 h 80 v 80 h -80 z" name[161,162] value[164,189]
    childNodes[6]: Text[192,197] value="\n    "
    childNodes[7]: Element[197,234] name="path" selfClosing name[198,202] content[234,234] startTag[197,234]
      attributes: Attribute[203,232] name="d" value="M10 110 h 80 v 80 h -80 z" name[203,204] value[206,231]
    childNodes[8]: Text[234,239] value="\n    "
    childNodes[9]: Element[239,276] name="path" selfClosing name[240,244] content[276,276] startTag[239,276]
      attributes: Attribute[245,274] name="d" value="M-90 10 h 80 v 80 h -80 z" name[245,246] value[248,273]
    childNodes[10]: Text[276,277] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg height="1000" width="1000" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10 h 80 v 80 h -80 z"/>
    <path d="M10 -90 h 80 v 80 h -80 z"/>
    <path d="M110 10 h 80 v 80 h -80 z"/>
    <path d="M10 110 h 80 v 80 h -80 z"/>
    <path d="M-90 10 h 80 v 80 h -80 z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="1000" width="1000" xmlns="http://www.w3.org/2000/svg"><path d="M10 10H90V90H10"/><path d="M10-90h80v80h-80"/><path d="M110 10h80v80h-80"/><path d="M10 110h80v80h-80"/><path d="M-90 10h80v80h-80"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
