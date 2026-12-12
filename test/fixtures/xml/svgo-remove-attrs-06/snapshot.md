## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[53,57|59,62|58,59|62,63]" attr[64,76|78,79|77,78|79,80]" attr[81,98|100,101|99,100|101,102]" attr[103,105|107,109|106,107|109,110]" attr[111,113|115,117|114,115|117,118]" attr[119,120|122,124|121,122|124,125]" open[45,127|46,52|125,126]/ text[127,132] attr[140,144|146,149|145,146|149,150]" attr[151,157|159,163|158,159|163,164]" attr[165,177|179,180|178,179|180,181]" attr[182,199|201,202|200,201|202,203]" attr[204,218|220,221|219,220|221,222]" attr[223,225|227,229|226,227|229,230]" attr[231,233|235,237|234,235|237,238]" attr[239,240|242,244|241,242|244,245]" open[132,247|133,139|245,246]/ text[247,252] attr[260,266|268,272|267,268|272,273]" attr[274,286|288,289|287,288|289,290]" attr[291,308|310,311|309,310|311,312]" attr[313,327|329,330|328,329|330,331]" attr[332,334|336,338|335,336|338,339]" attr[340,342|344,346|343,344|346,347]" attr[348,349|351,353|350,351|353,354]" open[252,356|253,259|354,355]/ text[356,361] attr[369,375|377,381|376,377|381,382]" attr[383,395|397,398|396,397|398,399]" attr[400,417|419,420|418,419|420,421]" attr[422,436|438,439|437,438|439,440]" attr[441,443|445,447|444,445|447,448]" attr[449,451|453,455|452,453|455,456]" attr[457,458|460,462|459,460|462,463]" open[361,465|362,368|463,464]/ text[465,470] attr[476,480|482,485|481,482|485,486]" attr[487,493|495,498|494,495|498,499]" attr[500,501|503,599|502,503|599,600]" open[470,602|471,475|600,601]/ text[602,603] close[603,609|605,608] text[609,610] end=610
```

## parses: tree

```
Document[0,610]
  childNodes: Element[0,609] name="svg" name[1,4] content[40,603] startTag[0,40] endTag[603,609]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,127] name="circle" selfClosing name[46,52] content[127,127] startTag[45,127]
      attributes[0]: Attribute[53,63] name="fill" value="red" name[53,57] value[59,62]
      attributes[1]: Attribute[64,80] name="stroke-width" value="6" name[64,76] value[78,79]
      attributes[2]: Attribute[81,102] name="stroke-dashoffset" value="5" name[81,98] value[100,101]
      attributes[3]: Attribute[103,110] name="cx" value="60" name[103,105] value[107,109]
      attributes[4]: Attribute[111,118] name="cy" value="60" name[111,113] value[115,117]
      attributes[5]: Attribute[119,125] name="r" value="50" name[119,120] value[122,124]
    childNodes[2]: Text[127,132] value="\n    "
    childNodes[3]: Element[132,247] name="circle" selfClosing name[133,139] content[247,247] startTag[132,247]
      attributes[0]: Attribute[140,150] name="fill" value="red" name[140,144] value[146,149]
      attributes[1]: Attribute[151,164] name="stroke" value="#000" name[151,157] value[159,163]
      attributes[2]: Attribute[165,181] name="stroke-width" value="6" name[165,177] value[179,180]
      attributes[3]: Attribute[182,203] name="stroke-dashoffset" value="5" name[182,199] value[201,202]
      attributes[4]: Attribute[204,222] name="stroke-opacity" value="0" name[204,218] value[220,221]
      attributes[5]: Attribute[223,230] name="cx" value="60" name[223,225] value[227,229]
      attributes[6]: Attribute[231,238] name="cy" value="60" name[231,233] value[235,237]
      attributes[7]: Attribute[239,245] name="r" value="50" name[239,240] value[242,244]
    childNodes[4]: Text[247,252] value="\n    "
    childNodes[5]: Element[252,356] name="circle" selfClosing name[253,259] content[356,356] startTag[252,356]
      attributes[0]: Attribute[260,273] name="stroke" value="#000" name[260,266] value[268,272]
      attributes[1]: Attribute[274,290] name="stroke-width" value="6" name[274,286] value[288,289]
      attributes[2]: Attribute[291,312] name="stroke-dashoffset" value="5" name[291,308] value[310,311]
      attributes[3]: Attribute[313,331] name="stroke-opacity" value="0" name[313,327] value[329,330]
      attributes[4]: Attribute[332,339] name="cx" value="60" name[332,334] value[336,338]
      attributes[5]: Attribute[340,347] name="cy" value="60" name[340,342] value[344,346]
      attributes[6]: Attribute[348,354] name="r" value="50" name[348,349] value[351,353]
    childNodes[6]: Text[356,361] value="\n    "
    childNodes[7]: Element[361,465] name="circle" selfClosing name[362,368] content[465,465] startTag[361,465]
      attributes[0]: Attribute[369,382] name="stroke" value="#FFF" name[369,375] value[377,381]
      attributes[1]: Attribute[383,399] name="stroke-width" value="6" name[383,395] value[397,398]
      attributes[2]: Attribute[400,421] name="stroke-dashoffset" value="5" name[400,417] value[419,420]
      attributes[3]: Attribute[422,440] name="stroke-opacity" value="0" name[422,436] value[438,439]
      attributes[4]: Attribute[441,448] name="cx" value="60" name[441,443] value[445,447]
      attributes[5]: Attribute[449,456] name="cy" value="60" name[449,451] value[453,455]
      attributes[6]: Attribute[457,463] name="r" value="25" name[457,458] value[460,462]
    childNodes[8]: Text[465,470] value="\n    "
    childNodes[9]: Element[470,602] name="path" selfClosing name[471,475] content[602,602] startTag[470,602]
      attributes[0]: Attribute[476,486] name="fill" value="red" name[476,480] value[482,485]
      attributes[1]: Attribute[487,499] name="stroke" value="red" name[487,493] value[495,498]
      attributes[2]: Attribute[500,600] name="d" value="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z" name[500,501] value[503,599]
    childNodes[10]: Text[602,603] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle
  fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"
/>
    <circle
  fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5"
  stroke-opacity="0" cx="60" cy="60" r="50"
/>
    <circle
  stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0"
  cx="60" cy="60" r="50"
/>
    <circle
  stroke="#FFF" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0"
  cx="60" cy="60" r="25"
/>
    <path
  fill="red" stroke="red"
  d="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="50" fill="red"/><circle cx="60" cy="60" r="50" stroke="#000" fill="red" stroke-dashoffset="5" stroke-opacity="0" stroke-width="6"/><circle cx="60" cy="60" r="50" stroke="#000" stroke-dashoffset="5" stroke-opacity="0" stroke-width="6"/><circle cx="60" cy="60" r="25" stroke="#fff" stroke-dashoffset="5" stroke-opacity="0" stroke-width="6"/><path stroke="red" fill="red" d="M100 200l200 200h-200v-100c0-200 150-200 150-100s150 100 150 0q0-150 200 100t400 0z"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle stroke="#FFF" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="25"/>
    <path fill="red" stroke="red" d="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle stroke="#FFF" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="25"/>
    <path fill="red" stroke="red" d="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z"/>
</svg>

```
