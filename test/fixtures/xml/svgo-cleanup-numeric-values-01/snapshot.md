## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,88|48,49|88,89]" attr[90,95|97,106|96,97|106,107]" attr[108,114|116,120|115,116|120,121]" attr[122,123|125,130|124,125|130,131]" attr[132,133|135,141|134,135|141,142]" open[0,143|1,4] text[143,148] attr[154,159|161,164|160,161|164,165]" attr[166,172|174,178|173,174|178,179]" open[148,181|149,153|179,180]/ text[181,182] close[182,188|184,187] text[188,189] end=189
```

## parses: tree

```
Document[0,189]
  childNodes: Element[0,188] name="svg" name[1,4] content[143,182] startTag[0,143] endTag[182,188]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,89] name="viewBox" value="20.000001 -19.99999 17.123456 70.708090" name[40,47] value[49,88]
    attributes[2]: Attribute[90,107] name="width" value="50.12356%" name[90,95] value[97,106]
    attributes[3]: Attribute[108,121] name="height" value="20px" name[108,114] value[116,120]
    attributes[4]: Attribute[122,131] name="x" value=".2655" name[122,123] value[125,130]
    attributes[5]: Attribute[132,142] name="y" value="-.2346" name[132,133] value[135,141]
    childNodes[0]: Text[143,148] value="\n    "
    childNodes[1]: Element[148,181] name="rect" selfClosing name[149,153] content[181,181] startTag[148,181]
      attributes[0]: Attribute[154,165] name="width" value="1in" name[154,159] value[161,164]
      attributes[1]: Attribute[166,179] name="height" value="12pt" name[166,172] value[174,178]
    childNodes[2]: Text[181,182] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="20.000001 -19.99999 17.123456 70.708090" width="50.12356%" height="20px" x=".2655" y="-.2346">
    <rect width="1in" height="12pt"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="20" width="50.12356%" viewBox="20.000001 -19.99999 17.123456 70.70809" x=".2655" xmlns="http://www.w3.org/2000/svg" y="-.2346"><rect height="12pt" width="1in"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
