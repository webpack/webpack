## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,55|46,47|55,56]" attr[57,63|65,69|64,65|69,70]" attr[71,78|80,99|79,80|99,100]" open[0,101|1,4] text[101,104] open[104,111|105,110] text[111,189] close[189,197|191,196] text[197,200] attr[203,212|214,239|213,214|239,240]" open[200,241|201,202] text[241,246] attr[252,253|255,277|254,255|277,278]" attr[279,284|286,299|285,286|299,300]" open[246,302|247,251|300,301]/ text[302,305] close[305,309|307,308] text[309,310] close[310,316|312,315] text[316,317] end=317
```

## parses: tree

```
Document[0,317]
  childNodes: Element[0,316] name="svg" name[1,4] content[101,310] startTag[0,101] endTag[310,316]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,56] name="width" value="1570.062" name[40,45] value[47,55]
    attributes[2]: Attribute[57,70] name="height" value="2730" name[57,63] value[65,69]
    attributes[3]: Attribute[71,100] name="viewBox" value="0 0 415.412 722.312" name[71,78] value[80,99]
    childNodes[0]: Text[101,104] value="\n  "
    childNodes[1]: Element[104,197] name="style" name[105,110] content[111,189] startTag[104,111] endTag[189,197]
      childNodes: Text[111,189] value="\n    .segment.minor {\n      stroke-width: 1.5;\n      stroke: #15c6aa;\n    }\n  "
    childNodes[2]: Text[197,200] value="\n  "
    childNodes[3]: Element[200,309] name="g" name[201,202] content[241,305] startTag[200,241] endTag[305,309]
      attributes: Attribute[203,240] name="transform" value="translate(200.662 362.87)" name[203,212] value[214,239]
      childNodes[0]: Text[241,246] value="\n    "
      childNodes[1]: Element[246,302] name="path" selfClosing name[247,251] content[302,302] startTag[246,302]
        attributes[0]: Attribute[252,278] name="d" value="M163.502-303.979h3.762" name[252,253] value[255,277]
        attributes[1]: Attribute[279,300] name="class" value="segment minor" name[279,284] value[286,299]
      childNodes[2]: Text[302,305] value="\n  "
    childNodes[4]: Text[309,310] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1570.062" height="2730" viewBox="0 0 415.412 722.312">
  <style>
    .segment.minor {
      stroke-width: 1.5;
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
<svg height="2730" viewBox="0 0 415.412 722.312" width="1570.062" xmlns="http://www.w3.org/2000/svg"><style>.segment.minor{stroke-width:1.5;stroke:#15c6aa}</style><g transform="translate(200.662 362.87)"><path class="segment minor" d="M163.502-303.979h3.762"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
