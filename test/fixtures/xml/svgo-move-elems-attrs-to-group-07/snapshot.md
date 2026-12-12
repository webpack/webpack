## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[52,54|56,76|55,56|76,77]" open[45,78|46,51] text[78,129] close[129,137|131,136] text[137,142] open[142,145|143,144] text[145,154] attr[160,169|171,193|170,171|193,194]" attr[195,200|202,223|201,202|223,224]" attr[225,229|231,243|230,231|243,244]" attr[245,246|248,261|247,248|261,262]" open[154,264|155,159|262,263]/ text[264,273] attr[279,288|290,312|289,290|312,313]" attr[314,319|321,342|320,321|342,343]" attr[344,348|350,362|349,350|362,363]" attr[364,365|367,380|366,367|380,381]" open[273,383|274,278|381,382]/ text[383,388] close[388,392|390,391] text[392,393] close[393,399|395,398] text[399,400] end=400
```

## parses: tree

```
Document[0,400]
  childNodes: Element[0,399] name="svg" name[1,4] content[40,393] startTag[0,40] endTag[393,399]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,137] name="style" name[46,51] content[78,129] startTag[45,78] endTag[129,137]
      attributes: Attribute[52,77] name="id" value="current-color-scheme" name[52,54] value[56,76]
      childNodes: Text[78,129] value="\n        .ColorScheme-Highlight{color:#3daee9}\n    "
    childNodes[2]: Text[137,142] value="\n    "
    childNodes[3]: Element[142,392] name="g" name[143,144] content[145,388] startTag[142,145] endTag[388,392]
      childNodes[0]: Text[145,154] value="\n        "
      childNodes[1]: Element[154,264] name="path" selfClosing name[155,159] content[264,264] startTag[154,264]
        attributes[0]: Attribute[160,194] name="transform" value="matrix(-1 0 0 1 72 51)" name[160,169] value[171,193]
        attributes[1]: Attribute[195,224] name="class" value="ColorScheme-Highlight" name[195,200] value[202,223]
        attributes[2]: Attribute[225,244] name="fill" value="currentColor" name[225,229] value[231,243]
        attributes[3]: Attribute[245,262] name="d" value="M5-28h26v2H5z" name[245,246] value[248,261]
      childNodes[2]: Text[264,273] value="\n        "
      childNodes[3]: Element[273,383] name="path" selfClosing name[274,278] content[383,383] startTag[273,383]
        attributes[0]: Attribute[279,313] name="transform" value="matrix(-1 0 0 1 72 51)" name[279,288] value[290,312]
        attributes[1]: Attribute[314,343] name="class" value="ColorScheme-Highlight" name[314,319] value[321,342]
        attributes[2]: Attribute[344,363] name="fill" value="currentColor" name[344,348] value[350,362]
        attributes[3]: Attribute[364,381] name="d" value="M5-29h26v1H5z" name[364,365] value[367,380]
      childNodes[4]: Text[383,388] value="\n    "
    childNodes[4]: Text[392,393] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style id="current-color-scheme">
        .ColorScheme-Highlight{color:#3daee9}
    </style>
    <g>
        <path
  transform="matrix(-1 0 0 1 72 51)" class="ColorScheme-Highlight"
  fill="currentColor" d="M5-28h26v2H5z"
/>
        <path
  transform="matrix(-1 0 0 1 72 51)" class="ColorScheme-Highlight"
  fill="currentColor" d="M5-29h26v1H5z"
/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style id="current-color-scheme">.ColorScheme-Highlight{color:#3daee9}</style><g><path class="ColorScheme-Highlight" d="M5-28h26v2H5z" fill="currentColor" transform="matrix(-1 0 0 1 72 51)"/><path class="ColorScheme-Highlight" d="M5-29h26v1H5z" fill="currentColor" transform="matrix(-1 0 0 1 72 51)"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style id="current-color-scheme">
        .ColorScheme-Highlight{color:#3daee9}
    </style>
    <g>
        <path transform="matrix(-1 0 0 1 72 51)" class="ColorScheme-Highlight" fill="currentColor" d="M5-28h26v2H5z"/>
        <path transform="matrix(-1 0 0 1 72 51)" class="ColorScheme-Highlight" fill="currentColor" d="M5-29h26v1H5z"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style id="current-color-scheme">
        .ColorScheme-Highlight{color:#3daee9}
    </style>
    <g>
        <path transform="matrix(-1 0 0 1 72 51)" class="ColorScheme-Highlight" fill="currentColor" d="M5-28h26v2H5z"/>
        <path transform="matrix(-1 0 0 1 72 51)" class="ColorScheme-Highlight" fill="currentColor" d="M5-29h26v1H5z"/>
    </g>
</svg>

```
