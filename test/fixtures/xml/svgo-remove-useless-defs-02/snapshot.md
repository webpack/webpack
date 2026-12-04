## tokenizes: tokens

```
open[0,5|1,4] text[5,10] attr[26,28|30,36|29,30|36,37]" open[10,38|11,25] text[38,47] open[47,54|48,52|52,53]/ text[54,63] open[63,70|64,68|68,69]/ text[70,75] close[75,92|77,91] text[92,97] attr[113,115|117,123|116,117|123,124]" open[97,125|98,112] text[125,134] open[134,141|135,139|139,140]/ text[141,150] open[150,157|151,155|155,156]/ text[157,162] close[162,179|164,178] text[179,184] attr[193,195|197,204|196,197|204,205]" open[184,206|185,192] text[206,215] open[215,222|216,220|220,221]/ text[222,227] close[227,237|229,236] text[237,242] attr[252,254|256,260|255,256|260,261]" open[242,262|243,251] text[262,271] open[271,278|272,276|276,277]/ text[278,283] close[283,294|285,293] text[294,299] attr[305,307|309,313|308,309|313,314]" open[299,315|300,304] text[315,324] open[324,331|325,329|329,330]/ text[331,336] close[336,343|338,342] text[343,348] attr[356,358|360,366|359,360|366,367]" open[348,368|349,355] text[368,377] open[377,384|378,382|382,383]/ text[384,389] close[389,398|391,397] text[398,403] attr[411,413|415,421|414,415|421,422]" open[403,423|404,410] text[423,432] open[432,439|433,437|437,438]/ text[439,444] close[444,453|446,452] text[453,458] attr[470,472|474,479|473,474|479,480]" open[458,482|459,469|480,481]/ text[482,483] close[483,489|485,488] text[489,490] end=490
```

## parses: tree

```
Document[0,490]
  childNodes: Element[0,489] name="svg" name[1,4] content[5,483] startTag[0,5] endTag[483,489]
    childNodes[0]: Text[5,10] value="\n    "
    childNodes[1]: Element[10,92] name="linearGradient" name[11,25] content[38,75] startTag[10,38] endTag[75,92]
      attributes: Attribute[26,37] name="id" value="linear" name[26,28] value[30,36]
      childNodes[0]: Text[38,47] value="\n        "
      childNodes[1]: Element[47,54] name="stop" selfClosing name[48,52] content[54,54] startTag[47,54]
      childNodes[2]: Text[54,63] value="\n        "
      childNodes[3]: Element[63,70] name="stop" selfClosing name[64,68] content[70,70] startTag[63,70]
      childNodes[4]: Text[70,75] value="\n    "
    childNodes[2]: Text[92,97] value="\n    "
    childNodes[3]: Element[97,179] name="radialGradient" name[98,112] content[125,162] startTag[97,125] endTag[162,179]
      attributes: Attribute[113,124] name="id" value="radial" name[113,115] value[117,123]
      childNodes[0]: Text[125,134] value="\n        "
      childNodes[1]: Element[134,141] name="stop" selfClosing name[135,139] content[141,141] startTag[134,141]
      childNodes[2]: Text[141,150] value="\n        "
      childNodes[3]: Element[150,157] name="stop" selfClosing name[151,155] content[157,157] startTag[150,157]
      childNodes[4]: Text[157,162] value="\n    "
    childNodes[4]: Text[179,184] value="\n    "
    childNodes[5]: Element[184,237] name="pattern" name[185,192] content[206,227] startTag[184,206] endTag[227,237]
      attributes: Attribute[193,205] name="id" value="pattern" name[193,195] value[197,204]
      childNodes[0]: Text[206,215] value="\n        "
      childNodes[1]: Element[215,222] name="rect" selfClosing name[216,220] content[222,222] startTag[215,222]
      childNodes[2]: Text[222,227] value="\n    "
    childNodes[6]: Text[237,242] value="\n    "
    childNodes[7]: Element[242,294] name="clipPath" name[243,251] content[262,283] startTag[242,262] endTag[283,294]
      attributes: Attribute[252,261] name="id" value="clip" name[252,254] value[256,260]
      childNodes[0]: Text[262,271] value="\n        "
      childNodes[1]: Element[271,278] name="path" selfClosing name[272,276] content[278,278] startTag[271,278]
      childNodes[2]: Text[278,283] value="\n    "
    childNodes[8]: Text[294,299] value="\n    "
    childNodes[9]: Element[299,343] name="mask" name[300,304] content[315,336] startTag[299,315] endTag[336,343]
      attributes: Attribute[305,314] name="id" value="mask" name[305,307] value[309,313]
      childNodes[0]: Text[315,324] value="\n        "
      childNodes[1]: Element[324,331] name="rect" selfClosing name[325,329] content[331,331] startTag[324,331]
      childNodes[2]: Text[331,336] value="\n    "
    childNodes[10]: Text[343,348] value="\n    "
    childNodes[11]: Element[348,398] name="marker" name[349,355] content[368,389] startTag[348,368] endTag[389,398]
      attributes: Attribute[356,367] name="id" value="marker" name[356,358] value[360,366]
      childNodes[0]: Text[368,377] value="\n        "
      childNodes[1]: Element[377,384] name="path" selfClosing name[378,382] content[384,384] startTag[377,384]
      childNodes[2]: Text[384,389] value="\n    "
    childNodes[12]: Text[398,403] value="\n    "
    childNodes[13]: Element[403,453] name="symbol" name[404,410] content[423,444] startTag[403,423] endTag[444,453]
      attributes: Attribute[411,422] name="id" value="symbol" name[411,413] value[415,421]
      childNodes[0]: Text[423,432] value="\n        "
      childNodes[1]: Element[432,439] name="rect" selfClosing name[433,437] content[439,439] startTag[432,439]
      childNodes[2]: Text[439,444] value="\n    "
    childNodes[14]: Text[453,458] value="\n    "
    childNodes[15]: Element[458,482] name="solidColor" selfClosing name[459,469] content[482,482] startTag[458,482]
      attributes: Attribute[470,480] name="id" value="color" name[470,472] value[474,479]
    childNodes[16]: Text[482,483] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg>
    <linearGradient id="linear">
        <stop/>
        <stop/>
    </linearGradient>
    <radialGradient id="radial">
        <stop/>
        <stop/>
    </radialGradient>
    <pattern id="pattern">
        <rect/>
    </pattern>
    <clipPath id="clip">
        <path/>
    </clipPath>
    <mask id="mask">
        <rect/>
    </mask>
    <marker id="marker">
        <path/>
    </marker>
    <symbol id="symbol">
        <rect/>
    </symbol>
    <solidColor id="color"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg>
    <linearGradient id="linear">
        <stop/>
        <stop/>
    </linearGradient>
    <radialGradient id="radial">
        <stop/>
        <stop/>
    </radialGradient>
    <pattern id="pattern">
        <rect/>
    </pattern>
    <clipPath id="clip">
        <path/>
    </clipPath>
    <mask id="mask">
        <rect/>
    </mask>
    <marker id="marker">
        <path/>
    </marker>
    <symbol id="symbol">
        <rect/>
    </symbol>
    <solidColor id="color"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
