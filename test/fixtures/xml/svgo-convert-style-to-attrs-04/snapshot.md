## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] attr[83,88|90,93|89,90|93,94]" attr[95,101|103,106|102,103|106,107]" attr[108,113|115,123|114,115|123,124]" attr[125,130|132,150|131,132|150,151]" open[77,153|78,82|151,152]/ text[153,154] close[154,160|156,159] text[160,161] end=161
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
      attributes[0]: Attribute[83,94] name="width" value="100" name[83,88] value[90,93]
      attributes[1]: Attribute[95,107] name="height" value="100" name[95,101] value[103,106]
      attributes[2]: Attribute[108,124] name="class" value="blue red" name[108,113] value[115,123]
      attributes[3]: Attribute[125,151] name="style" value="fill:red!important" name[125,130] value[132,150]
    childNodes[2]: Text[153,154] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect width="100" height="100" class="blue red" style="fill:red!important"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path class="blue red" d="M0 0h100v100H0z" fill="red"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
