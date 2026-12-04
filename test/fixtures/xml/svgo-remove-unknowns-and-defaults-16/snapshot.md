## tokenizes: tokens

```
comment[0,37|2,35|0,2]<? text[37,38] attr[43,48|50,52|49,50|52,53]" attr[54,60|62,64|61,62|64,65]" attr[66,71|73,99|72,73|99,100]" open[38,101|39,42] text[101,104] attr[110,111|113,114|112,113|114,115]" attr[116,117|119,121|118,119|121,122]" open[104,123|105,109] text[123,126] close[126,133|128,132] text[133,134] close[134,140|136,139] text[140,141] end=141
```

## parses: tree

```
Document[0,141]
  childNodes[0]: ProcessingInstruction[0,37] name="xml" value="version=\"1.0\" standalone=\"no\""
  childNodes[1]: Element[38,140] name="svg" name[39,42] content[101,134] startTag[38,101] endTag[134,140]
    attributes[0]: Attribute[43,53] name="width" value="64" name[43,48] value[50,52]
    attributes[1]: Attribute[54,65] name="height" value="18" name[54,60] value[62,64]
    attributes[2]: Attribute[66,100] name="xmlns" value="http://www.w3.org/2000/svg" name[66,71] value[73,99]
    childNodes[0]: Text[101,104] value="\n  "
    childNodes[1]: Element[104,133] name="text" name[105,109] content[123,126] startTag[104,123] endTag[126,133]
      attributes[0]: Attribute[110,115] name="x" value="4" name[110,111] value[113,114]
      attributes[1]: Attribute[116,122] name="y" value="18" name[116,117] value[119,121]
      childNodes: Text[123,126] value="uwu"
    childNodes[2]: Text[133,134] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="64" height="18" xmlns="http://www.w3.org/2000/svg">
  <text x="4" y="18">uwu</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="18" width="64" xmlns="http://www.w3.org/2000/svg"><text x="4" y="18">uwu</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
