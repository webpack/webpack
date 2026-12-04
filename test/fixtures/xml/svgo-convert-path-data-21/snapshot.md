## tokenizes: tokens

```
attr[5,12|14,26|13,14|26,27]" attr[28,33|35,61|34,35|61,62]" open[0,63|1,4] text[63,68] attr[74,75|77,117|76,77|117,118]" attr[119,123|125,128|124,125|128,129]" attr[130,136|138,142|137,138|142,143]" attr[144,156|158,159|157,158|159,160]" open[68,163|69,73|161,162]/ text[163,164] close[164,170|166,169] text[170,171] end=171
```

## parses: tree

```
Document[0,171]
  childNodes: Element[0,170] name="svg" name[1,4] content[63,164] startTag[0,63] endTag[164,170]
    attributes[0]: Attribute[5,27] name="viewBox" value="0 0 1200 400" name[5,12] value[14,26]
    attributes[1]: Attribute[28,62] name="xmlns" value="http://www.w3.org/2000/svg" name[28,33] value[35,61]
    childNodes[0]: Text[63,68] value="\n    "
    childNodes[1]: Element[68,163] name="path" selfClosing name[69,73] content[163,163] startTag[68,163]
      attributes[0]: Attribute[74,118] name="d" value="M300 200 h-150 a150 150 0 1 0 150 -150 z" name[74,75] value[77,117]
      attributes[1]: Attribute[119,129] name="fill" value="red" name[119,123] value[125,128]
      attributes[2]: Attribute[130,143] name="stroke" value="blue" name[130,136] value[138,142]
      attributes[3]: Attribute[144,160] name="stroke-width" value="5" name[144,156] value[158,159]
    childNodes[2]: Text[163,164] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg">
    <path d="M300 200 h-150 a150 150 0 1 0 150 -150 z" fill="red" stroke="blue" stroke-width="5"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg"><path d="M300 200h-150a150 150 0 10150-150z" fill="red" stroke="blue" stroke-width="5"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
