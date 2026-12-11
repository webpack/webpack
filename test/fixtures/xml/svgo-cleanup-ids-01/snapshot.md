## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,94|89,93] text[94,103] attr[119,121|123,134|122,123|134,135]" open[103,136|104,118] text[136,149] attr[155,161|163,165|162,163|165,166]" attr[167,177|179,183|178,179|183,184]" open[149,186|150,154|184,185]/ text[186,199] attr[205,211|213,216|212,213|216,217]" attr[218,228|230,234|229,230|234,235]" open[199,237|200,204|235,236]/ text[237,246] close[246,263|248,262] text[263,272] attr[278,280|282,296|281,282|296,297]" open[272,298|273,277] text[298,335] close[335,342|337,341] text[342,351] attr[357,359|361,368|360,361|368,369]" attr[370,371|373,376|372,373|376,377]" open[351,379|352,356|377,378]/ text[379,388] attr[394,396|398,403|397,398|403,404]" attr[405,406|408,411|407,408|411,412]" open[388,414|389,393|412,413]/ text[414,423] attr[429,431|433,436|432,433|436,437]" attr[438,439|441,444|440,441|444,445]" open[423,447|424,428|445,446]/ text[447,456] attr[462,464|466,469|465,466|469,470]" attr[471,472|474,477|473,474|477,478]" open[456,480|457,461|478,479]/ text[480,485] close[485,492|487,491] text[492,497] attr[500,502|504,508|503,504|508,509]" open[497,510|498,499] text[510,519] attr[527,529|531,540|530,531|540,541]" attr[542,546|548,565|547,548|565,566]" attr[567,569|571,573|570,571|573,574]" attr[575,577|579,581|578,579|581,582]" attr[583,584|586,588|585,586|588,589]" open[519,591|520,526|589,590]/ text[591,600] attr[606,610|612,631|611,612|631,632]" attr[633,634|636,637|635,636|637,638]" attr[639,640|642,643|641,642|643,644]" attr[645,650|652,655|651,652|655,656]" attr[657,663|665,668|664,665|668,669]" open[600,671|601,605|669,670]/ text[671,680] attr[686,696|698,713|697,698|713,714]" open[680,716|681,685|714,715]/ text[716,721] close[721,725|723,724] text[725,730] open[730,733|731,732] text[733,742] attr[748,758|760,775|759,760|775,776]" open[742,778|743,747|776,777]/ text[778,783] close[783,787|785,786] text[787,792] attr[807,817|819,827|818,819|827,828]" attr[829,832|834,838|833,834|838,839]" attr[840,845|847,862|846,847|862,863]" attr[864,868|870,876|869,870|876,877]" attr[878,882|884,895|883,884|895,896]" open[792,898|793,806|896,897]/ text[898,903] attr[908,918|920,924|919,920|924,925]" open[903,927|904,907|925,926]/ text[927,928] close[928,934|930,933] text[934,935] end=935
```

## parses: tree

```
Document[0,935]
  childNodes: Element[0,934] name="svg" name[1,4] content[83,928] startTag[0,83] endTag[928,934]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,492] name="defs" name[89,93] content[94,485] startTag[88,94] endTag[485,492]
      childNodes[0]: Text[94,103] value="\n        "
      childNodes[1]: Element[103,263] name="linearGradient" name[104,118] content[136,246] startTag[103,136] endTag[246,263]
        attributes: Attribute[119,135] name="id" value="gradient001" name[119,121] value[123,134]
        childNodes[0]: Text[136,149] value="\n            "
        childNodes[1]: Element[149,186] name="stop" selfClosing name[150,154] content[186,186] startTag[149,186]
          attributes[0]: Attribute[155,166] name="offset" value="5%" name[155,161] value[163,165]
          attributes[1]: Attribute[167,184] name="stop-color" value="#F60" name[167,177] value[179,183]
        childNodes[2]: Text[186,199] value="\n            "
        childNodes[3]: Element[199,237] name="stop" selfClosing name[200,204] content[237,237] startTag[199,237]
          attributes[0]: Attribute[205,217] name="offset" value="95%" name[205,211] value[213,216]
          attributes[1]: Attribute[218,235] name="stop-color" value="#FF6" name[218,228] value[230,234]
        childNodes[4]: Text[237,246] value="\n        "
      childNodes[2]: Text[263,272] value="\n        "
      childNodes[3]: Element[272,342] name="text" name[273,277] content[298,335] startTag[272,298] endTag[335,342]
        attributes: Attribute[278,297] name="id" value="referencedText" name[278,280] value[282,296]
        childNodes: Text[298,335] value="\n            referenced text\n        "
      childNodes[4]: Text[342,351] value="\n        "
      childNodes[5]: Element[351,379] name="path" selfClosing name[352,356] content[379,379] startTag[351,379]
        attributes[0]: Attribute[357,369] name="id" value="crochet" name[357,359] value[361,368]
        attributes[1]: Attribute[370,377] name="d" value="..." name[370,371] value[373,376]
      childNodes[6]: Text[379,388] value="\n        "
      childNodes[7]: Element[388,414] name="path" selfClosing name[389,393] content[414,414] startTag[388,414]
        attributes[0]: Attribute[394,404] name="id" value="block" name[394,396] value[398,403]
        attributes[1]: Attribute[405,412] name="d" value="..." name[405,406] value[408,411]
      childNodes[8]: Text[414,423] value="\n        "
      childNodes[9]: Element[423,447] name="path" selfClosing name[424,428] content[447,447] startTag[423,447]
        attributes[0]: Attribute[429,437] name="id" value="two" name[429,431] value[433,436]
        attributes[1]: Attribute[438,445] name="d" value="..." name[438,439] value[441,444]
      childNodes[10]: Text[447,456] value="\n        "
      childNodes[11]: Element[456,480] name="path" selfClosing name[457,461] content[480,480] startTag[456,480]
        attributes[0]: Attribute[462,470] name="id" value="two" name[462,464] value[466,469]
        attributes[1]: Attribute[471,478] name="d" value="..." name[471,472] value[474,477]
      childNodes[12]: Text[480,485] value="\n    "
    childNodes[2]: Text[492,497] value="\n    "
    childNodes[3]: Element[497,725] name="g" name[498,499] content[510,721] startTag[497,510] endTag[721,725]
      attributes: Attribute[500,509] name="id" value="g001" name[500,502] value[504,508]
      childNodes[0]: Text[510,519] value="\n        "
      childNodes[1]: Element[519,591] name="circle" selfClosing name[520,526] content[591,591] startTag[519,591]
        attributes[0]: Attribute[527,541] name="id" value="circle001" name[527,529] value[531,540]
        attributes[1]: Attribute[542,566] name="fill" value="url(#gradient001)" name[542,546] value[548,565]
        attributes[2]: Attribute[567,574] name="cx" value="60" name[567,569] value[571,573]
        attributes[3]: Attribute[575,582] name="cy" value="60" name[575,577] value[579,581]
        attributes[4]: Attribute[583,589] name="r" value="50" name[583,584] value[586,588]
      childNodes[2]: Text[591,600] value="\n        "
      childNodes[3]: Element[600,671] name="rect" selfClosing name[601,605] content[671,671] startTag[600,671]
        attributes[0]: Attribute[606,632] name="fill" value="url('#gradient001')" name[606,610] value[612,631]
        attributes[1]: Attribute[633,638] name="x" value="0" name[633,634] value[636,637]
        attributes[2]: Attribute[639,644] name="y" value="0" name[639,640] value[642,643]
        attributes[3]: Attribute[645,656] name="width" value="500" name[645,650] value[652,655]
        attributes[4]: Attribute[657,669] name="height" value="100" name[657,663] value[665,668]
      childNodes[4]: Text[671,680] value="\n        "
      childNodes[5]: Element[680,716] name="tref" selfClosing name[681,685] content[716,716] startTag[680,716]
        attributes: Attribute[686,714] name="xlink:href" value="#referencedText" name[686,696] value[698,713]
      childNodes[6]: Text[716,721] value="\n    "
    childNodes[4]: Text[725,730] value="\n    "
    childNodes[5]: Element[730,787] name="g" name[731,732] content[733,783] startTag[730,733] endTag[783,787]
      childNodes[0]: Text[733,742] value="\n        "
      childNodes[1]: Element[742,778] name="tref" selfClosing name[743,747] content[778,778] startTag[742,778]
        attributes: Attribute[748,776] name="xlink:href" value="#referencedText" name[748,758] value[760,775]
      childNodes[2]: Text[778,783] value="\n    "
    childNodes[6]: Text[787,792] value="\n    "
    childNodes[7]: Element[792,898] name="animateMotion" selfClosing name[793,806] content[898,898] startTag[792,898]
      attributes[0]: Attribute[807,828] name="xlink:href" value="#crochet" name[807,817] value[819,827]
      attributes[1]: Attribute[829,839] name="dur" value="0.5s" name[829,832] value[834,838]
      attributes[2]: Attribute[840,863] name="begin" value="block.mouseover" name[840,845] value[847,862]
      attributes[3]: Attribute[864,877] name="fill" value="freeze" name[864,868] value[870,876]
      attributes[4]: Attribute[878,896] name="path" value="m 0,0 0,-21" name[878,882] value[884,895]
    childNodes[8]: Text[898,903] value="\n    "
    childNodes[9]: Element[903,927] name="use" selfClosing name[904,907] content[927,927] startTag[903,927]
      attributes: Attribute[908,925] name="xlink:href" value="#two" name[908,918] value[920,924]
    childNodes[10]: Text[927,928] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <defs>
        <linearGradient id="gradient001">
            <stop offset="5%" stop-color="#F60"/>
            <stop offset="95%" stop-color="#FF6"/>
        </linearGradient>
        <text id="referencedText">
            referenced text
        </text>
        <path id="crochet" d="..."/>
        <path id="block" d="..."/>
        <path id="two" d="..."/>
        <path id="two" d="..."/>
    </defs>
    <g id="g001">
        <circle id="circle001" fill="url(#gradient001)" cx="60" cy="60" r="50"/>
        <rect fill="url('#gradient001')" x="0" y="0" width="500" height="100"/>
        <tref xlink:href="#referencedText"/>
    </g>
    <g>
        <tref xlink:href="#referencedText"/>
    </g>
    <animateMotion
  xlink:href="#crochet" dur="0.5s" begin="block.mouseover" fill="freeze"
  path="m 0,0 0,-21"
/>
    <use xlink:href="#two"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="gradient001"><stop offset="5%" stop-color="#f60"/><stop offset="95%" stop-color="#ff6"/></linearGradient><text id="referencedText">
            referenced text
        </text><path id="crochet" d="..."/><path id="block" d="..."/><path id="two" d="..."/><path id="two" d="..."/></defs><g id="g001"><circle id="circle001" fill="url(#gradient001)" cx="60" cy="60" r="50"/><rect fill="url('#gradient001')" height="100" width="500" x="0" y="0"/><tref xlink:href="#referencedText"/></g><g><tref xlink:href="#referencedText"/></g><animateMotion xlink:href="#crochet" fill="freeze" begin="block.mouseover" dur="0.5s" path="m 0,0 0,-21"/><use xlink:href="#two"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
        <linearGradient id="gradient001">
            <stop offset="5%" stop-color="#F60"/>
            <stop offset="95%" stop-color="#FF6"/>
        </linearGradient>
        <text id="referencedText">
            referenced text
        </text>
        <path id="crochet" d="..."/>
        <path id="block" d="..."/>
        <path id="two" d="..."/>
        <path id="two" d="..."/>
    </defs>
    <g id="g001">
        <circle id="circle001" fill="url(#gradient001)" cx="60" cy="60" r="50"/>
        <rect fill="url('#gradient001')" x="0" y="0" width="500" height="100"/>
        <tref xlink:href="#referencedText"/>
    </g>
    <g>
        <tref xlink:href="#referencedText"/>
    </g>
    <animateMotion xlink:href="#crochet" dur="0.5s" begin="block.mouseover" fill="freeze" path="m 0,0 0,-21"/>
    <use xlink:href="#two"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
        <linearGradient id="gradient001">
            <stop offset="5%" stop-color="#F60"/>
            <stop offset="95%" stop-color="#FF6"/>
        </linearGradient>
        <text id="referencedText">
            referenced text
        </text>
        <path id="crochet" d="..."/>
        <path id="block" d="..."/>
        <path id="two" d="..."/>
        <path id="two" d="..."/>
    </defs>
    <g id="g001">
        <circle id="circle001" fill="url(#gradient001)" cx="60" cy="60" r="50"/>
        <rect fill="url('#gradient001')" x="0" y="0" width="500" height="100"/>
        <tref xlink:href="#referencedText"/>
    </g>
    <g>
        <tref xlink:href="#referencedText"/>
    </g>
    <animateMotion xlink:href="#crochet" dur="0.5s" begin="block.mouseover" fill="freeze" path="m 0,0 0,-21"/>
    <use xlink:href="#two"/>
</svg>

```
