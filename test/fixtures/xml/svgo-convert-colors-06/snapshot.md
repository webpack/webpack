## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,55|57,62|56,57|62,63]" open[45,65|46,50|63,64]/ text[65,70] attr[76,78|80,85|79,80|85,86]" attr[87,91|93,98|92,93|98,99]" open[70,102|71,75|100,101]/ text[102,107] attr[113,115|117,122|116,117|122,123]" open[107,124|108,112] text[124,133] attr[139,143|145,167|144,145|167,168]" open[133,170|134,138|168,169]/ text[170,175] close[175,182|177,181] text[182,187] attr[193,195|197,202|196,197|202,203]" open[187,204|188,192] text[204,213] open[213,216|214,215] text[216,229] attr[235,239|241,246|240,241|246,247]" open[229,249|230,234|247,248]/ text[249,262] attr[268,274|276,281|275,276|281,282]" open[262,284|263,267|282,283]/ text[284,293] close[293,297|295,296] text[297,306] attr[312,314|316,326|315,316|326,327]" attr[328,332|334,348|333,334|348,349]" open[306,350|307,311] close[350,357|352,356] text[357,362] close[362,369|364,368] text[369,374] attr[380,384|386,389|385,386|389,390]" open[374,392|375,379|390,391]/ text[392,393] close[393,399|395,398] text[399,400] end=400
```

## parses: tree

```
Document[0,400]
  childNodes: Element[0,399] name="svg" name[1,4] content[40,393] startTag[0,40] endTag[393,399]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,65] name="path" selfClosing name[46,50] content[65,65] startTag[45,65]
      attributes: Attribute[51,63] name="fill" value="white" name[51,55] value[57,62]
    childNodes[2]: Text[65,70] value="\n    "
    childNodes[3]: Element[70,102] name="mask" selfClosing name[71,75] content[102,102] startTag[70,102]
      attributes[0]: Attribute[76,86] name="id" value="mask1" name[76,78] value[80,85]
      attributes[1]: Attribute[87,99] name="fill" value="white" name[87,91] value[93,98]
    childNodes[4]: Text[102,107] value="\n    "
    childNodes[5]: Element[107,182] name="mask" name[108,112] content[124,175] startTag[107,124] endTag[175,182]
      attributes: Attribute[113,123] name="id" value="mask2" name[113,115] value[117,122]
      childNodes[0]: Text[124,133] value="\n        "
      childNodes[1]: Element[133,170] name="path" selfClosing name[134,138] content[170,170] startTag[133,170]
        attributes: Attribute[139,168] name="fill" value="rgba(255,255,255,0.75)" name[139,143] value[145,167]
      childNodes[2]: Text[170,175] value="\n    "
    childNodes[6]: Text[182,187] value="\n    "
    childNodes[7]: Element[187,369] name="mask" name[188,192] content[204,362] startTag[187,204] endTag[362,369]
      attributes: Attribute[193,203] name="id" value="mask3" name[193,195] value[197,202]
      childNodes[0]: Text[204,213] value="\n        "
      childNodes[1]: Element[213,297] name="g" name[214,215] content[216,293] startTag[213,216] endTag[293,297]
        childNodes[0]: Text[216,229] value="\n            "
        childNodes[1]: Element[229,249] name="path" selfClosing name[230,234] content[249,249] startTag[229,249]
          attributes: Attribute[235,247] name="fill" value="white" name[235,239] value[241,246]
        childNodes[2]: Text[249,262] value="\n            "
        childNodes[3]: Element[262,284] name="path" selfClosing name[263,267] content[284,284] startTag[262,284]
          attributes: Attribute[268,282] name="stroke" value="black" name[268,274] value[276,281]
        childNodes[4]: Text[284,293] value="\n        "
      childNodes[2]: Text[297,306] value="\n        "
      childNodes[3]: Element[306,357] name="mask" name[307,311] content[350,350] startTag[306,350] endTag[350,357]
        attributes[0]: Attribute[312,327] name="id" value="inner-mask" name[312,314] value[316,326]
        attributes[1]: Attribute[328,349] name="fill" value="rgba(0,0,0,.5)" name[328,332] value[334,348]
      childNodes[4]: Text[357,362] value="\n    "
    childNodes[8]: Text[369,374] value="\n    "
    childNodes[9]: Element[374,392] name="path" selfClosing name[375,379] content[392,392] startTag[374,392]
      attributes: Attribute[380,390] name="fill" value="red" name[380,384] value[386,389]
    childNodes[10]: Text[392,393] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path fill="white"/>
    <mask id="mask1" fill="white"/>
    <mask id="mask2">
        <path fill="rgba(255,255,255,0.75)"/>
    </mask>
    <mask id="mask3">
        <g>
            <path fill="white"/>
            <path stroke="black"/>
        </g>
        <mask id="inner-mask" fill="rgba(0,0,0,.5)"></mask>
    </mask>
    <path fill="red"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path fill="white"/>
    <mask id="mask1" fill="white"/>
    <mask id="mask2">
        <path fill="rgba(255,255,255,0.75)"/>
    </mask>
    <mask id="mask3">
        <g>
            <path fill="white"/>
            <path stroke="black"/>
        </g>
        <mask id="inner-mask" fill="rgba(0,0,0,.5)"/>
    </mask>
    <path fill="red"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path fill="#fff"/><mask fill="#fff" id="mask1"/><mask id="mask2"><path fill="rgba(255,255,255,0.75)"/></mask><mask id="mask3"><path fill="#fff"/><path stroke="#000"/><mask fill="rgba(0,0,0,.5)" id="inner-mask"/></mask><path fill="red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path fill="white"/>
    <mask id="mask1" fill="white" />
    <mask id="mask2">
        <path fill="rgba(255,255,255,0.75)"/>
    </mask>
    <mask id="mask3">
        <g>
            <path fill="white"/>
            <path stroke="black"/>
        </g>
        <mask id="inner-mask" fill="rgba(0,0,0,.5)"></mask>
    </mask>
    <path fill="red"/>
</svg>

```
