## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,51|46,50] text[51,60] attr[63,65|67,71|66,67|71,72]" open[60,73|61,62] text[73,86] attr[92,109|111,112|110,111|112,113]" attr[114,119|121,124|120,121|124,125]" attr[126,132|134,137|133,134|137,138]" open[86,140|87,91|138,139]/ text[140,149] close[149,153|151,152] text[153,158] close[158,165|160,164] text[165,170] attr[178,182|184,187|183,184|187,188]" attr[189,201|203,204|202,203|204,205]" attr[206,223|225,226|224,225|226,227]" attr[228,230|232,234|231,232|234,235]" attr[236,238|240,242|239,240|242,243]" attr[244,245|247,249|246,247|249,250]" open[170,252|171,177|250,251]/ text[252,257] attr[265,269|271,274|270,271|274,275]" attr[276,282|284,288|283,284|288,289]" attr[290,302|304,305|303,304|305,306]" attr[307,324|326,327|325,326|327,328]" attr[329,343|345,346|344,345|346,347]" attr[348,350|352,354|351,352|354,355]" attr[356,358|360,362|359,360|362,363]" attr[364,365|367,369|366,367|369,370]" open[257,372|258,264|370,371]/ text[372,377] attr[385,389|391,394|390,391|394,395]" attr[396,402|404,408|403,404|408,409]" attr[410,422|424,425|423,424|425,426]" attr[427,444|446,447|445,446|447,448]" attr[449,451|453,455|452,453|455,456]" attr[457,459|461,463|460,461|463,464]" attr[465,466|468,470|467,468|470,471]" open[377,473|378,384|471,472]/ text[473,478] attr[486,490|492,495|491,492|495,496]" attr[497,503|505,509|504,505|509,510]" attr[511,523|525,526|524,525|526,527]" attr[528,545|547,548|546,547|548,549]" attr[550,552|554,556|553,554|556,557]" attr[558,560|562,564|561,562|564,565]" attr[566,567|569,571|568,569|571,572]" open[478,574|479,485|572,573]/ text[574,579] attr[582,588|590,594|589,590|594,595]" attr[596,608|610,611|609,610|611,612]" open[579,613|580,581] text[613,622] attr[630,634|636,639|635,636|639,640]" attr[641,647|649,652|648,649|652,653]" attr[654,666|668,669|667,668|669,670]" attr[671,688|690,691|689,690|691,692]" attr[693,695|697,699|696,697|699,700]" attr[701,703|705,707|704,705|707,708]" attr[709,710|712,714|711,712|714,715]" open[622,717|623,629|715,716]/ text[717,726] attr[734,738|740,743|739,740|743,744]" attr[745,762|764,765|763,764|765,766]" attr[767,769|771,773|770,771|773,774]" attr[775,777|779,781|778,779|781,782]" attr[783,784|786,788|785,786|788,789]" open[726,791|727,733|789,790]/ text[791,796] close[796,800|798,799] text[800,805] attr[808,814|816,820|815,816|820,821]" open[805,822|806,807] text[822,831] attr[839,843|845,848|844,845|848,849]" attr[850,862|864,865|863,864|865,866]" attr[867,884|886,887|885,886|887,888]" attr[889,891|893,895|892,893|895,896]" attr[897,899|901,903|900,901|903,904]" attr[905,906|908,910|907,908|910,911]" open[831,913|832,838|911,912]/ text[913,922] attr[930,934|936,939|935,936|939,940]" attr[941,947|949,953|948,949|953,954]" attr[955,972|974,975|973,974|975,976]" attr[977,979|981,983|980,981|983,984]" attr[985,987|989,991|988,989|991,992]" attr[993,994|996,998|995,996|998,999]" open[922,1001|923,929|999,1000]/ text[1001,1006] close[1006,1010|1008,1009] text[1010,1011] close[1011,1017|1013,1016] text[1017,1018] end=1018
```

## parses: tree

```
Document[0,1018]
  childNodes: Element[0,1017] name="svg" name[1,4] content[40,1011] startTag[0,40] endTag[1011,1017]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,165] name="defs" name[46,50] content[51,158] startTag[45,51] endTag[158,165]
      childNodes[0]: Text[51,60] value="\n        "
      childNodes[1]: Element[60,153] name="g" name[61,62] content[73,149] startTag[60,73] endTag[149,153]
        attributes: Attribute[63,72] name="id" value="test" name[63,65] value[67,71]
        childNodes[0]: Text[73,86] value="\n            "
        childNodes[1]: Element[86,140] name="rect" selfClosing name[87,91] content[140,140] startTag[86,140]
          attributes[0]: Attribute[92,113] name="stroke-dashoffset" value="5" name[92,109] value[111,112]
          attributes[1]: Attribute[114,125] name="width" value="100" name[114,119] value[121,124]
          attributes[2]: Attribute[126,138] name="height" value="100" name[126,132] value[134,137]
        childNodes[2]: Text[140,149] value="\n        "
      childNodes[2]: Text[153,158] value="\n    "
    childNodes[2]: Text[165,170] value="\n    "
    childNodes[3]: Element[170,252] name="circle" selfClosing name[171,177] content[252,252] startTag[170,252]
      attributes[0]: Attribute[178,188] name="fill" value="red" name[178,182] value[184,187]
      attributes[1]: Attribute[189,205] name="stroke-width" value="6" name[189,201] value[203,204]
      attributes[2]: Attribute[206,227] name="stroke-dashoffset" value="5" name[206,223] value[225,226]
      attributes[3]: Attribute[228,235] name="cx" value="60" name[228,230] value[232,234]
      attributes[4]: Attribute[236,243] name="cy" value="60" name[236,238] value[240,242]
      attributes[5]: Attribute[244,250] name="r" value="50" name[244,245] value[247,249]
    childNodes[4]: Text[252,257] value="\n    "
    childNodes[5]: Element[257,372] name="circle" selfClosing name[258,264] content[372,372] startTag[257,372]
      attributes[0]: Attribute[265,275] name="fill" value="red" name[265,269] value[271,274]
      attributes[1]: Attribute[276,289] name="stroke" value="#000" name[276,282] value[284,288]
      attributes[2]: Attribute[290,306] name="stroke-width" value="6" name[290,302] value[304,305]
      attributes[3]: Attribute[307,328] name="stroke-dashoffset" value="5" name[307,324] value[326,327]
      attributes[4]: Attribute[329,347] name="stroke-opacity" value="0" name[329,343] value[345,346]
      attributes[5]: Attribute[348,355] name="cx" value="60" name[348,350] value[352,354]
      attributes[6]: Attribute[356,363] name="cy" value="60" name[356,358] value[360,362]
      attributes[7]: Attribute[364,370] name="r" value="50" name[364,365] value[367,369]
    childNodes[6]: Text[372,377] value="\n    "
    childNodes[7]: Element[377,473] name="circle" selfClosing name[378,384] content[473,473] startTag[377,473]
      attributes[0]: Attribute[385,395] name="fill" value="red" name[385,389] value[391,394]
      attributes[1]: Attribute[396,409] name="stroke" value="#000" name[396,402] value[404,408]
      attributes[2]: Attribute[410,426] name="stroke-width" value="0" name[410,422] value[424,425]
      attributes[3]: Attribute[427,448] name="stroke-dashoffset" value="5" name[427,444] value[446,447]
      attributes[4]: Attribute[449,456] name="cx" value="60" name[449,451] value[453,455]
      attributes[5]: Attribute[457,464] name="cy" value="60" name[457,459] value[461,463]
      attributes[6]: Attribute[465,471] name="r" value="50" name[465,466] value[468,470]
    childNodes[8]: Text[473,478] value="\n    "
    childNodes[9]: Element[478,574] name="circle" selfClosing name[479,485] content[574,574] startTag[478,574]
      attributes[0]: Attribute[486,496] name="fill" value="red" name[486,490] value[492,495]
      attributes[1]: Attribute[497,510] name="stroke" value="#000" name[497,503] value[505,509]
      attributes[2]: Attribute[511,527] name="stroke-width" value="6" name[511,523] value[525,526]
      attributes[3]: Attribute[528,549] name="stroke-dashoffset" value="5" name[528,545] value[547,548]
      attributes[4]: Attribute[550,557] name="cx" value="60" name[550,552] value[554,556]
      attributes[5]: Attribute[558,565] name="cy" value="60" name[558,560] value[562,564]
      attributes[6]: Attribute[566,572] name="r" value="50" name[566,567] value[569,571]
    childNodes[10]: Text[574,579] value="\n    "
    childNodes[11]: Element[579,800] name="g" name[580,581] content[613,796] startTag[579,613] endTag[796,800]
      attributes[0]: Attribute[582,595] name="stroke" value="#000" name[582,588] value[590,594]
      attributes[1]: Attribute[596,612] name="stroke-width" value="6" name[596,608] value[610,611]
      childNodes[0]: Text[613,622] value="\n        "
      childNodes[1]: Element[622,717] name="circle" selfClosing name[623,629] content[717,717] startTag[622,717]
        attributes[0]: Attribute[630,640] name="fill" value="red" name[630,634] value[636,639]
        attributes[1]: Attribute[641,653] name="stroke" value="red" name[641,647] value[649,652]
        attributes[2]: Attribute[654,670] name="stroke-width" value="0" name[654,666] value[668,669]
        attributes[3]: Attribute[671,692] name="stroke-dashoffset" value="5" name[671,688] value[690,691]
        attributes[4]: Attribute[693,700] name="cx" value="60" name[693,695] value[697,699]
        attributes[5]: Attribute[701,708] name="cy" value="60" name[701,703] value[705,707]
        attributes[6]: Attribute[709,715] name="r" value="50" name[709,710] value[712,714]
      childNodes[2]: Text[717,726] value="\n        "
      childNodes[3]: Element[726,791] name="circle" selfClosing name[727,733] content[791,791] startTag[726,791]
        attributes[0]: Attribute[734,744] name="fill" value="red" name[734,738] value[740,743]
        attributes[1]: Attribute[745,766] name="stroke-dashoffset" value="5" name[745,762] value[764,765]
        attributes[2]: Attribute[767,774] name="cx" value="60" name[767,769] value[771,773]
        attributes[3]: Attribute[775,782] name="cy" value="60" name[775,777] value[779,781]
        attributes[4]: Attribute[783,789] name="r" value="50" name[783,784] value[786,788]
      childNodes[4]: Text[791,796] value="\n    "
    childNodes[12]: Text[800,805] value="\n    "
    childNodes[13]: Element[805,1010] name="g" name[806,807] content[822,1006] startTag[805,822] endTag[1006,1010]
      attributes: Attribute[808,821] name="stroke" value="#000" name[808,814] value[816,820]
      childNodes[0]: Text[822,831] value="\n        "
      childNodes[1]: Element[831,913] name="circle" selfClosing name[832,838] content[913,913] startTag[831,913]
        attributes[0]: Attribute[839,849] name="fill" value="red" name[839,843] value[845,848]
        attributes[1]: Attribute[850,866] name="stroke-width" value="0" name[850,862] value[864,865]
        attributes[2]: Attribute[867,888] name="stroke-dashoffset" value="5" name[867,884] value[886,887]
        attributes[3]: Attribute[889,896] name="cx" value="60" name[889,891] value[893,895]
        attributes[4]: Attribute[897,904] name="cy" value="60" name[897,899] value[901,903]
        attributes[5]: Attribute[905,911] name="r" value="50" name[905,906] value[908,910]
      childNodes[2]: Text[913,922] value="\n        "
      childNodes[3]: Element[922,1001] name="circle" selfClosing name[923,929] content[1001,1001] startTag[922,1001]
        attributes[0]: Attribute[930,940] name="fill" value="red" name[930,934] value[936,939]
        attributes[1]: Attribute[941,954] name="stroke" value="none" name[941,947] value[949,953]
        attributes[2]: Attribute[955,976] name="stroke-dashoffset" value="5" name[955,972] value[974,975]
        attributes[3]: Attribute[977,984] name="cx" value="60" name[977,979] value[981,983]
        attributes[4]: Attribute[985,992] name="cy" value="60" name[985,987] value[989,991]
        attributes[5]: Attribute[993,999] name="r" value="50" name[993,994] value[996,998]
      childNodes[4]: Text[1001,1006] value="\n    "
    childNodes[14]: Text[1010,1011] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <g id="test">
            <rect stroke-dashoffset="5" width="100" height="100"/>
        </g>
    </defs>
    <circle
  fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"
/>
    <circle
  fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5"
  stroke-opacity="0" cx="60" cy="60" r="50"
/>
    <circle
  fill="red" stroke="#000" stroke-width="0" stroke-dashoffset="5" cx="60"
  cy="60" r="50"
/>
    <circle
  fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" cx="60"
  cy="60" r="50"
/>
    <g stroke="#000" stroke-width="6">
        <circle
  fill="red" stroke="red" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60"
  r="50"
/>
        <circle fill="red" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    </g>
    <g stroke="#000">
        <circle
  fill="red" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"
/>
        <circle fill="red" stroke="none" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><g id="test"><path stroke-dashoffset="5" d="M0 0h100v100H0z"/></g></defs><circle cx="60" cy="60" r="50" fill="red"/><circle cx="60" cy="60" r="50" fill="red" stroke="#000" stroke-dashoffset="5" stroke-width="6" stroke-opacity="0"/><circle cx="60" cy="60" r="50" fill="red"/><circle cx="60" cy="60" r="50" fill="red" stroke="#000" stroke-dashoffset="5" stroke-width="6"/><g fill="red" stroke="#000" stroke-width="6"><circle cx="60" cy="60" r="50" stroke="none"/><circle cx="60" cy="60" r="50" stroke-dashoffset="5"/></g><g fill="red"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="50"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <g id="test">
            <rect stroke-dashoffset="5" width="100" height="100"/>
        </g>
    </defs>
    <circle fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <g stroke="#000" stroke-width="6">
        <circle fill="red" stroke="red" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
        <circle fill="red" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    </g>
    <g stroke="#000">
        <circle fill="red" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
        <circle fill="red" stroke="none" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
        <g id="test">
            <rect stroke-dashoffset="5" width="100" height="100"/>
        </g>
    </defs>
    <circle fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <g stroke="#000" stroke-width="6">
        <circle fill="red" stroke="red" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
        <circle fill="red" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    </g>
    <g stroke="#000">
        <circle fill="red" stroke-width="0" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
        <circle fill="red" stroke="none" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    </g>
</svg>

```
