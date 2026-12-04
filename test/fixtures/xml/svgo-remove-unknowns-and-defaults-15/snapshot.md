## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" attr[65,76|78,106|77,78|106,107]" open[0,108|1,4] text[108,111] attr[117,118|120,122|119,120|122,123]" attr[124,125|127,129|126,127|129,130]" open[111,131|112,116] text[131,138] attr[141,151|153,154|152,153|154,155]" open[138,156|139,140] open[156,163|157,162] text[163,180] close[180,188|182,187] close[188,192|190,191] text[192,207] close[207,214|209,213] text[214,215] close[215,221|217,220] text[221,222] end=222
```

## parses: tree

```
Document[0,222]
  childNodes: Element[0,221] name="svg" name[1,4] content[108,215] startTag[0,108] endTag[215,221]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    attributes[3]: Attribute[65,107] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[65,76] value[78,106]
    childNodes[0]: Text[108,111] value="\n  "
    childNodes[1]: Element[111,214] name="text" name[112,116] content[131,207] startTag[111,131] endTag[207,214]
      attributes[0]: Attribute[117,123] name="x" value="50" name[117,118] value[120,122]
      attributes[1]: Attribute[124,130] name="y" value="50" name[124,125] value[127,129]
      childNodes[0]: Text[131,138] value="\n    A "
      childNodes[1]: Element[138,192] name="a" name[139,140] content[156,188] startTag[138,156] endTag[188,192]
        attributes: Attribute[141,155] name="xlink:href" value="#" name[141,151] value[153,154]
        childNodes: Element[156,188] name="tspan" name[157,162] content[163,180] startTag[156,163] endTag[180,188]
          childNodes: Text[163,180] value="link around tspan"
      childNodes[2]: Text[192,207] value=" for testing\n  "
    childNodes[2]: Text[214,215] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <text x="50" y="50">
    A <a xlink:href="#"><tspan>link around tspan</tspan></a> for testing
  </text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="360" width="480" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><text x="50" y="50">
    A <a xlink:href="#"><tspan>link around tspan</tspan></a> for testing
  </text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
