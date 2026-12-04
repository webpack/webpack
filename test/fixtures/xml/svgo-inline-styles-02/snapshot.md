## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,114] close[114,122|116,121] text[122,127] attr[133,138|140,143|139,140|143,144]" attr[145,151|153,156|152,153|156,157]" attr[158,163|165,168|164,165|168,169]" open[127,171|128,132|169,170]/ text[171,172] close[172,178|174,177] text[178,179] end=179
```

## parses: tree

```
Document[0,179]
  childNodes: Element[0,178] name="svg" name[1,4] content[72,172] startTag[0,72] endTag[172,178]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,122] name="style" name[78,83] content[84,114] startTag[77,84] endTag[114,122]
      childNodes: Text[84,114] value="\n        .st0{fill:blue;}\n    "
    childNodes[2]: Text[122,127] value="\n    "
    childNodes[3]: Element[127,171] name="rect" selfClosing name[128,132] content[171,171] startTag[127,171]
      attributes[0]: Attribute[133,144] name="width" value="100" name[133,138] value[140,143]
      attributes[1]: Attribute[145,157] name="height" value="100" name[145,151] value[153,156]
      attributes[2]: Attribute[158,169] name="class" value="st0" name[158,163] value[165,168]
    childNodes[4]: Text[171,172] value="\n"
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
