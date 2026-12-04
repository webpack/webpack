## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] attr[83,84|86,87|85,86|87,88]" attr[89,90|92,93|91,92|93,94]" attr[95,100|102,105|101,102|105,106]" attr[107,113|115,118|114,115|118,119]" attr[120,124|126,133|125,126|133,134]" attr[135,141|143,150|142,143|150,151]" open[77,153|78,82|151,152]/ text[153,154] close[154,160|156,159] text[160,161] end=161
```

## parses: tree

```
Document[0,161]
  childNodes: Element[0,160] name="svg" name[1,4] content[72,154] startTag[0,72] endTag[154,160]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,153] name="rect" selfClosing name[78,82] content[153,153] startTag[77,153]
      attributes[0]: Attribute[83,88] name="x" value="0" name[83,84] value[86,87]
      attributes[1]: Attribute[89,94] name="y" value="0" name[89,90] value[92,93]
      attributes[2]: Attribute[95,106] name="width" value="100" name[95,100] value[102,105]
      attributes[3]: Attribute[107,119] name="height" value="100" name[107,113] value[115,118]
      attributes[4]: Attribute[120,134] name="fill" value="#00ff00" name[120,124] value[126,133]
      attributes[5]: Attribute[135,151] name="stroke" value="#00ff00" name[135,141] value[143,150]
    childNodes[2]: Text[153,154] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect x="0" y="0" width="100" height="100" fill="#00ff00" stroke="#00ff00"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect fill="#0f0" height="100" stroke="#0f0" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
