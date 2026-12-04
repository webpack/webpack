## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,67|53,54|67,68]" open[45,70|46,50|68,69]/ text[70,75] attr[81,82|84,97|83,84|97,98]" open[75,100|76,80|98,99]/ text[100,105] attr[111,112|114,128|113,114|128,129]" open[105,131|106,110|129,130]/ text[131,136] attr[142,143|145,157|144,145|157,158]" open[136,160|137,141|158,159]/ text[160,165] attr[171,172|174,187|173,174|187,188]" open[165,190|166,170|188,189]/ text[190,195] attr[201,202|204,217|203,204|217,218]" open[195,220|196,200|218,219]/ text[220,225] attr[231,232|234,248|233,234|248,249]" open[225,251|226,230|249,250]/ text[251,256] attr[262,263|265,277|264,265|277,278]" open[256,280|257,261|278,279]/ text[280,285] attr[291,292|294,311|293,294|311,312]" open[285,314|286,290|312,313]/ text[314,319] attr[325,326|328,346|327,328|346,347]" open[319,349|320,324|347,348]/ text[349,354] attr[360,361|363,387|362,363|387,388]" open[354,390|355,359|388,389]/ text[390,395] attr[401,402|404,421|403,404|421,422]" open[395,424|396,400|422,423]/ text[424,429] attr[435,436|438,455|437,438|455,456]" open[429,458|430,434|456,457]/ text[458,463] attr[469,470|472,501|471,472|501,502]" open[463,504|464,468|502,503]/ text[504,505] close[505,511|507,510] text[511,512] end=512
```

## parses: tree

```
Document[0,512]
  childNodes: Element[0,511] name="svg" name[1,4] content[40,505] startTag[0,40] endTag[505,511]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,70] name="path" selfClosing name[46,50] content[70,70] startTag[45,70]
      attributes: Attribute[51,68] name="d" value="M10 50h30h-30" name[51,52] value[54,67]
    childNodes[2]: Text[70,75] value="\n    "
    childNodes[3]: Element[75,100] name="path" selfClosing name[76,80] content[100,100] startTag[75,100]
      attributes: Attribute[81,98] name="d" value="M10 50h-30h30" name[81,82] value[84,97]
    childNodes[4]: Text[100,105] value="\n    "
    childNodes[5]: Element[105,131] name="path" selfClosing name[106,110] content[131,131] startTag[105,131]
      attributes: Attribute[111,129] name="d" value="M10 50h-30h-50" name[111,112] value[114,128]
    childNodes[6]: Text[131,136] value="\n    "
    childNodes[7]: Element[136,160] name="path" selfClosing name[137,141] content[160,160] startTag[136,160]
      attributes: Attribute[142,158] name="d" value="M10 50h30h50" name[142,143] value[145,157]
    childNodes[8]: Text[160,165] value="\n    "
    childNodes[9]: Element[165,190] name="path" selfClosing name[166,170] content[190,190] startTag[165,190]
      attributes: Attribute[171,188] name="d" value="M10 50v30v-30" name[171,172] value[174,187]
    childNodes[10]: Text[190,195] value="\n    "
    childNodes[11]: Element[195,220] name="path" selfClosing name[196,200] content[220,220] startTag[195,220]
      attributes: Attribute[201,218] name="d" value="M10 50v-30v30" name[201,202] value[204,217]
    childNodes[12]: Text[220,225] value="\n    "
    childNodes[13]: Element[225,251] name="path" selfClosing name[226,230] content[251,251] startTag[225,251]
      attributes: Attribute[231,249] name="d" value="M10 50v-30v-50" name[231,232] value[234,248]
    childNodes[14]: Text[251,256] value="\n    "
    childNodes[15]: Element[256,280] name="path" selfClosing name[257,261] content[280,280] startTag[256,280]
      attributes: Attribute[262,278] name="d" value="M10 50v30v50" name[262,263] value[265,277]
    childNodes[16]: Text[280,285] value="\n    "
    childNodes[17]: Element[285,314] name="path" selfClosing name[286,290] content[314,314] startTag[285,314]
      attributes: Attribute[291,312] name="d" value="M10 50L10 80L10 0" name[291,292] value[294,311]
    childNodes[18]: Text[314,319] value="\n    "
    childNodes[19]: Element[319,349] name="path" selfClosing name[320,324] content[349,349] startTag[319,349]
      attributes: Attribute[325,347] name="d" value="M10 50L10 10L10 80" name[325,326] value[328,346]
    childNodes[20]: Text[349,354] value="\n    "
    childNodes[21]: Element[354,390] name="path" selfClosing name[355,359] content[390,390] startTag[354,390]
      attributes: Attribute[360,388] name="d" value="M10 50l10 10l20 20l10 10" name[360,361] value[363,387]
    childNodes[22]: Text[390,395] value="\n    "
    childNodes[23]: Element[395,424] name="path" selfClosing name[396,400] content[424,424] startTag[395,424]
      attributes: Attribute[401,422] name="d" value="M10 50L80 50L0 50" name[401,402] value[404,421]
    childNodes[24]: Text[424,429] value="\n    "
    childNodes[25]: Element[429,458] name="path" selfClosing name[430,434] content[458,458] startTag[429,458]
      attributes: Attribute[435,456] name="d" value="M10 50L0 50L80 50" name[435,436] value[438,455]
    childNodes[26]: Text[458,463] value="\n    "
    childNodes[27]: Element[463,504] name="path" selfClosing name[464,468] content[504,504] startTag[463,504]
      attributes: Attribute[469,502] name="d" value="M10 50L0 50M80 50M30 10L10 80" name[469,470] value[472,501]
    childNodes[28]: Text[504,505] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M10 50h30h-30"/>
    <path d="M10 50h-30h30"/>
    <path d="M10 50h-30h-50"/>
    <path d="M10 50h30h50"/>
    <path d="M10 50v30v-30"/>
    <path d="M10 50v-30v30"/>
    <path d="M10 50v-30v-50"/>
    <path d="M10 50v30v50"/>
    <path d="M10 50L10 80L10 0"/>
    <path d="M10 50L10 10L10 80"/>
    <path d="M10 50l10 10l20 20l10 10"/>
    <path d="M10 50L80 50L0 50"/>
    <path d="M10 50L0 50L80 50"/>
    <path d="M10 50L0 50M80 50M30 10L10 80"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50v30-80"/><path d="M10 50V10v70"/><path d="M10 50l10 10 20 20 10 10"/><path d="M10 50h70-80"/><path d="M10 50H0h80"/><path d="M30 10"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
