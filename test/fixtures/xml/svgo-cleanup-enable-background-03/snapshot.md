## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[68,70|72,86|71,72|86,87]" open[60,88|61,67] text[88,101] attr[111,113|115,116|114,115|116,117]" attr[118,120|122,124|121,122|124,125]" open[101,127|102,110|125,126]/ text[127,136] close[136,145|138,144] text[145,150] close[150,157|152,156] text[157,162] attr[168,173|175,178|174,175|178,179]" attr[180,186|188,190|187,188|190,191]" attr[192,209|211,225|210,211|225,226]" open[162,227|163,167] text[227,245] close[245,252|247,251] text[252,253] close[253,259|255,258] text[259,260] end=260
```

## parses: tree

```
Document[0,260]
  childNodes: Element[0,259] name="svg" name[1,4] content[40,253] startTag[0,40] endTag[253,259]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,157] name="defs" name[46,50] content[51,150] startTag[45,51] endTag[150,157]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,145] name="filter" name[61,67] content[88,136] startTag[60,88] endTag[136,145]
        attributes: Attribute[68,87] name="id" value="ShiftBGAndBlur" name[68,70] value[72,86]
        childNodes[0]: Text[88,101] value="\n            "
        childNodes[1]: Element[101,127] name="feOffset" selfClosing name[102,110] content[127,127] startTag[101,127]
          attributes[0]: Attribute[111,117] name="dx" value="0" name[111,113] value[115,116]
          attributes[1]: Attribute[118,125] name="dy" value="75" name[118,120] value[122,124]
        childNodes[2]: Text[127,136] value="\n        "
      childNodes[2]: Text[145,150] value="\n    "
    childNodes[2]: Text[157,162] value="\n    "
    childNodes[3]: Element[162,252] name="mask" name[163,167] content[227,245] startTag[162,227] endTag[245,252]
      attributes[0]: Attribute[168,179] name="width" value="100" name[168,173] value[175,178]
      attributes[1]: Attribute[180,191] name="height" value="50" name[180,186] value[188,190]
      attributes[2]: Attribute[192,226] name="enable-background" value="new 0 0 100 50" name[192,209] value[211,225]
      childNodes: Text[227,245] value="\n        test\n    "
    childNodes[4]: Text[252,253] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <filter id="ShiftBGAndBlur">
            <feOffset dx="0" dy="75"/>
        </filter>
    </defs>
    <mask width="100" height="50" enable-background="new 0 0 100 50">
        test
    </mask>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><filter id="ShiftBGAndBlur"><feOffset dx="0" dy="75"/></filter><mask enable-background="new" height="50" width="100">
        test
    </mask></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
