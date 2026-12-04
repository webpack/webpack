## tokenizes: tokens

```
attr[5,18|20,24|19,20|24,25]" attr[26,30|32,32|31,32|32,33]" attr[34,35|37,37|36,37|37,38]" attr[39,50|52,52|51,52|52,53]" attr[54,67|69,73|68,69|73,74]" attr[75,80|82,82|81,82|82,83]" attr[84,85|87,87|86,87|87,88]" open[0,89|1,4] text[89,92] attr[98,107|109,109|108,109|109,110]" attr[111,120|122,122|121,122|122,123]" attr[124,133|135,135|134,135|135,136]" attr[137,146|148,148|147,148|148,149]" open[92,152|93,97|150,151]/ text[152,153] close[153,159|155,158] text[159,160] end=160
```

## parses: tree

```
Document[0,160]
  childNodes: Element[0,159] name="svg" name[1,4] content[89,153] startTag[0,89] endTag[153,159]
    attributes[0]: Attribute[5,25] name="xmlns:editor2" value="link" name[5,18] value[20,24]
    attributes[1]: Attribute[26,33] name="fill" name[26,30] value[32,32]
    attributes[2]: Attribute[34,38] name="b" name[34,35] value[37,37]
    attributes[3]: Attribute[39,53] name="xmlns:xlink" name[39,50] value[52,52]
    attributes[4]: Attribute[54,74] name="xmlns:editor1" value="link" name[54,67] value[69,73]
    attributes[5]: Attribute[75,83] name="xmlns" name[75,80] value[82,82]
    attributes[6]: Attribute[84,88] name="d" name[84,85] value[87,87]
    childNodes[0]: Text[89,92] value="\n  "
    childNodes[1]: Element[92,152] name="rect" selfClosing name[93,97] content[152,152] startTag[92,152]
      attributes[0]: Attribute[98,110] name="editor2:b" name[98,107] value[109,109]
      attributes[1]: Attribute[111,123] name="editor1:b" name[111,120] value[122,122]
      attributes[2]: Attribute[124,136] name="editor2:a" name[124,133] value[135,135]
      attributes[3]: Attribute[137,149] name="editor1:a" name[137,146] value[148,148]
    childNodes[2]: Text[152,153] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns:editor2="link" fill="" b="" xmlns:xlink="" xmlns:editor1="link" xmlns="" d="">
  <rect editor2:b="" editor1:b="" editor2:a="" editor1:a=""/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg b="" d="" fill="" xmlns="" xmlns:editor1="link" xmlns:editor2="link" xmlns:xlink="">
  <rect editor1:a="" editor1:b="" editor2:a="" editor2:b=""/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
