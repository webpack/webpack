## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] attr[71,72|74,146|73,74|146,147]" attr[148,152|154,158|153,154|158,159]" attr[160,169|171,192|170,171|192,193]" open[65,195|66,70|193,194]/ text[195,196] close[196,202|198,201] text[202,203] end=203
```

## parses: tree

```
Document[0,203]
  childNodes: Element[0,202] name="svg" name[1,4] content[60,196] startTag[0,60] endTag[196,202]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 36 36" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,195] name="path" selfClosing name[66,70] content[195,195] startTag[65,195]
      attributes[0]: Attribute[71,147] name="d" value="M32 4a4 4 0 0 0-4-4H8a4 4 0 0 1-4 4v28a4 4 0 0 1 4 4h20a4 4 0 0 0 4-4V4z" name[71,72] value[74,146]
      attributes[1]: Attribute[148,159] name="fill" value="#888" name[148,152] value[154,158]
      attributes[2]: Attribute[160,193] name="transform" value="matrix(1 0 0 -1 0 36)" name[160,169] value[171,192]
    childNodes[2]: Text[195,196] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
    <path d="M32 4a4 4 0 0 0-4-4H8a4 4 0 0 1-4 4v28a4 4 0 0 1 4 4h20a4 4 0 0 0 4-4V4z" fill="#888" transform="matrix(1 0 0 -1 0 36)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg"><path d="M32 4a4 4 0 00-4-4h-20a4 4 0 01-4 4v28a4 4 0 014 4h20a4 4 0 004-4" fill="#888" transform="matrix(1 0 0 -1 0 36)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
