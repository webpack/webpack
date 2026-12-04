## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,146] close[146,154|148,153] text[154,159] attr[165,170|172,175|171,172|175,176]" attr[177,183|185,188|184,185|188,189]" attr[190,195|197,200|196,197|200,201]" open[159,203|160,164|201,202]/ text[203,204] close[204,210|206,209] text[210,211] end=211
```

## parses: tree

```
Document[0,211]
  childNodes: Element[0,210] name="svg" name[1,4] content[72,204] startTag[0,72] endTag[204,210]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,154] name="style" name[78,83] content[84,146] startTag[77,84] endTag[146,154]
      childNodes: Text[84,146] value="\n        .st0{fill:blue;}\n        .st0:hover{stroke:red;}\n    "
    childNodes[2]: Text[154,159] value="\n    "
    childNodes[3]: Element[159,203] name="rect" selfClosing name[160,164] content[203,203] startTag[159,203]
      attributes[0]: Attribute[165,176] name="width" value="100" name[165,170] value[172,175]
      attributes[1]: Attribute[177,189] name="height" value="100" name[177,183] value[185,188]
      attributes[2]: Attribute[190,201] name="class" value="st0" name[190,195] value[197,200]
    childNodes[4]: Text[203,204] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0{fill:blue;}
        .st0:hover{stroke:red;}
    </style>
    <rect width="100" height="100" class="st0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0{fill:blue}.st0:hover{stroke:red}</style><rect class="st0" height="100" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
