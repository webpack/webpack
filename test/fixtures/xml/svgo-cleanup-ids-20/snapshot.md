## tokenizes: tokens

```
attr[5,10|12,14|11,12|14,15]" attr[16,22|24,26|23,24|26,27]" attr[28,35|37,46|36,37|46,47]" attr[48,52|54,58|53,54|58,59]" attr[60,65|67,93|66,67|93,94]" open[0,95|1,4] text[95,100] attr[103,109|111,129|110,111|129,130]" open[100,131|101,102] text[131,140] attr[146,147|149,183|148,149|183,184]" attr[185,189|191,195|190,191|195,196]" open[140,198|141,145|196,197]/ text[198,203] close[203,207|205,206] text[207,212] attr[218,219|221,255|220,221|255,256]" attr[257,261|263,275|262,263|275,276]" open[212,278|213,217|276,277]/ text[278,283] open[283,289|284,288] text[289,298] attr[306,308|310,322|309,310|322,323]" attr[324,325|327,328|326,327|328,329]" attr[330,331|333,334|332,333|334,335]" attr[336,341|343,345|342,343|345,346]" attr[347,353|355,357|354,355|357,358]" attr[359,370|372,386|371,372|386,387]" attr[388,415|417,421|416,417|421,422]" open[298,423|299,305] text[423,436] attr[445,458|460,461|459,460|461,462]" attr[463,469|471,489|470,471|489,490]" open[436,492|437,444|490,491]/ text[492,505] attr[520,522|524,535|523,524|535,536]" attr[537,543|545,586|544,545|586,587]" open[505,589|506,519|587,588]/ text[589,602] attr[612,614|616,617|615,616|617,618]" open[602,620|603,611|618,619]/ text[620,633] attr[649,661|663,664|662,663|664,665]" open[633,667|634,648|665,666]/ text[667,680] attr[695,701|703,744|702,703|744,745]" open[680,747|681,694|745,746]/ text[747,760] attr[769,772|774,792|773,774|792,793]" attr[794,800|802,820|801,802|820,821]" open[760,823|761,768|821,822]/ text[823,836] attr[845,847|849,862|848,849|862,863]" attr[864,867|869,887|868,869|887,888]" attr[889,895|897,902|896,897|902,903]" open[836,905|837,844|903,904]/ text[905,914] close[914,923|916,922] text[923,928] close[928,935|930,934] text[935,936] close[936,942|938,941] text[942,943] end=943
```

## parses: tree

```
Document[0,943]
  childNodes: Element[0,942] name="svg" name[1,4] content[95,936] startTag[0,95] endTag[936,942]
    attributes[0]: Attribute[5,15] name="width" value="18" name[5,10] value[12,14]
    attributes[1]: Attribute[16,27] name="height" value="18" name[16,22] value[24,26]
    attributes[2]: Attribute[28,47] name="viewBox" value="0 0 18 18" name[28,35] value[37,46]
    attributes[3]: Attribute[48,59] name="fill" value="none" name[48,52] value[54,58]
    attributes[4]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,100] value="\n    "
    childNodes[1]: Element[100,207] name="g" name[101,102] content[131,203] startTag[100,131] endTag[203,207]
      attributes: Attribute[103,130] name="filter" value="url(#filter0_dust)" name[103,109] value[111,129]
      childNodes[0]: Text[131,140] value="\n        "
      childNodes[1]: Element[140,198] name="path" selfClosing name[141,145] content[198,198] startTag[140,198]
        attributes[0]: Attribute[146,184] name="d" value="M2 8a7 7 0 1 1 14 0A7 7 0 0 1 2 8z" name[146,147] value[149,183]
        attributes[1]: Attribute[185,196] name="fill" value="#fff" name[185,189] value[191,195]
      childNodes[2]: Text[198,203] value="\n    "
    childNodes[2]: Text[207,212] value="\n    "
    childNodes[3]: Element[212,278] name="path" selfClosing name[213,217] content[278,278] startTag[212,278]
      attributes[0]: Attribute[218,256] name="d" value="M4 8a5 5 0 1 1 10 0A5 5 0 0 1 4 8z" name[218,219] value[221,255]
      attributes[1]: Attribute[257,276] name="fill" value="currentColor" name[257,261] value[263,275]
    childNodes[4]: Text[278,283] value="\n    "
    childNodes[5]: Element[283,935] name="defs" name[284,288] content[289,928] startTag[283,289] endTag[928,935]
      childNodes[0]: Text[289,298] value="\n        "
      childNodes[1]: Element[298,923] name="filter" name[299,305] content[423,914] startTag[298,423] endTag[914,923]
        attributes[0]: Attribute[306,323] name="id" value="filter0_dust" name[306,308] value[310,322]
        attributes[1]: Attribute[324,329] name="x" value="0" name[324,325] value[327,328]
        attributes[2]: Attribute[330,335] name="y" value="0" name[330,331] value[333,334]
        attributes[3]: Attribute[336,346] name="width" value="18" name[336,341] value[343,345]
        attributes[4]: Attribute[347,358] name="height" value="18" name[347,353] value[355,357]
        attributes[5]: Attribute[359,387] name="filterUnits" value="userSpaceOnUse" name[359,370] value[372,386]
        attributes[6]: Attribute[388,422] name="color-interpolation-filters" value="sRGB" name[388,415] value[417,421]
        childNodes[0]: Text[423,436] value="\n            "
        childNodes[1]: Element[436,492] name="feFlood" selfClosing name[437,444] content[492,492] startTag[436,492]
          attributes[0]: Attribute[445,462] name="flood-opacity" value="0" name[445,458] value[460,461]
          attributes[1]: Attribute[463,490] name="result" value="BackgroundImageFix" name[463,469] value[471,489]
        childNodes[2]: Text[492,505] value="\n            "
        childNodes[3]: Element[505,589] name="feColorMatrix" selfClosing name[506,519] content[589,589] startTag[505,589]
          attributes[0]: Attribute[520,536] name="in" value="SourceAlpha" name[520,522] value[524,535]
          attributes[1]: Attribute[537,587] name="values" value="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" name[537,543] value[545,586]
        childNodes[4]: Text[589,602] value="\n            "
        childNodes[5]: Element[602,620] name="feOffset" selfClosing name[603,611] content[620,620] startTag[602,620]
          attributes: Attribute[612,618] name="dy" value="1" name[612,614] value[616,617]
        childNodes[6]: Text[620,633] value="\n            "
        childNodes[7]: Element[633,667] name="feGaussianBlur" selfClosing name[634,648] content[667,667] startTag[633,667]
          attributes: Attribute[649,665] name="stdDeviation" value="1" name[649,661] value[663,664]
        childNodes[8]: Text[667,680] value="\n            "
        childNodes[9]: Element[680,747] name="feColorMatrix" selfClosing name[681,694] content[747,747] startTag[680,747]
          attributes: Attribute[695,745] name="values" value="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" name[695,701] value[703,744]
        childNodes[10]: Text[747,760] value="\n            "
        childNodes[11]: Element[760,823] name="feBlend" selfClosing name[761,768] content[823,823] startTag[760,823]
          attributes[0]: Attribute[769,793] name="in2" value="BackgroundImageFix" name[769,772] value[774,792]
          attributes[1]: Attribute[794,821] name="result" value="effect1_dropShadow" name[794,800] value[802,820]
        childNodes[12]: Text[823,836] value="\n            "
        childNodes[13]: Element[836,905] name="feBlend" selfClosing name[837,844] content[905,905] startTag[836,905]
          attributes[0]: Attribute[845,863] name="in" value="SourceGraphic" name[845,847] value[849,862]
          attributes[1]: Attribute[864,888] name="in2" value="effect1_dropShadow" name[864,867] value[869,887]
          attributes[2]: Attribute[889,903] name="result" value="shape" name[889,895] value[897,902]
        childNodes[14]: Text[905,914] value="\n        "
      childNodes[2]: Text[923,928] value="\n    "
    childNodes[6]: Text[935,936] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  width="18" height="18" viewBox="0 0 18 18" fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
    <g filter="url(#filter0_dust)">
        <path d="M2 8a7 7 0 1 1 14 0A7 7 0 0 1 2 8z" fill="#fff"/>
    </g>
    <path d="M4 8a5 5 0 1 1 10 0A5 5 0 0 1 4 8z" fill="currentColor"/>
    <defs>
        <filter
  id="filter0_dust" x="0" y="0" width="18" height="18"
  filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"
>
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix
  in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
/>
            <feOffset dy="1"/>
            <feGaussianBlur stdDeviation="1"/>
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"/>
            <feBlend in2="BackgroundImageFix" result="effect1_dropShadow"/>
            <feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/>
        </filter>
    </defs>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg fill="none" height="18" width="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_dust)"><path fill="#fff" d="M2 8a7 7 0 1114 0 7 7 0 01-14 0"/></g><path fill="currentColor" d="M4 8a5 5 0 1110 0 5 5 0 01-10 0"/><filter height="18" width="18" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" id="filter0_dust" x="0" y="0"><feFlood result="BackgroundImageFix" flood-opacity="0"/><feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dy="1"/><feGaussianBlur stdDeviation="1"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .2 0"/><feBlend result="effect1_dropShadow" in2="BackgroundImageFix"/><feBlend result="shape" in="SourceGraphic" in2="effect1_dropShadow"/></filter></svg>
```

## prints {"mode":"minify"}: code

```
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_dust)">
        <path d="M2 8a7 7 0 1 1 14 0A7 7 0 0 1 2 8z" fill="#fff"/>
    </g>
    <path d="M4 8a5 5 0 1 1 10 0A5 5 0 0 1 4 8z" fill="currentColor"/>
    <defs>
        <filter id="filter0_dust" x="0" y="0" width="18" height="18" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/>
            <feOffset dy="1"/>
            <feGaussianBlur stdDeviation="1"/>
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"/>
            <feBlend in2="BackgroundImageFix" result="effect1_dropShadow"/>
            <feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/>
        </filter>
    </defs>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_dust)">
        <path d="M2 8a7 7 0 1 1 14 0A7 7 0 0 1 2 8z" fill="#fff"/>
    </g>
    <path d="M4 8a5 5 0 1 1 10 0A5 5 0 0 1 4 8z" fill="currentColor"/>
    <defs>
        <filter id="filter0_dust" x="0" y="0" width="18" height="18" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/>
            <feOffset dy="1"/>
            <feGaussianBlur stdDeviation="1"/>
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"/>
            <feBlend in2="BackgroundImageFix" result="effect1_dropShadow"/>
            <feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/>
        </filter>
    </defs>
</svg>

```
