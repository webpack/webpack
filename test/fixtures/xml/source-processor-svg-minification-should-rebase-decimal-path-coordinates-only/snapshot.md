## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,46|48,52|47,48|52,53]" open[0,54|1,4] text[54,55] attr[61,62|64,225|63,64|225,226]" open[55,228|56,60|226,227]/ text[228,229] attr[235,236|238,250|237,238|250,251]" open[229,253|230,234|251,252]/ text[253,254] attr[260,261|263,275|262,263|275,276]" open[254,278|255,259|276,277]/ text[278,279] attr[285,286|288,306|287,288|306,307]" open[279,309|280,284|307,308]/ text[309,310] attr[316,317|319,337|318,319|337,338]" open[310,340|311,315|338,339]/ text[340,341] attr[347,348|350,372|349,350|372,373]" open[341,375|342,346|373,374]/ text[375,376] attr[382,383|385,407|384,385|407,408]" open[376,410|377,381|408,409]/ text[410,411] attr[417,418|420,440|419,420|440,441]" open[411,443|412,416|441,442]/ text[443,444] attr[450,451|453,466|452,453|466,467]" open[444,469|445,449|467,468]/ text[469,470] attr[476,477|479,492|478,479|492,493]" open[470,495|471,475|493,494]/ text[495,496] attr[502,503|505,530|504,505|530,531]" open[496,533|497,501|531,532]/ text[533,534] attr[540,541|543,566|542,543|566,567]" open[534,569|535,539|567,568]/ text[569,570] attr[576,577|579,626|578,579|626,627]" open[570,629|571,575|627,628]/ text[629,630] attr[636,637|639,660|638,639|660,661]" open[630,663|631,635|661,662]/ text[663,664] attr[670,671|673,692|672,673|692,693]" open[664,695|665,669|693,694]/ text[695,696] attr[702,703|705,724|704,705|724,725]" open[696,727|697,701|725,726]/ text[727,728] attr[734,735|737,755|736,737|755,756]" open[728,758|729,733|756,757]/ text[758,759] attr[765,766|768,783|767,768|783,784]" open[759,786|760,764|784,785]/ text[786,787] attr[793,794|796,824|795,796|824,825]" open[787,827|788,792|825,826]/ text[827,828] attr[834,835|837,863|836,837|863,864]" open[828,866|829,833|864,865]/ text[866,867] attr[873,874|876,902|875,876|902,903]" open[867,905|868,872|903,904]/ text[905,906] attr[912,913|915,949|914,915|949,950]" open[906,952|907,911|950,951]/ text[952,953] close[953,959|955,958] text[959,960] end=960
```

## parses: tree

```
Document[0,960]
  childNodes: Element[0,959] name="svg" name[1,4] content[54,953] startTag[0,54] endTag[953,959]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="stroke" value="#000" name[40,46] value[48,52]
    childNodes[0]: Text[54,55] value="\n"
    childNodes[1]: Element[55,228] name="path" selfClosing name[56,60] content[228,228] startTag[55,228]
      attributes: Attribute[61,226] name="d" value="M320 64C214 64 128 148.4 128 252.6C128 371.9 248.2 514.9 298.4 569.4C310.2 582.2 329.8 582.2 341.6 569.4C391.8 514.9 512 371.9 512 252.6C512 148.4 426 64 320 64z" name[61,62] value[64,225]
    childNodes[2]: Text[228,229] value="\n"
    childNodes[3]: Element[229,253] name="path" selfClosing name[230,234] content[253,253] startTag[229,253]
      attributes: Attribute[235,251] name="d" value="M.001 0H.015" name[235,236] value[238,250]
    childNodes[4]: Text[253,254] value="\n"
    childNodes[5]: Element[254,278] name="path" selfClosing name[255,259] content[278,278] startTag[254,278]
      attributes: Attribute[260,276] name="d" value="M.001 0H.036" name[260,261] value[263,275]
    childNodes[6]: Text[278,279] value="\n"
    childNodes[7]: Element[279,309] name="path" selfClosing name[280,284] content[309,309] startTag[279,309]
      attributes: Attribute[285,307] name="d" value="M.3 .1l.2 .1L.7 .2" name[285,286] value[288,306]
    childNodes[8]: Text[309,310] value="\n"
    childNodes[9]: Element[310,340] name="path" selfClosing name[311,315] content[340,340] startTag[310,340]
      attributes: Attribute[316,338] name="d" value="M.3 .1l.1 .2L.4 .5" name[316,317] value[319,337]
    childNodes[10]: Text[340,341] value="\n"
    childNodes[11]: Element[341,375] name="path" selfClosing name[342,346] content[375,375] startTag[341,375]
      attributes: Attribute[347,373] name="d" value="M.3 .1A1 1 0 0 1 .7 .4" name[347,348] value[350,372]
    childNodes[12]: Text[375,376] value="\n"
    childNodes[13]: Element[376,410] name="path" selfClosing name[377,381] content[410,410] startTag[376,410]
      attributes: Attribute[382,408] name="d" value="M.3 .1A1 1 0 0 1 .3 .1" name[382,383] value[385,407]
    childNodes[14]: Text[410,411] value="\n"
    childNodes[15]: Element[411,443] name="path" selfClosing name[412,416] content[443,443] startTag[411,443]
      attributes: Attribute[417,441] name="d" value="M.3 .1a1 1 0 0 1 0 0" name[417,418] value[420,440]
    childNodes[16]: Text[443,444] value="\n"
    childNodes[17]: Element[444,469] name="path" selfClosing name[445,449] content[469,469] startTag[444,469]
      attributes: Attribute[450,467] name="d" value="M.3 .1l1e1 .2" name[450,451] value[453,466]
    childNodes[18]: Text[469,470] value="\n"
    childNodes[19]: Element[470,495] name="path" selfClosing name[471,475] content[495,495] startTag[470,495]
      attributes: Attribute[476,493] name="d" value="M1e1 .1L.3 .2" name[476,477] value[479,492]
    childNodes[20]: Text[495,496] value="\n"
    childNodes[21]: Element[496,533] name="path" selfClosing name[497,501] content[533,533] startTag[496,533]
      attributes: Attribute[502,531] name="d" value="M.1 0H12345678901234567.5" name[502,503] value[505,530]
    childNodes[22]: Text[533,534] value="\n"
    childNodes[23]: Element[534,569] name="path" selfClosing name[535,539] content[569,569] startTag[534,569]
      attributes: Attribute[540,567] name="d" value="M1.000000059604645 0H.3" name[540,541] value[543,566]
    childNodes[24]: Text[569,570] value="\n"
    childNodes[25]: Element[570,629] name="path" selfClosing name[571,575] content[629,629] startTag[570,629]
      attributes: Attribute[576,627] name="d" value="M0 0H999999999999999999999999999999999999999 .3" name[576,577] value[579,626]
    childNodes[26]: Text[629,630] value="\n"
    childNodes[27]: Element[630,663] name="path" selfClosing name[631,635] content[663,663] startTag[630,663]
      attributes: Attribute[636,661] name="d" value="M-.3 .1L-.1 .4zL.6 .7" name[636,637] value[639,660]
    childNodes[28]: Text[663,664] value="\n"
    childNodes[29]: Element[664,695] name="path" selfClosing name[665,669] content[695,695] startTag[664,695]
      attributes: Attribute[670,693] name="d" value="M.123 .1l.2 .1L9 .2" name[670,671] value[673,692]
    childNodes[30]: Text[695,696] value="\n"
    childNodes[31]: Element[696,727] name="path" selfClosing name[697,701] content[727,727] startTag[696,727]
      attributes: Attribute[702,725] name="d" value="M.1 .123l.1 .2L.2 9" name[702,703] value[705,724]
    childNodes[32]: Text[727,728] value="\n"
    childNodes[33]: Element[728,758] name="path" selfClosing name[729,733] content[758,758] startTag[728,758]
      attributes: Attribute[734,756] name="d" value="M.5 0H123456789.25" name[734,735] value[737,755]
    childNodes[34]: Text[758,759] value="\n"
    childNodes[35]: Element[759,786] name="path" selfClosing name[760,764] content[786,786] startTag[759,786]
      attributes: Attribute[765,784] name="d" value="M.3 0Q.4 1 .5 0" name[765,766] value[768,783]
    childNodes[36]: Text[786,787] value="\n"
    childNodes[37]: Element[787,827] name="path" selfClosing name[788,792] content[827,827] startTag[787,827]
      attributes: Attribute[793,825] name="d" value="M10.3 0Q10.4 1 10.5 0T10.9 0" name[793,794] value[796,824]
    childNodes[38]: Text[827,828] value="\n"
    childNodes[39]: Element[828,866] name="path" selfClosing name[829,833] content[866,866] startTag[828,866]
      attributes: Attribute[834,864] name="d" value="M100 0Q100.5 1 101 0T102 0" name[834,835] value[837,863]
    childNodes[40]: Text[866,867] value="\n"
    childNodes[41]: Element[867,905] name="path" selfClosing name[868,872] content[905,905] startTag[867,905]
      attributes: Attribute[873,903] name="d" value="M100 0Q100.3 1 101 0T102 0" name[873,874] value[876,902]
    childNodes[42]: Text[905,906] value="\n"
    childNodes[43]: Element[906,952] name="path" selfClosing name[907,911] content[952,952] startTag[906,952]
      attributes: Attribute[912,950] name="d" value="M123456.7 5A1 1 0 0 1 123456.701 5" name[912,913] value[915,949]
    childNodes[44]: Text[952,953] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" stroke="#000">
<path
  d="M320 64C214 64 128 148.4 128 252.6C128 371.9 248.2 514.9 298.4 569.4C310.2 582.2 329.8 582.2 341.6 569.4C391.8 514.9 512 371.9 512 252.6C512 148.4 426 64 320 64z"
/>
<path d="M.001 0H.015"/>
<path d="M.001 0H.036"/>
<path d="M.3 .1l.2 .1L.7 .2"/>
<path d="M.3 .1l.1 .2L.4 .5"/>
<path d="M.3 .1A1 1 0 0 1 .7 .4"/>
<path d="M.3 .1A1 1 0 0 1 .3 .1"/>
<path d="M.3 .1a1 1 0 0 1 0 0"/>
<path d="M.3 .1l1e1 .2"/>
<path d="M1e1 .1L.3 .2"/>
<path d="M.1 0H12345678901234567.5"/>
<path d="M1.000000059604645 0H.3"/>
<path d="M0 0H999999999999999999999999999999999999999 .3"/>
<path d="M-.3 .1L-.1 .4zL.6 .7"/>
<path d="M.123 .1l.2 .1L9 .2"/>
<path d="M.1 .123l.1 .2L.2 9"/>
<path d="M.5 0H123456789.25"/>
<path d="M.3 0Q.4 1 .5 0"/>
<path d="M10.3 0Q10.4 1 10.5 0T10.9 0"/>
<path d="M100 0Q100.5 1 101 0T102 0"/>
<path d="M100 0Q100.3 1 101 0T102 0"/>
<path d="M123456.7 5A1 1 0 0 1 123456.701 5"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" stroke="#000">
<path d="M320 64C214 64 128 148.4 128 252.6C128 371.9 248.2 514.9 298.4 569.4C310.2 582.2 329.8 582.2 341.6 569.4C391.8 514.9 512 371.9 512 252.6C512 148.4 426 64 320 64z"/>
<path d="M.001 0H.015"/>
<path d="M.001 0H.036"/>
<path d="M.3 .1l.2 .1L.7 .2"/>
<path d="M.3 .1l.1 .2L.4 .5"/>
<path d="M.3 .1A1 1 0 0 1 .7 .4"/>
<path d="M.3 .1A1 1 0 0 1 .3 .1"/>
<path d="M.3 .1a1 1 0 0 1 0 0"/>
<path d="M.3 .1l1e1 .2"/>
<path d="M1e1 .1L.3 .2"/>
<path d="M.1 0H12345678901234567.5"/>
<path d="M1.000000059604645 0H.3"/>
<path d="M0 0H999999999999999999999999999999999999999 .3"/>
<path d="M-.3 .1L-.1 .4zL.6 .7"/>
<path d="M.123 .1l.2 .1L9 .2"/>
<path d="M.1 .123l.1 .2L.2 9"/>
<path d="M.5 0H123456789.25"/>
<path d="M.3 0Q.4 1 .5 0"/>
<path d="M10.3 0Q10.4 1 10.5 0T10.9 0"/>
<path d="M100 0Q100.5 1 101 0T102 0"/>
<path d="M100 0Q100.3 1 101 0T102 0"/>
<path d="M123456.7 5A1 1 0 0 1 123456.701 5"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" stroke="#000">
<path d="M320 64C214 64 128 148.4 128 252.6C128 371.9 248.2 514.9 298.4 569.4C310.2 582.2 329.8 582.2 341.6 569.4C391.8 514.9 512 371.9 512 252.6C512 148.4 426 64 320 64z"/>
<path d="M.001 0H.015"/>
<path d="M.001 0H.036"/>
<path d="M.3 .1l.2 .1L.7 .2"/>
<path d="M.3 .1l.1 .2L.4 .5"/>
<path d="M.3 .1A1 1 0 0 1 .7 .4"/>
<path d="M.3 .1A1 1 0 0 1 .3 .1"/>
<path d="M.3 .1a1 1 0 0 1 0 0"/>
<path d="M.3 .1l1e1 .2"/>
<path d="M1e1 .1L.3 .2"/>
<path d="M.1 0H12345678901234567.5"/>
<path d="M1.000000059604645 0H.3"/>
<path d="M0 0H999999999999999999999999999999999999999 .3"/>
<path d="M-.3 .1L-.1 .4zL.6 .7"/>
<path d="M.123 .1l.2 .1L9 .2"/>
<path d="M.1 .123l.1 .2L.2 9"/>
<path d="M.5 0H123456789.25"/>
<path d="M.3 0Q.4 1 .5 0"/>
<path d="M10.3 0Q10.4 1 10.5 0T10.9 0"/>
<path d="M100 0Q100.5 1 101 0T102 0"/>
<path d="M100 0Q100.3 1 101 0T102 0"/>
<path d="M123456.7 5A1 1 0 0 1 123456.701 5"/>
</svg>

```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"collapseWhitespace":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" stroke="#000"><path d="M320 64c-106 0-192 84.4-192 188.6C128 371.9 248.2 514.9 298.4 569.4 310.2 582.2 329.8 582.2 341.6 569.4 391.8 514.9 512 371.9 512 252.6 512 148.4 426 64 320 64z"/><path d="M.001 0H.015"/><path d="M.001 0H.036"/><path d="m.3.1.2.1h.2"/><path d="m.3.1.1.2v.2"/><path d="M.3.1A1 1 0 01.7.4"/><path d="M.3.1A1 1 0 01.3.1"/><path d="M.3.1a1 1 0 010 0"/><path d="M.3.1l10 .2"/><path d="M10 .1.3.2"/><path d="M.1 0H12345678901234567.5"/><path d="M1.000000059604645 0H.3"/><path d="M0 0H999999999999999999999999999999999999999 .3"/><path d="M-.3.1-.1.4zL.6.7"/><path d="m.123.1.2.1H9"/><path d="m.1.123.1.2V9"/><path d="M.5 0h123456788.75"/><path d="M.3 0Q.4 1 .5 0"/><path d="M10.3 0Q10.4 1 10.5 0T10.9 0"/><path d="M100 0q.5 1 1 0t1 0"/><path d="M100 0Q100.3 1 101 0T102 0"/><path d="M123456.7 5A1 1 0 01123456.701 5"/></svg>
```
