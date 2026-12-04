## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] attr[83,85|87,93|86,87|93,94]" attr[95,96|98,99|97,98|99,100]" attr[101,102|104,105|103,104|105,106]" attr[107,112|114,117|113,114|117,118]" attr[119,125|127,130|126,127|130,131]" attr[132,136|138,145|137,138|145,146]" attr[147,153|155,162|154,155|162,163]" open[77,165|78,82|163,164]/ text[165,166] close[166,172|168,171] text[172,173] end=173
```

## parses: tree

```
Document[0,173]
  childNodes: Element[0,172] name="svg" name[1,4] content[72,166] startTag[0,72] endTag[166,172]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,165] name="rect" selfClosing name[78,82] content[165,165] startTag[77,165]
      attributes[0]: Attribute[83,94] name="id" value="remove" name[83,85] value[87,93]
      attributes[1]: Attribute[95,100] name="x" value="0" name[95,96] value[98,99]
      attributes[2]: Attribute[101,106] name="y" value="0" name[101,102] value[104,105]
      attributes[3]: Attribute[107,118] name="width" value="100" name[107,112] value[114,117]
      attributes[4]: Attribute[119,131] name="height" value="100" name[119,125] value[127,130]
      attributes[5]: Attribute[132,146] name="fill" value="#00ff00" name[132,136] value[138,145]
      attributes[6]: Attribute[147,163] name="stroke" value="#00ff00" name[147,153] value[155,162]
    childNodes[2]: Text[165,166] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect id="remove" x="0" y="0" width="100" height="100" fill="#00ff00" stroke="#00ff00"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect id="remove" fill="#0f0" height="100" stroke="#0f0" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
