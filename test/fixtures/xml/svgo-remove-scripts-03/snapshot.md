## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[68,72|74,110|73,74|110,111]" open[65,112|66,67] text[112,117] attr[123,124|126,128|125,126|128,129]" attr[130,137|139,151|138,139|151,152]" open[117,153|118,122] text[153,156] close[156,163|158,162] text[163,166] close[166,170|168,169] text[170,171] close[171,177|173,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes: Element[0,177] name="svg" name[1,4] content[62,171] startTag[0,62] endTag[171,177]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,170] name="a" name[66,67] content[112,166] startTag[65,112] endTag[166,170]
      attributes: Attribute[68,111] name="href" value="https://yewtu.be/watch?v=dQw4w9WgXcQ" name[68,72] value[74,110]
      childNodes[0]: Text[112,117] value="\n    "
      childNodes[1]: Element[117,163] name="text" name[118,122] content[153,156] startTag[117,153] endTag[156,163]
        attributes[0]: Attribute[123,129] name="y" value="10" name[123,124] value[126,128]
        attributes[1]: Attribute[130,152] name="onclick" value="alert('uwu')" name[130,137] value[139,151]
        childNodes: Text[153,156] value="uwu"
      childNodes[2]: Text[163,166] value="\n  "
    childNodes[2]: Text[170,171] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <a href="https://yewtu.be/watch?v=dQw4w9WgXcQ">
    <text y="10" onclick="alert('uwu')">uwu</text>
  </a>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><a href="https://yewtu.be/watch?v=dQw4w9WgXcQ"><text onclick="alert('uwu')" y="10">uwu</text></a></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
