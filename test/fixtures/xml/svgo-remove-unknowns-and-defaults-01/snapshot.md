## tokenizes: tokens

```
attr[5,12|14,17|13,14|17,18]" attr[19,24|26,52|25,26|52,53]" attr[54,64|66,73|65,66|73,74]" attr[75,79|81,84|80,81|84,85]" attr[86,87|89,90|88,89|90,91]" attr[92,93|95,97|94,95|97,98]" attr[99,108|110,113|109,110|113,114]" attr[115,124|126,134|125,126|134,135]" open[0,136|1,4] text[136,141] attr[147,151|153,157|152,153|157,158]" open[141,160|142,146|158,159]/ text[160,165] attr[171,175|177,181|176,177|181,182]" attr[183,185|187,197|186,187|197,198]" open[165,200|166,170|198,199]/ text[200,201] close[201,207|203,206] text[207,208] end=208
```

## parses: tree

```
Document[0,208]
  childNodes: Element[0,207] name="svg" name[1,4] content[136,201] startTag[0,136] endTag[201,207]
    attributes[0]: Attribute[5,18] name="version" value="1.1" name[5,12] value[14,17]
    attributes[1]: Attribute[19,53] name="xmlns" value="http://www.w3.org/2000/svg" name[19,24] value[26,52]
    attributes[2]: Attribute[54,74] name="xmlns:test" value="http://" name[54,64] value[66,73]
    attributes[3]: Attribute[75,85] name="attr" value="val" name[75,79] value[81,84]
    attributes[4]: Attribute[86,91] name="x" value="0" name[86,87] value[89,90]
    attributes[5]: Attribute[92,98] name="y" value="10" name[92,93] value[95,97]
    attributes[6]: Attribute[99,114] name="test:attr" value="val" name[99,108] value[110,113]
    attributes[7]: Attribute[115,135] name="xml:space" value="preserve" name[115,124] value[126,134]
    childNodes[0]: Text[136,141] value="\n    "
    childNodes[1]: Element[141,160] name="rect" selfClosing name[142,146] content[160,160] startTag[141,160]
      attributes: Attribute[147,158] name="fill" value="#000" name[147,151] value[153,157]
    childNodes[2]: Text[160,165] value="\n    "
    childNodes[3]: Element[165,200] name="rect" selfClosing name[166,170] content[200,200] startTag[165,200]
      attributes[0]: Attribute[171,182] name="fill" value="#000" name[171,175] value[177,181]
      attributes[1]: Attribute[183,198] name="id" value="black-rect" name[183,185] value[187,197]
    childNodes[4]: Text[200,201] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:test="http://" attr="val" x="0" y="10" test:attr="val" xml:space="preserve">
    <rect fill="#000"/>
    <rect fill="#000" id="black-rect"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg attr="val" test:attr="val" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:test="http://" y="10"><rect/><rect fill="#000" id="black-rect"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
