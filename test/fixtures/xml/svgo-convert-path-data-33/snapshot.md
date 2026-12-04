## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] attr[71,72|74,105|73,74|105,106]" attr[107,113|115,120|114,115|120,121]" open[65,123|66,70|121,122]/ text[123,124] close[124,130|126,129] text[130,131] end=131
```

## parses: tree

```
Document[0,131]
  childNodes: Element[0,130] name="svg" name[1,4] content[60,124] startTag[0,60] endTag[124,130]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 10 10" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,123] name="path" selfClosing name[66,70] content[123,123] startTag[65,123]
      attributes[0]: Attribute[71,106] name="d" value="m 1 1 a 10.567 10.567 0 0 0 1 0" name[71,72] value[74,105]
      attributes[1]: Attribute[107,121] name="stroke" value="black" name[107,113] value[115,120]
    childNodes[2]: Text[123,124] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
    <path d="m 1 1 a 10.567 10.567 0 0 0 1 0" stroke="black"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><path d="m1 1a10.567 10.567 0 001 0" stroke="#000"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
