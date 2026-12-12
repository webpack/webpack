## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] open[98,104|99,103] text[104,109] attr[125,127|129,136|128,129|136,137]" attr[138,140|142,143|141,142|143,144]" attr[145,147|149,150|148,149|150,151]" attr[152,154|156,157|155,156|157,158]" attr[159,161|163,164|162,163|164,165]" open[109,166|110,124] text[166,173] attr[179,185|187,188|186,187|188,189]" attr[190,200|202,205|201,202|205,206]" open[173,209|174,178|207,208]/ text[209,216] attr[222,228|230,233|229,230|233,234]" attr[235,245|247,251|246,247|251,252]" open[216,255|217,221|253,254]/ text[255,262] attr[268,274|276,279|275,276|279,280]" attr[281,291|293,297|292,293|297,298]" open[262,301|263,267|299,300]/ text[301,308] attr[314,320|322,325|321,322|325,326]" attr[327,337|339,344|338,339|344,345]" open[308,348|309,313|346,347]/ text[348,353] close[353,370|355,369] text[370,375] attr[391,393|395,402|394,395|402,403]" open[375,404|376,390] text[404,411] attr[417,423|425,426|424,425|426,427]" attr[428,438|440,443|439,440|443,444]" open[411,447|412,416|445,446]/ text[447,454] attr[460,466|468,471|467,468|471,472]" attr[473,483|485,489|484,485|489,490]" open[454,493|455,459|491,492]/ text[493,500] attr[506,512|514,517|513,514|517,518]" attr[519,529|531,535|530,531|535,536]" open[500,539|501,505|537,538]/ text[539,546] attr[552,558|560,563|559,560|563,564]" attr[565,575|577,582|576,577|582,583]" open[546,586|547,551|584,585]/ text[586,591] close[591,608|593,607] text[608,611] close[611,618|613,617] text[618,621] attr[627,632|634,637|633,634|637,638]" attr[639,645|647,650|646,647|650,651]" attr[652,656|658,671|657,658|671,672]" open[621,675|622,626|673,674]/ text[675,678] attr[684,689|691,694|690,691|694,695]" attr[696,702|704,707|703,704|707,708]" attr[709,713|715,728|714,715|728,729]" open[678,732|679,683|730,731]/ text[732,733] close[733,739|735,738] text[739,740] end=740
```

## parses: tree

```
Document[0,740]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,739] name="svg" name[56,59] content[95,733] startTag[55,95] endTag[733,739]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,618] name="defs" name[99,103] content[104,611] startTag[98,104] endTag[611,618]
      childNodes[0]: Text[104,109] value="\n    "
      childNodes[1]: Element[109,370] name="linearGradient" name[110,124] content[166,353] startTag[109,166] endTag[353,370]
        attributes[0]: Attribute[125,137] name="id" value="lingrad" name[125,127] value[129,136]
        attributes[1]: Attribute[138,144] name="x1" value="0" name[138,140] value[142,143]
        attributes[2]: Attribute[145,151] name="y1" value="0" name[145,147] value[149,150]
        attributes[3]: Attribute[152,158] name="x2" value="0" name[152,154] value[156,157]
        attributes[4]: Attribute[159,165] name="y2" value="1" name[159,161] value[163,164]
        childNodes[0]: Text[166,173] value="\n      "
        childNodes[1]: Element[173,209] name="stop" selfClosing name[174,178] content[209,209] startTag[173,209]
          attributes[0]: Attribute[179,189] name="offset" value="0" name[179,185] value[187,188]
          attributes[1]: Attribute[190,206] name="stop-color" value="red" name[190,200] value[202,205]
        childNodes[2]: Text[209,216] value="\n      "
        childNodes[3]: Element[216,255] name="stop" selfClosing name[217,221] content[255,255] startTag[216,255]
          attributes[0]: Attribute[222,234] name="offset" value="0.5" name[222,228] value[230,233]
          attributes[1]: Attribute[235,252] name="stop-color" value="blue" name[235,245] value[247,251]
        childNodes[4]: Text[255,262] value="\n      "
        childNodes[5]: Element[262,301] name="stop" selfClosing name[263,267] content[301,301] startTag[262,301]
          attributes[0]: Attribute[268,280] name="offset" value="0.5" name[268,274] value[276,279]
          attributes[1]: Attribute[281,298] name="stop-color" value="blue" name[281,291] value[293,297]
        childNodes[6]: Text[301,308] value="\n      "
        childNodes[7]: Element[308,348] name="stop" selfClosing name[309,313] content[348,348] startTag[308,348]
          attributes[0]: Attribute[314,326] name="offset" value="1.0" name[314,320] value[322,325]
          attributes[1]: Attribute[327,345] name="stop-color" value="green" name[327,337] value[339,344]
        childNodes[8]: Text[348,353] value="\n    "
      childNodes[2]: Text[370,375] value="\n    "
      childNodes[3]: Element[375,608] name="radialGradient" name[376,390] content[404,591] startTag[375,404] endTag[591,608]
        attributes: Attribute[391,403] name="id" value="radgrad" name[391,393] value[395,402]
        childNodes[0]: Text[404,411] value="\n      "
        childNodes[1]: Element[411,447] name="stop" selfClosing name[412,416] content[447,447] startTag[411,447]
          attributes[0]: Attribute[417,427] name="offset" value="0" name[417,423] value[425,426]
          attributes[1]: Attribute[428,444] name="stop-color" value="red" name[428,438] value[440,443]
        childNodes[2]: Text[447,454] value="\n      "
        childNodes[3]: Element[454,493] name="stop" selfClosing name[455,459] content[493,493] startTag[454,493]
          attributes[0]: Attribute[460,472] name="offset" value="0.5" name[460,466] value[468,471]
          attributes[1]: Attribute[473,490] name="stop-color" value="blue" name[473,483] value[485,489]
        childNodes[4]: Text[493,500] value="\n      "
        childNodes[5]: Element[500,539] name="stop" selfClosing name[501,505] content[539,539] startTag[500,539]
          attributes[0]: Attribute[506,518] name="offset" value="0.5" name[506,512] value[514,517]
          attributes[1]: Attribute[519,536] name="stop-color" value="blue" name[519,529] value[531,535]
        childNodes[6]: Text[539,546] value="\n      "
        childNodes[7]: Element[546,586] name="stop" selfClosing name[547,551] content[586,586] startTag[546,586]
          attributes[0]: Attribute[552,564] name="offset" value="1.0" name[552,558] value[560,563]
          attributes[1]: Attribute[565,583] name="stop-color" value="green" name[565,575] value[577,582]
        childNodes[8]: Text[586,591] value="\n    "
      childNodes[4]: Text[608,611] value="\n  "
    childNodes[2]: Text[618,621] value="\n  "
    childNodes[3]: Element[621,675] name="rect" selfClosing name[622,626] content[675,675] startTag[621,675]
      attributes[0]: Attribute[627,638] name="width" value="300" name[627,632] value[634,637]
      attributes[1]: Attribute[639,651] name="height" value="300" name[639,645] value[647,650]
      attributes[2]: Attribute[652,672] name="fill" value="url(#lingrad)" name[652,656] value[658,671]
    childNodes[4]: Text[675,678] value="\n  "
    childNodes[5]: Element[678,732] name="rect" selfClosing name[679,683] content[732,732] startTag[678,732]
      attributes[0]: Attribute[684,695] name="width" value="300" name[684,689] value[691,694]
      attributes[1]: Attribute[696,708] name="height" value="300" name[696,702] value[704,707]
      attributes[2]: Attribute[709,729] name="fill" value="url(#radgrad)" name[709,713] value[715,728]
    childNodes[6]: Text[732,733] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lingrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="red"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="1.0" stop-color="green"/>
    </linearGradient>
    <radialGradient id="radgrad">
      <stop offset="0" stop-color="red"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="1.0" stop-color="green"/>
    </radialGradient>
  </defs>
  <rect width="300" height="300" fill="url(#lingrad)"/>
  <rect width="300" height="300" fill="url(#radgrad)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lingrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="red"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="1.0" stop-color="green"/>
    </linearGradient>
    <radialGradient id="radgrad">
      <stop offset="0" stop-color="red"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="1.0" stop-color="green"/>
    </radialGradient>
  </defs>
  <rect width="300" height="300" fill="url(#lingrad)"/>
  <rect width="300" height="300" fill="url(#radgrad)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="lingrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="red"/><stop offset=".5" stop-color="blue"/><stop offset=".5" stop-color="blue"/><stop offset="1" stop-color="green"/></linearGradient><radialGradient id="radgrad"><stop offset="0" stop-color="red"/><stop offset=".5" stop-color="blue"/><stop offset=".5" stop-color="blue"/><stop offset="1" stop-color="green"/></radialGradient><path d="M0 0h300v300H0z" fill="url(#lingrad)"/><path d="M0 0h300v300H0z" fill="url(#radgrad)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lingrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="red"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="1.0" stop-color="green"/>
    </linearGradient>
    <radialGradient id="radgrad">
      <stop offset="0" stop-color="red"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="0.5" stop-color="blue"/>
      <stop offset="1.0" stop-color="green"/>
    </radialGradient>
  </defs>
  <rect width="300" height="300" fill="url(#lingrad)"/>
  <rect width="300" height="300" fill="url(#radgrad)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lingrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="red" />
      <stop offset="0.5" stop-color="blue" />
      <stop offset="0.5" stop-color="blue" />
      <stop offset="1.0" stop-color="green" />
    </linearGradient>
    <radialGradient id="radgrad">
      <stop offset="0" stop-color="red" />
      <stop offset="0.5" stop-color="blue" />
      <stop offset="0.5" stop-color="blue" />
      <stop offset="1.0" stop-color="green" />
    </radialGradient>
  </defs>
  <rect width="300" height="300" fill="url(#lingrad)" />
  <rect width="300" height="300" fill="url(#radgrad)" />
</svg>

```
