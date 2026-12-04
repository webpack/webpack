## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,193] close[193,201|195,200] text[201,206] attr[212,217|219,222|218,219|222,223]" attr[224,230|232,235|231,232|235,236]" attr[237,242|244,247|243,244|247,248]" attr[249,254|256,336|255,256|336,337]" open[206,339|207,211|337,338]/ text[339,340] close[340,346|342,345] text[346,347] end=347
```

## parses: tree

```
Document[0,347]
  childNodes: Element[0,346] name="svg" name[1,4] content[72,340] startTag[0,72] endTag[340,346]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,201] name="style" name[78,83] content[84,193] startTag[77,84] endTag[193,201]
      childNodes: Text[84,193] value="\n        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }\n    "
    childNodes[2]: Text[201,206] value="\n    "
    childNodes[3]: Element[206,339] name="rect" selfClosing name[207,211] content[339,339] startTag[206,339]
      attributes[0]: Attribute[212,223] name="width" value="100" name[212,217] value[219,222]
      attributes[1]: Attribute[224,236] name="height" value="100" name[224,230] value[232,235]
      attributes[2]: Attribute[237,248] name="class" value="st0" name[237,242] value[244,247]
      attributes[3]: Attribute[249,337] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[249,254] value[256,336]
    childNodes[4]: Text[339,340] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0{fill:red;padding:1em}</style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
