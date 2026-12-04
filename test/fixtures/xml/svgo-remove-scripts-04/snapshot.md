## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" attr[62,69|71,74|70,71|74,75]" open[0,76|1,4] text[76,79] open[79,87|80,86] text[87,99] close[99,108|101,107] text[108,111] attr[114,121|123,135|122,123|135,136]" open[111,137|112,113] text[137,142] attr[148,149|151,153|150,151|153,154]" open[142,155|143,147] text[155,158] close[158,165|160,164] text[165,168] close[168,172|170,171] text[172,175] attr[178,182|184,222|183,184|222,223]" open[175,224|176,177] text[224,229] attr[235,236|238,240|237,238|240,241]" open[229,242|230,234] text[242,245] close[245,252|247,251] text[252,255] close[255,259|257,258] text[259,260] close[260,266|262,265] text[266,267] end=267
```

## parses: tree

```
Document[0,267]
  childNodes: Element[0,266] name="svg" name[1,4] content[76,260] startTag[0,76] endTag[260,266]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    attributes[2]: Attribute[62,75] name="version" value="1.1" name[62,69] value[71,74]
    childNodes[0]: Text[76,79] value="\n  "
    childNodes[1]: Element[79,108] name="script" name[80,86] content[87,99] startTag[79,87] endTag[99,108]
      childNodes: Text[87,99] value="alert('uwu')"
    childNodes[2]: Text[108,111] value="\n  "
    childNodes[3]: Element[111,172] name="g" name[112,113] content[137,168] startTag[111,137] endTag[168,172]
      attributes: Attribute[114,136] name="onclick" value="alert('uwu')" name[114,121] value[123,135]
      childNodes[0]: Text[137,142] value="\n    "
      childNodes[1]: Element[142,165] name="text" name[143,147] content[155,158] startTag[142,155] endTag[158,165]
        attributes: Attribute[148,154] name="y" value="10" name[148,149] value[151,153]
        childNodes: Text[155,158] value="uwu"
      childNodes[2]: Text[165,168] value="\n  "
    childNodes[4]: Text[172,175] value="\n  "
    childNodes[5]: Element[175,259] name="a" name[176,177] content[224,255] startTag[175,224] endTag[255,259]
      attributes: Attribute[178,223] name="href" value="javascript:(() => { alert('uwu') })();" name[178,182] value[184,222]
      childNodes[0]: Text[224,229] value="\n    "
      childNodes[1]: Element[229,252] name="text" name[230,234] content[242,245] startTag[229,242] endTag[245,252]
        attributes: Attribute[235,241] name="y" value="20" name[235,236] value[238,240]
        childNodes: Text[242,245] value="uwu"
      childNodes[2]: Text[252,255] value="\n  "
    childNodes[6]: Text[259,260] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" version="1.1">
  <script>alert('uwu')</script>
  <g onclick="alert('uwu')">
    <text y="10">uwu</text>
  </g>
  <a href="javascript:(() => { alert('uwu') })();">
    <text y="20">uwu</text>
  </a>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><script>alert('uwu')</script><g onclick="alert('uwu')"><text y="10">uwu</text></g><a href="javascript:(() => { alert('uwu') })();"><text y="20">uwu</text></a></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
