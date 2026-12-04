## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,93] comment[93,143|102,140|93,102]<![CDATA[ text[143,148] close[148,156|150,155] text[156,161] attr[167,172|174,177|173,174|177,178]" attr[179,185|187,190|186,187|190,191]" attr[192,197|199,202|198,199|202,203]" open[161,205|162,166|203,204]/ text[205,206] close[206,212|208,211] text[212,213] end=213
```

## parses: tree

```
Document[0,213]
  childNodes: Element[0,212] name="svg" name[1,4] content[72,206] startTag[0,72] endTag[206,212]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,156] name="style" name[78,83] content[84,148] startTag[77,84] endTag[148,156]
      childNodes: Text[84,148] value="\n        \n            .st0{fill:blue;}\n        \n    "
    childNodes[2]: Text[156,161] value="\n    "
    childNodes[3]: Element[161,205] name="rect" selfClosing name[162,166] content[205,205] startTag[161,205]
      attributes[0]: Attribute[167,178] name="width" value="100" name[167,172] value[174,177]
      attributes[1]: Attribute[179,191] name="height" value="100" name[179,185] value[187,190]
      attributes[2]: Attribute[192,203] name="class" value="st0" name[192,197] value[199,202]
    childNodes[4]: Text[205,206] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        
            .st0{fill:blue;}
        
    </style>
    <rect width="100" height="100" class="st0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0{fill:blue}</style><rect class="st0" height="100" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
