## tokenizes: tokens

```
open[0,5|1,4] text[5,10] open[10,26|11,25] text[26,35] open[35,42|36,40|40,41]/ text[42,51] open[51,58|52,56|56,57]/ text[58,63] close[63,80|65,79] text[80,85] open[85,101|86,100] text[101,110] open[110,117|111,115|115,116]/ text[117,126] open[126,133|127,131|131,132]/ text[133,138] close[138,155|140,154] text[155,160] open[160,169|161,168] text[169,178] open[178,185|179,183|183,184]/ text[185,190] close[190,200|192,199] text[200,205] open[205,215|206,214] text[215,224] open[224,231|225,229|229,230]/ text[231,236] close[236,247|238,246] text[247,252] open[252,258|253,257] text[258,267] open[267,274|268,272|272,273]/ text[274,279] close[279,286|281,285] text[286,291] open[291,299|292,298] text[299,308] open[308,315|309,313|313,314]/ text[315,320] close[320,329|322,328] text[329,334] open[334,342|335,341] text[342,351] open[351,358|352,356|356,357]/ text[358,363] close[363,372|365,371] text[372,377] open[377,390|378,388|388,389]/ text[390,395] open[395,402|396,400|400,401]/ text[402,403] close[403,409|405,408] text[409,410] end=410
```

## parses: tree

```
Document[0,410]
  childNodes: Element[0,409] name="svg" name[1,4] content[5,403] startTag[0,5] endTag[403,409]
    childNodes[0]: Text[5,10] value="\n    "
    childNodes[1]: Element[10,80] name="linearGradient" name[11,25] content[26,63] startTag[10,26] endTag[63,80]
      childNodes[0]: Text[26,35] value="\n        "
      childNodes[1]: Element[35,42] name="stop" selfClosing name[36,40] content[42,42] startTag[35,42]
      childNodes[2]: Text[42,51] value="\n        "
      childNodes[3]: Element[51,58] name="stop" selfClosing name[52,56] content[58,58] startTag[51,58]
      childNodes[4]: Text[58,63] value="\n    "
    childNodes[2]: Text[80,85] value="\n    "
    childNodes[3]: Element[85,155] name="radialGradient" name[86,100] content[101,138] startTag[85,101] endTag[138,155]
      childNodes[0]: Text[101,110] value="\n        "
      childNodes[1]: Element[110,117] name="stop" selfClosing name[111,115] content[117,117] startTag[110,117]
      childNodes[2]: Text[117,126] value="\n        "
      childNodes[3]: Element[126,133] name="stop" selfClosing name[127,131] content[133,133] startTag[126,133]
      childNodes[4]: Text[133,138] value="\n    "
    childNodes[4]: Text[155,160] value="\n    "
    childNodes[5]: Element[160,200] name="pattern" name[161,168] content[169,190] startTag[160,169] endTag[190,200]
      childNodes[0]: Text[169,178] value="\n        "
      childNodes[1]: Element[178,185] name="rect" selfClosing name[179,183] content[185,185] startTag[178,185]
      childNodes[2]: Text[185,190] value="\n    "
    childNodes[6]: Text[200,205] value="\n    "
    childNodes[7]: Element[205,247] name="clipPath" name[206,214] content[215,236] startTag[205,215] endTag[236,247]
      childNodes[0]: Text[215,224] value="\n        "
      childNodes[1]: Element[224,231] name="path" selfClosing name[225,229] content[231,231] startTag[224,231]
      childNodes[2]: Text[231,236] value="\n    "
    childNodes[8]: Text[247,252] value="\n    "
    childNodes[9]: Element[252,286] name="mask" name[253,257] content[258,279] startTag[252,258] endTag[279,286]
      childNodes[0]: Text[258,267] value="\n        "
      childNodes[1]: Element[267,274] name="rect" selfClosing name[268,272] content[274,274] startTag[267,274]
      childNodes[2]: Text[274,279] value="\n    "
    childNodes[10]: Text[286,291] value="\n    "
    childNodes[11]: Element[291,329] name="marker" name[292,298] content[299,320] startTag[291,299] endTag[320,329]
      childNodes[0]: Text[299,308] value="\n        "
      childNodes[1]: Element[308,315] name="path" selfClosing name[309,313] content[315,315] startTag[308,315]
      childNodes[2]: Text[315,320] value="\n    "
    childNodes[12]: Text[329,334] value="\n    "
    childNodes[13]: Element[334,372] name="symbol" name[335,341] content[342,363] startTag[334,342] endTag[363,372]
      childNodes[0]: Text[342,351] value="\n        "
      childNodes[1]: Element[351,358] name="rect" selfClosing name[352,356] content[358,358] startTag[351,358]
      childNodes[2]: Text[358,363] value="\n    "
    childNodes[14]: Text[372,377] value="\n    "
    childNodes[15]: Element[377,390] name="solidColor" selfClosing name[378,388] content[390,390] startTag[377,390]
    childNodes[16]: Text[390,395] value="\n    "
    childNodes[17]: Element[395,402] name="path" selfClosing name[396,400] content[402,402] startTag[395,402]
    childNodes[18]: Text[402,403] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg>
    <linearGradient>
        <stop/>
        <stop/>
    </linearGradient>
    <radialGradient>
        <stop/>
        <stop/>
    </radialGradient>
    <pattern>
        <rect/>
    </pattern>
    <clipPath>
        <path/>
    </clipPath>
    <mask>
        <rect/>
    </mask>
    <marker>
        <path/>
    </marker>
    <symbol>
        <rect/>
    </symbol>
    <solidColor/>
    <path/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg>
    <linearGradient>
        <stop/>
        <stop/>
    </linearGradient>
    <radialGradient>
        <stop/>
        <stop/>
    </radialGradient>
    <pattern>
        <rect/>
    </pattern>
    <clipPath>
        <path/>
    </clipPath>
    <mask>
        <rect/>
    </mask>
    <marker>
        <path/>
    </marker>
    <symbol>
        <rect/>
    </symbol>
    <solidColor/>
    <path/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
