## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[72,76|78,86|77,78|86,87]" open[65,88|66,71] text[88,127] close[127,135|129,134] text[135,138] attr[144,149|151,152|150,151|152,153]" attr[154,155|157,213|156,157|213,214]" attr[215,219|221,228|220,221|228,229]" attr[230,239|241,264|240,241|264,265]" open[138,267|139,143|265,266]/ text[267,268] close[268,274|270,273] text[274,275] end=275
```

## parses: tree

```
Document[0,275]
  childNodes: Element[0,274] name="svg" name[1,4] content[62,268] startTag[0,62] endTag[268,274]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 269 349" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,135] name="style" name[66,71] content[88,127] startTag[65,88] endTag[127,135]
      attributes: Attribute[72,87] name="type" value="text/css" name[72,76] value[78,86]
      childNodes: Text[88,127] value="\n    .a {\n      fill: #059669;\n    }\n  "
    childNodes[2]: Text[135,138] value="\n  "
    childNodes[3]: Element[138,267] name="path" selfClosing name[139,143] content[267,267] startTag[138,267]
      attributes[0]: Attribute[144,153] name="class" value="a" name[144,149] value[151,152]
      attributes[1]: Attribute[154,214] name="d" value="M191.5,324.1V355l9.6-31.6A77.49,77.49,0,0,1,191.5,324.1Z" name[154,155] value[157,213]
      attributes[2]: Attribute[215,229] name="fill" value="#059669" name[215,219] value[221,228]
      attributes[3]: Attribute[230,265] name="transform" value="translate(-57.17 -13.4)" name[230,239] value[241,264]
    childNodes[4]: Text[267,268] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 269 349">
  <style type="text/css">
    .a {
      fill: #059669;
    }
  </style>
  <path class="a" d="M191.5,324.1V355l9.6-31.6A77.49,77.49,0,0,1,191.5,324.1Z" fill="#059669" transform="translate(-57.17 -13.4)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 269 349" xmlns="http://www.w3.org/2000/svg"><style type="text/css">.a{fill:#059669}</style><path class="a" d="M191.5 324.1V355l9.6-31.6a77.49 77.49 0 01-9.6.7z" fill="#059669" transform="translate(-57.17 -13.4)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
