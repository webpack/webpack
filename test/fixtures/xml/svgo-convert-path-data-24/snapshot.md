## tokenizes: tokens

```
attr[5,10|12,16|11,12|16,17]" attr[18,24|26,30|25,26|30,31]" open[0,32|1,4] text[32,35] attr[41,50|52,75|51,52|75,76]" attr[77,78|80,120|79,80|120,121]" open[35,123|36,40|121,122]/ text[123,126] attr[132,141|143,166|142,143|166,167]" attr[168,169|171,209|170,171|209,210]" open[126,212|127,131|210,211]/ text[212,213] close[213,219|215,218] text[219,220] end=220
```

## parses: tree

```
Document[0,220]
  childNodes: Element[0,219] name="svg" name[1,4] content[32,213] startTag[0,32] endTag[213,219]
    attributes[0]: Attribute[5,17] name="width" value="1200" name[5,10] value[12,16]
    attributes[1]: Attribute[18,31] name="height" value="1200" name[18,24] value[26,30]
    childNodes[0]: Text[32,35] value="\n  "
    childNodes[1]: Element[35,123] name="path" selfClosing name[36,40] content[123,123] startTag[35,123]
      attributes[0]: Attribute[41,76] name="transform" value="translate(100) scale(2)" name[41,50] value[52,75]
      attributes[1]: Attribute[77,121] name="d" value="m200 200 h-100 a100 100 0 1 0 100 -100 z" name[77,78] value[80,120]
    childNodes[2]: Text[123,126] value="\n  "
    childNodes[3]: Element[126,212] name="path" selfClosing name[127,131] content[212,212] startTag[126,212]
      attributes[0]: Attribute[132,167] name="transform" value="translate(100) scale(2)" name[132,141] value[143,166]
      attributes[1]: Attribute[168,210] name="d" value="M400 200 H300 A100 100 0 1 0 400 100 z" name[168,169] value[171,209]
    childNodes[4]: Text[212,213] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="1200" height="1200">
  <path transform="translate(100) scale(2)" d="m200 200 h-100 a100 100 0 1 0 100 -100 z"/>
  <path transform="translate(100) scale(2)" d="M400 200 H300 A100 100 0 1 0 400 100 z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="1200" width="1200">
  <path d="m200 200 h-100 a100 100 0 1 0 100 -100 z" transform="translate(100) scale(2)"/>
  <path d="M400 200 H300 A100 100 0 1 0 400 100 z" transform="translate(100) scale(2)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
