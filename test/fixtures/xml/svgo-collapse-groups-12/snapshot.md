## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,54|56,60|55,56|60,61]" open[45,62|46,47] text[62,71] attr[74,76|78,82|77,78|82,83]" open[71,84|72,73] text[84,97] attr[103,105|107,110|106,107|110,111]" attr[112,113|115,118|114,115|118,119]" open[97,121|98,102|119,120]/ text[121,130] close[130,134|132,133] text[134,139] close[139,143|141,142] text[143,148] open[148,151|149,150] text[151,160] attr[169,171|173,179|172,173|179,180]" attr[181,194|196,206|195,196|206,207]" attr[208,214|216,223|215,216|223,224]" attr[225,228|230,234|229,230|234,235]" attr[236,241|243,257|242,243|257,258]" open[160,260|161,168|258,259]/ text[260,269] attr[275,276|278,281|277,278|281,282]" attr[283,287|289,296|288,289|296,297]" open[269,299|270,274|297,298]/ text[299,308] attr[314,315|317,320|316,317|320,321]" attr[322,326|328,335|327,328|335,336]" open[308,338|309,313|336,337]/ text[338,347] attr[353,354|356,359|355,356|359,360]" attr[361,365|367,374|366,367|374,375]" open[347,377|348,352|375,376]/ text[377,382] close[382,386|384,385] text[386,391] attr[394,403|405,421|404,405|421,422]" open[391,423|392,393] text[423,432] attr[440,456|458,461|457,458|461,462]" attr[463,464|466,468|465,466|468,469]" attr[470,476|478,485|477,478|485,486]" attr[487,491|493,497|492,493|497,498]" attr[499,511|513,514|512,513|514,515]" attr[516,530|532,537|531,532|537,538]" open[432,539|433,439] text[539,552] attr[561,574|576,593|575,576|593,594]" attr[595,601|603,610|602,603|610,611]" attr[612,615|617,621|616,617|621,622]" attr[623,631|633,636|632,633|636,637]" attr[638,646|648,654|647,648|654,655]" attr[656,660|662,668|661,662|668,669]" attr[670,680|682,701|681,682|701,702]" attr[703,714|716,726|715,716|726,727]" attr[728,733|735,736|734,735|736,737]" open[552,739|553,560|737,738]/ text[739,752] attr[770,783|785,794|784,785|794,795]" attr[796,800|802,808|801,802|808,809]" attr[810,816|818,827|817,818|827,828]" attr[829,837|839,847|838,839|847,848]" attr[849,857|859,865|858,859|865,866]" attr[867,870|872,876|871,872|876,877]" attr[878,889|891,901|890,891|901,902]" attr[903,908|910,911|909,910|911,912]" open[752,914|753,769|912,913]/ text[914,923] close[923,932|925,931] text[932,937] close[937,941|939,940] text[941,942] close[942,948|944,947] text[948,949] end=949
```

## parses: tree

```
Document[0,949]
  childNodes: Element[0,948] name="svg" name[1,4] content[40,942] startTag[0,40] endTag[942,948]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,143] name="g" name[46,47] content[62,139] startTag[45,62] endTag[139,143]
      attributes: Attribute[48,61] name="stroke" value="#000" name[48,54] value[56,60]
      childNodes[0]: Text[62,71] value="\n        "
      childNodes[1]: Element[71,134] name="g" name[72,73] content[84,130] startTag[71,84] endTag[130,134]
        attributes: Attribute[74,83] name="id" value="star" name[74,76] value[78,82]
        childNodes[0]: Text[84,97] value="\n            "
        childNodes[1]: Element[97,121] name="path" selfClosing name[98,102] content[121,121] startTag[97,121]
          attributes[0]: Attribute[103,111] name="id" value="bar" name[103,105] value[107,110]
          attributes[1]: Attribute[112,119] name="d" value="..." name[112,113] value[115,118]
        childNodes[2]: Text[121,130] value="\n        "
      childNodes[2]: Text[134,139] value="\n    "
    childNodes[2]: Text[143,148] value="\n    "
    childNodes[3]: Element[148,386] name="g" name[149,150] content[151,382] startTag[148,151] endTag[382,386]
      childNodes[0]: Text[151,160] value="\n        "
      childNodes[1]: Element[160,260] name="animate" selfClosing name[161,168] content[260,260] startTag[160,260]
        attributes[0]: Attribute[169,180] name="id" value="frame0" name[169,171] value[173,179]
        attributes[1]: Attribute[181,207] name="attributeName" value="visibility" name[181,194] value[196,206]
        attributes[2]: Attribute[208,224] name="values" value="visible" name[208,214] value[216,223]
        attributes[3]: Attribute[225,235] name="dur" value="33ms" name[225,228] value[230,234]
        attributes[4]: Attribute[236,258] name="begin" value="0s;frame27.end" name[236,241] value[243,257]
      childNodes[2]: Text[260,269] value="\n        "
      childNodes[3]: Element[269,299] name="path" selfClosing name[270,274] content[299,299] startTag[269,299]
        attributes[0]: Attribute[275,282] name="d" value="..." name[275,276] value[278,281]
        attributes[1]: Attribute[283,297] name="fill" value="#272727" name[283,287] value[289,296]
      childNodes[4]: Text[299,308] value="\n        "
      childNodes[5]: Element[308,338] name="path" selfClosing name[309,313] content[338,338] startTag[308,338]
        attributes[0]: Attribute[314,321] name="d" value="..." name[314,315] value[317,320]
        attributes[1]: Attribute[322,336] name="fill" value="#404040" name[322,326] value[328,335]
      childNodes[6]: Text[338,347] value="\n        "
      childNodes[7]: Element[347,377] name="path" selfClosing name[348,352] content[377,377] startTag[347,377]
        attributes[0]: Attribute[353,360] name="d" value="..." name[353,354] value[356,359]
        attributes[1]: Attribute[361,375] name="fill" value="#2d2d2d" name[361,365] value[367,374]
      childNodes[8]: Text[377,382] value="\n    "
    childNodes[4]: Text[386,391] value="\n    "
    childNodes[5]: Element[391,941] name="g" name[392,393] content[423,937] startTag[391,423] endTag[937,941]
      attributes: Attribute[394,422] name="transform" value="rotate(-90 25 0)" name[394,403] value[405,421]
      childNodes[0]: Text[423,432] value="\n        "
      childNodes[1]: Element[432,932] name="circle" name[433,439] content[539,923] startTag[432,539] endTag[923,932]
        attributes[0]: Attribute[440,462] name="stroke-dasharray" value="110" name[440,456] value[458,461]
        attributes[1]: Attribute[463,469] name="r" value="20" name[463,464] value[466,468]
        attributes[2]: Attribute[470,486] name="stroke" value="#10cfbd" name[470,476] value[478,485]
        attributes[3]: Attribute[487,498] name="fill" value="none" name[487,491] value[493,497]
        attributes[4]: Attribute[499,515] name="stroke-width" value="3" name[499,511] value[513,514]
        attributes[5]: Attribute[516,538] name="stroke-linecap" value="round" name[516,530] value[532,537]
        childNodes[0]: Text[539,552] value="\n            "
        childNodes[1]: Element[552,739] name="animate" selfClosing name[553,560] content[739,739] startTag[552,739]
          attributes[0]: Attribute[561,594] name="attributeName" value="stroke-dashoffset" name[561,574] value[576,593]
          attributes[1]: Attribute[595,611] name="values" value="360;140" name[595,601] value[603,610]
          attributes[2]: Attribute[612,622] name="dur" value="2.2s" name[612,615] value[617,621]
          attributes[3]: Attribute[623,637] name="keyTimes" value="0;1" name[623,631] value[633,636]
          attributes[4]: Attribute[638,655] name="calcMode" value="spline" name[638,646] value[648,654]
          attributes[5]: Attribute[656,669] name="fill" value="freeze" name[656,660] value[662,668]
          attributes[6]: Attribute[670,702] name="keySplines" value="0.41,0.314,0.8,0.54" name[670,680] value[682,701]
          attributes[7]: Attribute[703,727] name="repeatCount" value="indefinite" name[703,714] value[716,726]
          attributes[8]: Attribute[728,737] name="begin" value="0" name[728,733] value[735,736]
        childNodes[2]: Text[739,752] value="\n            "
        childNodes[3]: Element[752,914] name="animateTransform" selfClosing name[753,769] content[914,914] startTag[752,914]
          attributes[0]: Attribute[770,795] name="attributeName" value="transform" name[770,783] value[785,794]
          attributes[1]: Attribute[796,809] name="type" value="rotate" name[796,800] value[802,808]
          attributes[2]: Attribute[810,828] name="values" value="0;274;360" name[810,816] value[818,827]
          attributes[3]: Attribute[829,848] name="keyTimes" value="0;0.74;1" name[829,837] value[839,847]
          attributes[4]: Attribute[849,866] name="calcMode" value="linear" name[849,857] value[859,865]
          attributes[5]: Attribute[867,877] name="dur" value="2.2s" name[867,870] value[872,876]
          attributes[6]: Attribute[878,902] name="repeatCount" value="indefinite" name[878,889] value[891,901]
          attributes[7]: Attribute[903,912] name="begin" value="0" name[903,908] value[910,911]
        childNodes[4]: Text[914,923] value="\n        "
      childNodes[2]: Text[932,937] value="\n    "
    childNodes[6]: Text[941,942] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g stroke="#000">
        <g id="star">
            <path id="bar" d="..."/>
        </g>
    </g>
    <g>
        <animate
  id="frame0" attributeName="visibility" values="visible" dur="33ms"
  begin="0s;frame27.end"
/>
        <path d="..." fill="#272727"/>
        <path d="..." fill="#404040"/>
        <path d="..." fill="#2d2d2d"/>
    </g>
    <g transform="rotate(-90 25 0)">
        <circle
  stroke-dasharray="110" r="20" stroke="#10cfbd" fill="none" stroke-width="3"
  stroke-linecap="round"
>
            <animate
  attributeName="stroke-dashoffset" values="360;140" dur="2.2s" keyTimes="0;1"
  calcMode="spline" fill="freeze" keySplines="0.41,0.314,0.8,0.54"
  repeatCount="indefinite" begin="0"
/>
            <animateTransform
  attributeName="transform" type="rotate" values="0;274;360" keyTimes="0;0.74;1"
  calcMode="linear" dur="2.2s" repeatCount="indefinite" begin="0"
/>
        </circle>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g stroke="#000"><g id="star"><path d="..." id="bar"/></g></g><g><animate attributeName="visibility" begin="0s;frame27.end" dur="33ms" id="frame0" values="visible"/><path fill="#272727" d="..."/><path fill="#404040" d="..."/><path fill="#2d2d2d" d="..."/></g><g transform="rotate(-90 25 0)"><circle fill="none" stroke="#10cfbd" r="20" stroke-dasharray="110" stroke-linecap="round" stroke-width="3">
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="0" dur="2.2s" values="360;140" calcMode="spline" keyTimes="0;1" repeatCount="indefinite" keySplines="0.41,0.314,0.8,0.54"/>
            <animateTransform attributeName="transform" begin="0" dur="2.2s" values="0;274;360" calcMode="linear" keyTimes="0;0.74;1" repeatCount="indefinite" type="rotate"/>
        </circle></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g stroke="#000">
        <g id="star">
            <path id="bar" d="..."/>
        </g>
    </g>
    <g>
        <animate id="frame0" attributeName="visibility" values="visible" dur="33ms" begin="0s;frame27.end"/>
        <path d="..." fill="#272727"/>
        <path d="..." fill="#404040"/>
        <path d="..." fill="#2d2d2d"/>
    </g>
    <g transform="rotate(-90 25 0)">
        <circle stroke-dasharray="110" r="20" stroke="#10cfbd" fill="none" stroke-width="3" stroke-linecap="round">
            <animate attributeName="stroke-dashoffset" values="360;140" dur="2.2s" keyTimes="0;1" calcMode="spline" fill="freeze" keySplines="0.41,0.314,0.8,0.54" repeatCount="indefinite" begin="0"/>
            <animateTransform attributeName="transform" type="rotate" values="0;274;360" keyTimes="0;0.74;1" calcMode="linear" dur="2.2s" repeatCount="indefinite" begin="0"/>
        </circle>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g stroke="#000">
        <g id="star">
            <path id="bar" d="..."/>
        </g>
    </g>
    <g>
        <animate id="frame0" attributeName="visibility" values="visible" dur="33ms" begin="0s;frame27.end"/>
        <path d="..." fill="#272727"/>
        <path d="..." fill="#404040"/>
        <path d="..." fill="#2d2d2d"/>
    </g>
    <g transform="rotate(-90 25 0)">
        <circle stroke-dasharray="110" r="20" stroke="#10cfbd" fill="none" stroke-width="3" stroke-linecap="round">
            <animate attributeName="stroke-dashoffset" values="360;140" dur="2.2s" keyTimes="0;1" calcMode="spline" fill="freeze" keySplines="0.41,0.314,0.8,0.54" repeatCount="indefinite" begin="0"/>
            <animateTransform attributeName="transform" type="rotate" values="0;274;360" keyTimes="0;0.74;1" calcMode="linear" dur="2.2s" repeatCount="indefinite" begin="0"/>
        </circle>
    </g>
</svg>

```
