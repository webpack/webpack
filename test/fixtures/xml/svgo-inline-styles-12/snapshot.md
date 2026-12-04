## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,121] close[121,129|123,128] text[129,134] attr[140,145|147,150|146,147|150,151]" attr[152,158|160,163|159,160|163,164]" attr[165,170|172,175|171,172|175,176]" open[134,178|135,139|176,177]/ text[178,179] close[179,185|181,184] text[185,186] end=186
```

## parses: tree

```
Document[0,186]
  childNodes: Element[0,185] name="svg" name[1,4] content[72,179] startTag[0,72] endTag[179,185]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,129] name="style" name[78,83] content[84,121] startTag[77,84] endTag[121,129]
      childNodes: Text[84,121] value="\n        .st0:hover{stroke:red;}\n    "
    childNodes[2]: Text[129,134] value="\n    "
    childNodes[3]: Element[134,178] name="rect" selfClosing name[135,139] content[178,178] startTag[134,178]
      attributes[0]: Attribute[140,151] name="width" value="100" name[140,145] value[147,150]
      attributes[1]: Attribute[152,164] name="height" value="100" name[152,158] value[160,163]
      attributes[2]: Attribute[165,176] name="class" value="st0" name[165,170] value[172,175]
    childNodes[4]: Text[178,179] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0:hover{stroke:red;}
    </style>
    <rect width="100" height="100" class="st0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0:hover{stroke:red}</style><rect class="st0" height="100" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
