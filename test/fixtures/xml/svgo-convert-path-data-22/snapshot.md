## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,68] attr[74,83|85,95|84,85|95,96]" attr[97,103|105,110|104,105|110,111]" attr[112,124|126,128|125,126|128,129]" attr[130,134|136,140|135,136|140,141]" attr[142,158|160,164|159,160|164,165]" attr[166,167|169,192|168,169|192,193]" open[68,195|69,73|193,194]/ text[195,198] attr[204,213|215,225|214,215|225,226]" attr[227,233|235,240|234,235|240,241]" attr[242,254|256,258|255,256|258,259]" attr[260,264|266,270|265,266|270,271]" attr[272,288|290,291|289,290|291,292]" attr[293,294|296,319|295,296|319,320]" open[198,322|199,203|320,321]/ text[322,325] attr[331,340|342,352|341,342|352,353]" attr[354,360|362,367|361,362|367,368]" attr[369,381|383,385|382,383|385,386]" attr[387,391|393,397|392,393|397,398]" attr[399,415|417,428|416,417|428,429]" attr[430,431|433,456|432,433|456,457]" open[325,459|326,330|457,458]/ text[459,462] attr[468,477|479,489|478,479|489,490]" attr[491,497|499,503|498,499|503,504]" attr[505,517|519,521|518,519|521,522]" attr[523,527|529,533|528,529|533,534]" attr[535,551|553,558|552,553|558,559]" attr[560,561|563,586|562,563|586,587]" open[462,589|463,467|587,588]/ text[589,592] attr[598,607|609,619|608,609|619,620]" attr[621,627|629,634|628,629|634,635]" attr[636,648|650,652|649,650|652,653]" attr[654,658|660,664|659,660|664,665]" attr[666,682|684,685|683,684|685,686]" attr[687,688|690,713|689,690|713,714]" open[592,716|593,597|714,715]/ text[716,719] attr[725,734|736,746|735,736|746,747]" attr[748,754|756,760|755,756|760,761]" attr[762,774|776,778|775,776|778,779]" attr[780,784|786,790|785,786|790,791]" attr[792,808|810,811|809,810|811,812]" attr[813,830|832,833|831,832|833,834]" attr[835,836|838,867|837,838|867,868]" open[719,870|720,724|868,869]/ text[870,871] close[871,877|873,876] text[877,878] end=878
```

## parses: tree

```
Document[0,878]
  childNodes: Element[0,877] name="svg" name[1,4] content[65,871] startTag[0,65] endTag[871,877]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,68] value="\n  "
    childNodes[1]: Element[68,195] name="path" selfClosing name[69,73] content[195,195] startTag[68,195]
      attributes[0]: Attribute[74,96] name="transform" value="scale(1.8)" name[74,83] value[85,95]
      attributes[1]: Attribute[97,111] name="stroke" value="black" name[97,103] value[105,110]
      attributes[2]: Attribute[112,129] name="stroke-width" value="10" name[112,124] value[126,128]
      attributes[3]: Attribute[130,141] name="fill" value="none" name[130,134] value[136,140]
      attributes[4]: Attribute[142,165] name="stroke-dasharray" value="none" name[142,158] value[160,164]
      attributes[5]: Attribute[166,193] name="d" value="   M  20 20   L  200 20" name[166,167] value[169,192]
    childNodes[2]: Text[195,198] value="\n  "
    childNodes[3]: Element[198,322] name="path" selfClosing name[199,203] content[322,322] startTag[198,322]
      attributes[0]: Attribute[204,226] name="transform" value="scale(1.8)" name[204,213] value[215,225]
      attributes[1]: Attribute[227,241] name="stroke" value="black" name[227,233] value[235,240]
      attributes[2]: Attribute[242,259] name="stroke-width" value="10" name[242,254] value[256,258]
      attributes[3]: Attribute[260,271] name="fill" value="none" name[260,264] value[266,270]
      attributes[4]: Attribute[272,292] name="stroke-dasharray" value="0" name[272,288] value[290,291]
      attributes[5]: Attribute[293,320] name="d" value="   M  20 40   L  200 40" name[293,294] value[296,319]
    childNodes[4]: Text[322,325] value="\n  "
    childNodes[5]: Element[325,459] name="path" selfClosing name[326,330] content[459,459] startTag[325,459]
      attributes[0]: Attribute[331,353] name="transform" value="scale(1.8)" name[331,340] value[342,352]
      attributes[1]: Attribute[354,368] name="stroke" value="black" name[354,360] value[362,367]
      attributes[2]: Attribute[369,386] name="stroke-width" value="20" name[369,381] value[383,385]
      attributes[3]: Attribute[387,398] name="fill" value="none" name[387,391] value[393,397]
      attributes[4]: Attribute[399,429] name="stroke-dasharray" value="5,2,5,5,2,5" name[399,415] value[417,428]
      attributes[5]: Attribute[430,457] name="d" value="   M  20 60   L  200 60" name[430,431] value[433,456]
    childNodes[6]: Text[459,462] value="\n  "
    childNodes[7]: Element[462,589] name="path" selfClosing name[463,467] content[589,589] startTag[462,589]
      attributes[0]: Attribute[468,490] name="transform" value="scale(1.8)" name[468,477] value[479,489]
      attributes[1]: Attribute[491,504] name="stroke" value="blue" name[491,497] value[499,503]
      attributes[2]: Attribute[505,522] name="stroke-width" value="10" name[505,517] value[519,521]
      attributes[3]: Attribute[523,534] name="fill" value="none" name[523,527] value[529,533]
      attributes[4]: Attribute[535,559] name="stroke-dasharray" value="5,2,5" name[535,551] value[553,558]
      attributes[5]: Attribute[560,587] name="d" value="   M  20 60   L  200 60" name[560,561] value[563,586]
    childNodes[8]: Text[589,592] value="\n  "
    childNodes[9]: Element[592,716] name="path" selfClosing name[593,597] content[716,716] startTag[592,716]
      attributes[0]: Attribute[598,620] name="transform" value="scale(1.8)" name[598,607] value[609,619]
      attributes[1]: Attribute[621,635] name="stroke" value="black" name[621,627] value[629,634]
      attributes[2]: Attribute[636,653] name="stroke-width" value="10" name[636,648] value[650,652]
      attributes[3]: Attribute[654,665] name="fill" value="none" name[654,658] value[660,664]
      attributes[4]: Attribute[666,686] name="stroke-dasharray" value="2" name[666,682] value[684,685]
      attributes[5]: Attribute[687,714] name="d" value="   M  20 80   L  200 80" name[687,688] value[690,713]
    childNodes[10]: Text[716,719] value="\n  "
    childNodes[11]: Element[719,870] name="path" selfClosing name[720,724] content[870,870] startTag[719,870]
      attributes[0]: Attribute[725,747] name="transform" value="scale(1.8)" name[725,734] value[736,746]
      attributes[1]: Attribute[748,761] name="stroke" value="blue" name[748,754] value[756,760]
      attributes[2]: Attribute[762,779] name="stroke-width" value="10" name[762,774] value[776,778]
      attributes[3]: Attribute[780,791] name="fill" value="none" name[780,784] value[786,790]
      attributes[4]: Attribute[792,812] name="stroke-dasharray" value="2" name[792,808] value[810,811]
      attributes[5]: Attribute[813,834] name="stroke-dashoffset" value="2" name[813,830] value[832,833]
      attributes[6]: Attribute[835,868] name="d" value="         M  20 90   L  200 90" name[835,836] value[838,867]
    childNodes[12]: Text[870,871] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <path
  transform="scale(1.8)" stroke="black" stroke-width="10" fill="none"
  stroke-dasharray="none" d="   M  20 20   L  200 20"
/>
  <path
  transform="scale(1.8)" stroke="black" stroke-width="10" fill="none"
  stroke-dasharray="0" d="   M  20 40   L  200 40"
/>
  <path
  transform="scale(1.8)" stroke="black" stroke-width="20" fill="none"
  stroke-dasharray="5,2,5,5,2,5" d="   M  20 60   L  200 60"
/>
  <path
  transform="scale(1.8)" stroke="blue" stroke-width="10" fill="none"
  stroke-dasharray="5,2,5" d="   M  20 60   L  200 60"
/>
  <path
  transform="scale(1.8)" stroke="black" stroke-width="10" fill="none"
  stroke-dasharray="2" d="   M  20 80   L  200 80"
/>
  <path
  transform="scale(1.8)" stroke="blue" stroke-width="10" fill="none"
  stroke-dasharray="2" stroke-dashoffset="2" d="         M  20 90   L  200 90"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg height="360" width="480" xmlns="http://www.w3.org/2000/svg"><path d="M20 20h180" fill="none" stroke="#000" stroke-width="10" transform="scale(1.8)"/><path d="M20 40h180" fill="none" stroke="#000" stroke-width="10" transform="scale(1.8)" stroke-dasharray="0"/><path d="M20 60h180" fill="none" stroke="#000" stroke-width="20" transform="scale(1.8)" stroke-dasharray="5,2,5,5,2,5"/><path d="M20 60h180" fill="none" stroke="blue" stroke-width="10" transform="scale(1.8)" stroke-dasharray="5,2,5"/><path d="M20 80h180" fill="none" stroke="#000" stroke-width="10" transform="scale(1.8)" stroke-dasharray="2"/><path d="M20 90h180" fill="none" stroke="blue" stroke-width="10" transform="scale(1.8)" stroke-dasharray="2" stroke-dashoffset="2"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <path transform="scale(1.8)" stroke="black" stroke-width="10" fill="none" stroke-dasharray="none" d="   M  20 20   L  200 20"/>
  <path transform="scale(1.8)" stroke="black" stroke-width="10" fill="none" stroke-dasharray="0" d="   M  20 40   L  200 40"/>
  <path transform="scale(1.8)" stroke="black" stroke-width="20" fill="none" stroke-dasharray="5,2,5,5,2,5" d="   M  20 60   L  200 60"/>
  <path transform="scale(1.8)" stroke="blue" stroke-width="10" fill="none" stroke-dasharray="5,2,5" d="   M  20 60   L  200 60"/>
  <path transform="scale(1.8)" stroke="black" stroke-width="10" fill="none" stroke-dasharray="2" d="   M  20 80   L  200 80"/>
  <path transform="scale(1.8)" stroke="blue" stroke-width="10" fill="none" stroke-dasharray="2" stroke-dashoffset="2" d="         M  20 90   L  200 90"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <path transform="scale(1.8)" stroke="black" stroke-width="10" fill="none" stroke-dasharray="none" d="   M  20 20   L  200 20"/>
  <path transform="scale(1.8)" stroke="black" stroke-width="10" fill="none" stroke-dasharray="0" d="   M  20 40   L  200 40"/>
  <path transform="scale(1.8)" stroke="black" stroke-width="20" fill="none" stroke-dasharray="5,2,5,5,2,5" d="   M  20 60   L  200 60"/>
  <path transform="scale(1.8)" stroke="blue" stroke-width="10" fill="none" stroke-dasharray="5,2,5" d="   M  20 60   L  200 60"/>
  <path transform="scale(1.8)" stroke="black" stroke-width="10" fill="none" stroke-dasharray="2" d="   M  20 80   L  200 80"/>
  <path transform="scale(1.8)" stroke="blue" stroke-width="10" fill="none" stroke-dasharray="2" stroke-dashoffset="2" d="         M  20 90   L  200 90"/>
</svg>

```
