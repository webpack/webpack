## tokenizes: tokens

```
attr[5,8|10,13|9,10|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,56|58,60|57,58|60,61]" attr[62,65|67,71|66,67|71,72]" attr[73,78|80,82|79,80|82,83]" attr[84,89|91,96|90,91|96,97]" open[0,98|1,4] text[98,103] attr[109,110|112,113|111,112|113,114]" attr[115,116|118,119|117,118|119,120]" attr[121,126|128,131|127,128|131,132]" attr[133,139|141,144|140,141|144,145]" attr[146,158|160,161|159,160|161,162]" attr[163,178|180,185|179,180|185,186]" attr[187,191|193,196|192,193|196,197]" attr[198,204|206,212|205,206|212,213]" attr[214,219|221,247|220,221|247,248]" open[103,250|104,108|248,249]/ text[250,260] close[260,266|262,265] text[266,267] end=267
```

## parses: tree

```
Document[0,267]
  childNodes: Element[0,266] name="svg" name[1,4] content[98,260] startTag[0,98] endTag[260,266]
    attributes[0]: Attribute[5,14] name="foo" value="bar" name[5,8] value[10,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,61] name="height" value="10" name[50,56] value[58,60]
    attributes[3]: Attribute[62,72] name="baz" value="quux" name[62,65] value[67,71]
    attributes[4]: Attribute[73,83] name="width" value="10" name[73,78] value[80,82]
    attributes[5]: Attribute[84,97] name="hello" value="world" name[84,89] value[91,96]
    childNodes[0]: Text[98,103] value="\n    "
    childNodes[1]: Element[103,250] name="rect" selfClosing name[104,108] content[250,250] startTag[103,250]
      attributes[0]: Attribute[109,114] name="x" value="0" name[109,110] value[112,113]
      attributes[1]: Attribute[115,120] name="y" value="0" name[115,116] value[118,119]
      attributes[2]: Attribute[121,132] name="width" value="100" name[121,126] value[128,131]
      attributes[3]: Attribute[133,145] name="height" value="100" name[133,139] value[141,144]
      attributes[4]: Attribute[146,162] name="stroke-width" value="1" name[146,158] value[160,161]
      attributes[5]: Attribute[163,186] name="stroke-linejoin" value="round" name[163,178] value[180,185]
      attributes[6]: Attribute[187,197] name="fill" value="red" name[187,191] value[193,196]
      attributes[7]: Attribute[198,213] name="stroke" value="orange" name[198,204] value[206,212]
      attributes[8]: Attribute[214,248] name="xmlns" value="http://www.w3.org/2000/svg" name[214,219] value[221,247]
    childNodes[2]: Text[250,260] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg foo="bar" xmlns="http://www.w3.org/2000/svg" height="10" baz="quux" width="10" hello="world">
    <rect x="0" y="0" width="100" height="100" stroke-width="1" stroke-linejoin="round" fill="red" stroke="orange" xmlns="http://www.w3.org/2000/svg"/>
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="10" width="10" xmlns="http://www.w3.org/2000/svg" baz="quux" foo="bar" hello="world"><rect height="100" width="100" xmlns="http://www.w3.org/2000/svg" fill="red" stroke="orange" stroke-linejoin="round"/>
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
