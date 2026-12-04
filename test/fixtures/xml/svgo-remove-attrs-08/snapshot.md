## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[53,57|59,62|58,59|62,63]" attr[64,70|72,76|71,72|76,77]" attr[78,85|87,90|86,87|90,91]" attr[92,94|96,98|95,96|98,99]" attr[100,102|104,106|103,104|106,107]" attr[108,109|111,113|110,111|113,114]" open[45,116|46,52|114,115]/ text[116,121] attr[127,131|133,136|132,133|136,137]" attr[138,144|146,150|145,146|150,151]" attr[152,159|161,162|160,161|162,163]" attr[164,165|167,171|166,167|171,172]" open[121,174|122,126|172,173]/ text[174,175] close[175,181|177,180] text[181,182] end=182
```

## parses: tree

```
Document[0,182]
  childNodes: Element[0,181] name="svg" name[1,4] content[40,175] startTag[0,40] endTag[175,181]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,116] name="circle" selfClosing name[46,52] content[116,116] startTag[45,116]
      attributes[0]: Attribute[53,63] name="fill" value="red" name[53,57] value[59,62]
      attributes[1]: Attribute[64,77] name="stroke" value="blue" name[64,70] value[72,76]
      attributes[2]: Attribute[78,91] name="opacity" value="0.5" name[78,85] value[87,90]
      attributes[3]: Attribute[92,99] name="cx" value="60" name[92,94] value[96,98]
      attributes[4]: Attribute[100,107] name="cy" value="60" name[100,102] value[104,106]
      attributes[5]: Attribute[108,114] name="r" value="50" name[108,109] value[111,113]
    childNodes[2]: Text[116,121] value="\n    "
    childNodes[3]: Element[121,174] name="path" selfClosing name[122,126] content[174,174] startTag[121,174]
      attributes[0]: Attribute[127,137] name="fill" value="red" name[127,131] value[133,136]
      attributes[1]: Attribute[138,151] name="stroke" value="blue" name[138,144] value[146,150]
      attributes[2]: Attribute[152,163] name="opacity" value="1" name[152,159] value[161,162]
      attributes[3]: Attribute[164,172] name="d" value="M0 0" name[164,165] value[167,171]
    childNodes[4]: Text[174,175] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle fill="red" stroke="blue" opacity="0.5" cx="60" cy="60" r="50"/>
    <path fill="red" stroke="blue" opacity="1" d="M0 0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle fill="red" stroke="blue" cx="60" cy="60" opacity=".5" r="50"/><path fill="red" stroke="blue" d="M0 0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
