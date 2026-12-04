## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,86] close[86,94|88,93] text[94,99] open[99,102|100,101] text[102,111] attr[117,124|126,130|125,126|130,131]" attr[132,133|135,136|134,135|136,137]" attr[138,139|141,142|140,141|142,143]" attr[144,149|151,153|150,151|153,154]" attr[155,161|163,165|162,163|165,166]" open[111,169|112,116|167,168]/ text[169,178] attr[184,191|193,197|192,193|197,198]" attr[199,204|206,207|205,206|207,208]" attr[209,210|212,213|211,212|213,214]" attr[215,216|218,219|217,218|219,220]" attr[221,226|228,230|227,228|230,231]" attr[232,238|240,242|239,240|242,243]" open[178,246|179,183|244,245]/ text[246,251] close[251,255|253,254] text[255,256] close[256,262|258,261] text[262,263] end=263
```

## parses: tree

```
Document[0,263]
  childNodes: Element[0,262] name="svg" name[1,4] content[40,256] startTag[0,40] endTag[256,262]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,94] name="style" name[46,51] content[52,86] startTag[45,52] endTag[86,94]
      childNodes: Text[52,86] value="\n      .a { display: block; }\n    "
    childNodes[2]: Text[94,99] value="\n    "
    childNodes[3]: Element[99,255] name="g" name[100,101] content[102,251] startTag[99,102] endTag[251,255]
      childNodes[0]: Text[102,111] value="\n        "
      childNodes[1]: Element[111,169] name="rect" selfClosing name[112,116] content[169,169] startTag[111,169]
        attributes[0]: Attribute[117,131] name="display" value="none" name[117,124] value[126,130]
        attributes[1]: Attribute[132,137] name="x" value="0" name[132,133] value[135,136]
        attributes[2]: Attribute[138,143] name="y" value="0" name[138,139] value[141,142]
        attributes[3]: Attribute[144,154] name="width" value="20" name[144,149] value[151,153]
        attributes[4]: Attribute[155,166] name="height" value="20" name[155,161] value[163,165]
      childNodes[2]: Text[169,178] value="\n        "
      childNodes[3]: Element[178,246] name="rect" selfClosing name[179,183] content[246,246] startTag[178,246]
        attributes[0]: Attribute[184,198] name="display" value="none" name[184,191] value[193,197]
        attributes[1]: Attribute[199,208] name="class" value="a" name[199,204] value[206,207]
        attributes[2]: Attribute[209,214] name="x" value="0" name[209,210] value[212,213]
        attributes[3]: Attribute[215,220] name="y" value="0" name[215,216] value[218,219]
        attributes[4]: Attribute[221,231] name="width" value="20" name[221,226] value[228,230]
        attributes[5]: Attribute[232,243] name="height" value="20" name[232,238] value[240,242]
      childNodes[4]: Text[246,251] value="\n    "
    childNodes[4]: Text[255,256] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
      .a { display: block; }
    </style>
    <g>
        <rect display="none" x="0" y="0" width="20" height="20"/>
        <rect display="none" class="a" x="0" y="0" width="20" height="20"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{display:block}</style><g><rect display="none" height="20" width="20" x="0" y="0"/><rect display="none" height="20" width="20" x="0" y="0" class="a"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
