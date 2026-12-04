## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,139] close[139,147|141,146] text[147,152] attr[158,163|165,168|164,165|168,169]" attr[170,176|178,181|177,178|181,182]" attr[183,188|190,197|189,190|197,198]" open[152,200|153,157|198,199]/ text[200,201] close[201,207|203,206] text[207,208] end=208
```

## parses: tree

```
Document[0,208]
  childNodes: Element[0,207] name="svg" name[1,4] content[72,201] startTag[0,72] endTag[201,207]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,147] name="style" name[78,83] content[84,139] startTag[77,84] endTag[139,147]
      childNodes: Text[84,139] value="\n        .st0{fill:blue;}\n        .st1{fill:red; }\n    "
    childNodes[2]: Text[147,152] value="\n    "
    childNodes[3]: Element[152,200] name="rect" selfClosing name[153,157] content[200,200] startTag[152,200]
      attributes[0]: Attribute[158,169] name="width" value="100" name[158,163] value[165,168]
      attributes[1]: Attribute[170,182] name="height" value="100" name[170,176] value[178,181]
      attributes[2]: Attribute[183,198] name="class" value="st0 st1" name[183,188] value[190,197]
    childNodes[4]: Text[200,201] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0{fill:blue;}
        .st1{fill:red; }
    </style>
    <rect width="100" height="100" class="st0 st1"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0{fill:blue}.st1{fill:red}</style><rect class="st0 st1" height="100" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
