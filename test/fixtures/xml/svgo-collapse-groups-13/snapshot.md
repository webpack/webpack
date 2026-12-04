## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,109] close[109,117|111,116] text[117,122] attr[125,127|129,130|128,129|130,131]" open[122,132|123,124] text[132,141] attr[144,149|151,152|150,151|152,153]" open[141,155|142,143|153,154]/ text[155,160] close[160,164|162,163] text[164,169] attr[172,174|176,177|175,176|177,178]" attr[179,184|186,187|185,186|187,188]" open[169,189|170,171] text[189,198] attr[201,206|208,209|207,208|209,210]" open[198,212|199,200|210,211]/ text[212,217] close[217,221|219,220] text[221,222] close[222,228|224,227] text[228,229] end=229
```

## parses: tree

```
Document[0,229]
  childNodes: Element[0,228] name="svg" name[1,4] content[40,222] startTag[0,40] endTag[222,228]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,117] name="style" name[46,51] content[52,109] startTag[45,52] endTag[109,117]
      childNodes: Text[52,109] value="\n        .n{display:none}\n        .i{display:inline}\n    "
    childNodes[2]: Text[117,122] value="\n    "
    childNodes[3]: Element[122,164] name="g" name[123,124] content[132,160] startTag[122,132] endTag[160,164]
      attributes: Attribute[125,131] name="id" value="a" name[125,127] value[129,130]
      childNodes[0]: Text[132,141] value="\n        "
      childNodes[1]: Element[141,155] name="g" selfClosing name[142,143] content[155,155] startTag[141,155]
        attributes: Attribute[144,153] name="class" value="i" name[144,149] value[151,152]
      childNodes[2]: Text[155,160] value="\n    "
    childNodes[4]: Text[164,169] value="\n    "
    childNodes[5]: Element[169,221] name="g" name[170,171] content[189,217] startTag[169,189] endTag[217,221]
      attributes[0]: Attribute[172,178] name="id" value="b" name[172,174] value[176,177]
      attributes[1]: Attribute[179,188] name="class" value="n" name[179,184] value[186,187]
      childNodes[0]: Text[189,198] value="\n        "
      childNodes[1]: Element[198,212] name="g" selfClosing name[199,200] content[212,212] startTag[198,212]
        attributes: Attribute[201,210] name="class" value="i" name[201,206] value[208,209]
      childNodes[2]: Text[212,217] value="\n    "
    childNodes[6]: Text[221,222] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .n{display:none}
        .i{display:inline}
    </style>
    <g id="a">
        <g class="i"/>
    </g>
    <g id="b" class="n">
        <g class="i"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.n{display:none}.i{display:inline}</style><g id="a"><g class="i"/></g><g class="n" id="b"><g class="i"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
