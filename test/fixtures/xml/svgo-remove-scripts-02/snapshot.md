## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[68,72|74,112|73,74|112,113]" open[65,114|66,67] text[114,119] attr[125,126|128,130|127,128|130,131]" attr[132,139|141,153|140,141|153,154]" open[119,155|120,124] text[155,158] close[158,165|160,164] text[165,168] close[168,172|170,171] text[172,173] close[173,179|175,178] text[179,180] end=180
```

## parses: tree

```
Document[0,180]
  childNodes: Element[0,179] name="svg" name[1,4] content[62,173] startTag[0,62] endTag[173,179]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,172] name="a" name[66,67] content[114,168] startTag[65,114] endTag[168,172]
      attributes: Attribute[68,113] name="href" value="javascript:(() => { alert('uwu') })();" name[68,72] value[74,112]
      childNodes[0]: Text[114,119] value="\n    "
      childNodes[1]: Element[119,165] name="text" name[120,124] content[155,158] startTag[119,155] endTag[158,165]
        attributes[0]: Attribute[125,131] name="y" value="10" name[125,126] value[128,130]
        attributes[1]: Attribute[132,154] name="onclick" value="alert('uwu')" name[132,139] value[141,153]
        childNodes: Text[155,158] value="uwu"
      childNodes[2]: Text[165,168] value="\n  "
    childNodes[2]: Text[172,173] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <a href="javascript:(() => { alert('uwu') })();">
    <text y="10" onclick="alert('uwu')">uwu</text>
  </a>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><a href="javascript:(() => { alert('uwu') })();"><text onclick="alert('uwu')" y="10">uwu</text></a></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
