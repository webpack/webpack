## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,55|46,47|55,56]" attr[57,63|65,69|64,65|69,70]" attr[71,78|80,99|79,80|99,100]" open[0,101|1,4] text[101,104] open[104,111|105,110] text[111,208] close[208,216|210,215] text[216,219] attr[222,231|233,258|232,233|258,259]" open[219,260|220,221] text[260,265] attr[271,272|274,296|273,274|296,297]" attr[298,303|305,318|304,305|318,319]" open[265,321|266,270|319,320]/ text[321,324] close[324,328|326,327] text[328,329] close[329,335|331,334] text[335,336] end=336
```

## parses: tree

```
Document[0,336]
  childNodes: Element[0,335] name="svg" name[1,4] content[101,329] startTag[0,101] endTag[329,335]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,56] name="width" value="1570.062" name[40,45] value[47,55]
    attributes[2]: Attribute[57,70] name="height" value="2730" name[57,63] value[65,69]
    attributes[3]: Attribute[71,100] name="viewBox" value="0 0 415.412 722.312" name[71,78] value[80,99]
    childNodes[0]: Text[101,104] value="\n  "
    childNodes[1]: Element[104,216] name="style" name[105,110] content[111,208] startTag[104,111] endTag[208,216]
      childNodes: Text[111,208] value="\n    .segment.minor {\n      stroke-width: 1.5;\n    }\n    .minor {\n      stroke: #15c6aa;\n    }\n  "
    childNodes[2]: Text[216,219] value="\n  "
    childNodes[3]: Element[219,328] name="g" name[220,221] content[260,324] startTag[219,260] endTag[324,328]
      attributes: Attribute[222,259] name="transform" value="translate(200.662 362.87)" name[222,231] value[233,258]
      childNodes[0]: Text[260,265] value="\n    "
      childNodes[1]: Element[265,321] name="path" selfClosing name[266,270] content[321,321] startTag[265,321]
        attributes[0]: Attribute[271,297] name="d" value="M163.502-303.979h3.762" name[271,272] value[274,296]
        attributes[1]: Attribute[298,319] name="class" value="segment minor" name[298,303] value[305,318]
      childNodes[2]: Text[321,324] value="\n  "
    childNodes[4]: Text[328,329] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1570.062" height="2730" viewBox="0 0 415.412 722.312">
  <style>
    .segment.minor {
      stroke-width: 1.5;
    }
    .minor {
      stroke: #15c6aa;
    }
  </style>
  <g transform="translate(200.662 362.87)">
    <path d="M163.502-303.979h3.762" class="segment minor"/>
  </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="2730" viewBox="0 0 415.412 722.312" width="1570.062" xmlns="http://www.w3.org/2000/svg"><style>.segment.minor{stroke-width:1.5}.minor{stroke:#15c6aa}</style><g transform="translate(200.662 362.87)"><path class="segment minor" d="M163.502-303.979h3.762"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
