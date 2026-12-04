## tokenizes: tokens

```
attr[5,12|14,17|13,14|17,18]" attr[19,26|28,39|27,28|39,40]" attr[41,46|48,74|47,48|74,75]" open[0,76|1,4] text[76,81] attr[87,88|90,92|89,90|92,93]" attr[94,95|97,99|96,97|99,100]" attr[101,106|108,110|107,108|110,111]" attr[112,118|120,122|119,120|122,123]" open[81,125|82,86|123,124]/ text[125,126] close[126,132|128,131] text[132,133] end=133
```

## parses: tree

```
Document[0,133]
  childNodes: Element[0,132] name="svg" name[1,4] content[76,126] startTag[0,76] endTag[126,132]
    attributes[0]: Attribute[5,18] name="version" value="1.1" name[5,12] value[14,17]
    attributes[1]: Attribute[19,40] name="viewBox" value="0 0 100 100" name[19,26] value[28,39]
    attributes[2]: Attribute[41,75] name="xmlns" value="http://www.w3.org/2000/svg" name[41,46] value[48,74]
    childNodes[0]: Text[76,81] value="\n    "
    childNodes[1]: Element[81,125] name="rect" selfClosing name[82,86] content[125,125] startTag[81,125]
      attributes[0]: Attribute[87,93] name="x" value="10" name[87,88] value[90,92]
      attributes[1]: Attribute[94,100] name="y" value="10" name[94,95] value[97,99]
      attributes[2]: Attribute[101,111] name="width" value="80" name[101,106] value[108,110]
      attributes[3]: Attribute[112,123] name="height" value="80" name[112,118] value[120,122]
    childNodes[2]: Text[125,126] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="80" height="80"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M10 10H90V90H10"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
