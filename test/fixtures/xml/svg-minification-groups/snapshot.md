## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[68,72|74,77|73,74|77,78]" attr[79,85|87,91|86,87|91,92]" attr[93,105|107,108|106,107|108,109]" open[65,110|66,67] attr[116,117|119,130|118,119|130,131]" open[110,133|111,115|131,132]/ close[133,137|135,136] text[137,140] attr[143,147|149,152|148,149|152,153]" open[140,154|141,142] attr[160,161|163,170|162,163|170,171]" attr[172,176|178,183|177,178|183,184]" open[154,186|155,159|184,185]/ close[186,190|188,189] text[190,193] attr[196,200|202,205|201,202|205,206]" open[193,207|194,195] attr[213,214|216,223|215,216|223,224]" attr[225,229|231,238|230,231|238,239]" open[207,241|208,212|239,240]/ close[241,245|243,244] text[245,248] attr[251,255|257,260|256,257|260,261]" open[248,262|249,250] attr[268,269|271,278|270,271|278,279]" attr[280,285|287,296|286,287|296,297]" open[262,299|263,267|297,298]/ close[299,303|301,302] text[303,306] attr[309,313|315,318|314,315|318,319]" attr[320,327|329,332|328,329|332,333]" open[306,334|307,308] attr[340,345|347,349|346,347|349,350]" attr[351,357|359,361|358,359|361,362]" open[334,364|335,339|362,363]/ close[364,368|366,367] text[368,371] attr[374,378|380,388|379,380|388,389]" open[371,390|372,373] attr[398,399|401,402|400,401|402,403]" open[390,405|391,397|403,404]/ close[405,409|407,408] text[409,412] attr[415,419|421,424|420,421|424,425]" open[412,426|413,414] attr[432,433|435,441|434,435|441,442]" open[426,444|427,431|442,443]/ attr[450,451|453,459|452,453|459,460]" open[444,462|445,449|460,461]/ close[462,466|464,465] text[466,469] attr[472,474|476,481|475,476|481,482]" attr[483,487|489,492|488,489|492,493]" open[469,494|470,471] attr[500,501|503,509|502,503|509,510]" open[494,512|495,499|510,511]/ close[512,516|514,515] text[516,519] open[519,522|520,521] attr[525,529|531,534|530,531|534,535]" open[522,536|523,524] attr[539,545|547,551|546,547|551,552]" open[536,553|537,538] attr[559,560|562,568|561,562|568,569]" open[553,571|554,558|569,570]/ close[571,575|573,574] close[575,579|577,578] close[579,583|581,582] text[583,586] attr[589,598|600,616|599,600|616,617]" open[586,618|587,588] attr[621,630|632,640|631,632|640,641]" open[618,642|619,620] attr[648,649|651,657|650,651|657,658]" open[642,660|643,647|658,659]/ close[660,664|662,663] close[664,668|666,667] text[668,671] attr[674,678|680,683|679,680|683,684]" attr[685,699|701,706|700,701|706,707]" open[671,708|672,673] attr[711,715|717,721|716,717|721,722]" open[708,723|709,710] attr[729,730|732,738|731,732|738,739]" open[723,741|724,728|739,740]/ close[741,745|743,744] attr[751,752|754,760|753,754|760,761]" open[745,763|746,750|761,762]/ close[763,767|765,766] text[767,770] attr[773,777|779,781|778,779|781,782]" open[770,783|771,772] attr[786,790|792,795|791,792|795,796]" open[783,797|784,785] attr[803,804|806,812|805,806|812,813]" open[797,815|798,802|813,814]/ close[815,819|817,818] close[819,823|821,822] text[823,826] open[826,834|827,833] attr[837,841|843,846|842,843|846,847]" open[834,848|835,836] attr[854,855|857,863|856,857|863,864]" open[848,866|849,853|864,865]/ close[866,870|868,869] close[870,879|872,878] text[879,882] attr[885,889|891,894|890,891|894,895]" attr[896,900|902,909|901,902|909,910]" open[882,911|883,884] attr[917,918|920,926|919,920|926,927]" open[911,929|912,916|927,928]/ close[929,933|931,932] text[933,936] attr[939,944|946,947|945,946|947,948]" attr[949,953|955,958|954,955|958,959]" open[936,960|937,938] attr[966,967|969,975|968,969|975,976]" open[960,978|961,965|976,977]/ close[978,982|980,981] text[982,985] open[985,988|986,987] close[988,992|990,991] open[992,995|993,994] text[995,996] close[996,1000|998,999] open[1000,1003|1001,1002] open[1003,1007|1004,1005|1005,1006]/ close[1007,1011|1009,1010] text[1011,1012] close[1012,1018|1014,1017] text[1018,1019] end=1019
```

## parses: tree

```
Document[0,1019]
  childNodes: Element[0,1018] name="svg" name[1,4] content[62,1012] startTag[0,62] endTag[1012,1018]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,137] name="g" name[66,67] content[110,133] startTag[65,110] endTag[133,137]
      attributes[0]: Attribute[68,78] name="fill" value="red" name[68,72] value[74,77]
      attributes[1]: Attribute[79,92] name="stroke" value="blue" name[79,85] value[87,91]
      attributes[2]: Attribute[93,109] name="stroke-width" value="2" name[93,105] value[107,108]
      childNodes: Element[110,133] name="path" selfClosing name[111,115] content[133,133] startTag[110,133]
        attributes: Attribute[116,131] name="d" value="M0 0h10v10z" name[116,117] value[119,130]
    childNodes[2]: Text[137,140] value="\n  "
    childNodes[3]: Element[140,190] name="g" name[141,142] content[154,186] startTag[140,154] endTag[186,190]
      attributes: Attribute[143,153] name="fill" value="red" name[143,147] value[149,152]
      childNodes: Element[154,186] name="path" selfClosing name[155,159] content[186,186] startTag[154,186]
        attributes[0]: Attribute[160,171] name="d" value="M0 0h10" name[160,161] value[163,170]
        attributes[1]: Attribute[172,184] name="fill" value="green" name[172,176] value[178,183]
    childNodes[4]: Text[190,193] value="\n  "
    childNodes[5]: Element[193,245] name="g" name[194,195] content[207,241] startTag[193,207] endTag[241,245]
      attributes: Attribute[196,206] name="fill" value="red" name[196,200] value[202,205]
      childNodes: Element[207,241] name="path" selfClosing name[208,212] content[241,241] startTag[207,241]
        attributes[0]: Attribute[213,224] name="d" value="M0 0h10" name[213,214] value[216,223]
        attributes[1]: Attribute[225,239] name="fill" value="inherit" name[225,229] value[231,238]
    childNodes[6]: Text[245,248] value="\n  "
    childNodes[7]: Element[248,303] name="g" name[249,250] content[262,299] startTag[248,262] endTag[299,303]
      attributes: Attribute[251,261] name="fill" value="red" name[251,255] value[257,260]
      childNodes: Element[262,299] name="path" selfClosing name[263,267] content[299,299] startTag[262,299]
        attributes[0]: Attribute[268,279] name="d" value="M0 0h10" name[268,269] value[271,278]
        attributes[1]: Attribute[280,297] name="style" value="fill:blue" name[280,285] value[287,296]
    childNodes[8]: Text[303,306] value="\n  "
    childNodes[9]: Element[306,368] name="g" name[307,308] content[334,364] startTag[306,334] endTag[364,368]
      attributes[0]: Attribute[309,319] name="fill" value="red" name[309,313] value[315,318]
      attributes[1]: Attribute[320,333] name="opacity" value="0.5" name[320,327] value[329,332]
      childNodes: Element[334,364] name="rect" selfClosing name[335,339] content[364,364] startTag[334,364]
        attributes[0]: Attribute[340,350] name="width" value="10" name[340,345] value[347,349]
        attributes[1]: Attribute[351,362] name="height" value="10" name[351,357] value[359,361]
    childNodes[10]: Text[368,371] value="\n  "
    childNodes[11]: Element[371,409] name="g" name[372,373] content[390,405] startTag[371,390] endTag[405,409]
      attributes: Attribute[374,389] name="fill" value="var(--x)" name[374,378] value[380,388]
      childNodes: Element[390,405] name="circle" selfClosing name[391,397] content[405,405] startTag[390,405]
        attributes: Attribute[398,403] name="r" value="5" name[398,399] value[401,402]
    childNodes[12]: Text[409,412] value="\n  "
    childNodes[13]: Element[412,466] name="g" name[413,414] content[426,462] startTag[412,426] endTag[462,466]
      attributes: Attribute[415,425] name="fill" value="red" name[415,419] value[421,424]
      childNodes[0]: Element[426,444] name="path" selfClosing name[427,431] content[444,444] startTag[426,444]
        attributes: Attribute[432,442] name="d" value="M0 0h1" name[432,433] value[435,441]
      childNodes[1]: Element[444,462] name="path" selfClosing name[445,449] content[462,462] startTag[444,462]
        attributes: Attribute[450,460] name="d" value="M0 2h1" name[450,451] value[453,459]
    childNodes[14]: Text[466,469] value="\n  "
    childNodes[15]: Element[469,516] name="g" name[470,471] content[494,512] startTag[469,494] endTag[512,516]
      attributes[0]: Attribute[472,482] name="id" value="named" name[472,474] value[476,481]
      attributes[1]: Attribute[483,493] name="fill" value="red" name[483,487] value[489,492]
      childNodes: Element[494,512] name="path" selfClosing name[495,499] content[512,512] startTag[494,512]
        attributes: Attribute[500,510] name="d" value="M0 0h1" name[500,501] value[503,509]
    childNodes[16]: Text[516,519] value="\n  "
    childNodes[17]: Element[519,583] name="g" name[520,521] content[522,579] startTag[519,522] endTag[579,583]
      childNodes: Element[522,579] name="g" name[523,524] content[536,575] startTag[522,536] endTag[575,579]
        attributes: Attribute[525,535] name="fill" value="red" name[525,529] value[531,534]
        childNodes: Element[536,575] name="g" name[537,538] content[553,571] startTag[536,553] endTag[571,575]
          attributes: Attribute[539,552] name="stroke" value="blue" name[539,545] value[547,551]
          childNodes: Element[553,571] name="path" selfClosing name[554,558] content[571,571] startTag[553,571]
            attributes: Attribute[559,569] name="d" value="M1 1h5" name[559,560] value[562,568]
    childNodes[18]: Text[583,586] value="\n  "
    childNodes[19]: Element[586,668] name="g" name[587,588] content[618,664] startTag[586,618] endTag[664,668]
      attributes: Attribute[589,617] name="transform" value="translate(10 10)" name[589,598] value[600,616]
      childNodes: Element[618,664] name="g" name[619,620] content[642,660] startTag[618,642] endTag[660,664]
        attributes: Attribute[621,641] name="transform" value="scale(2)" name[621,630] value[632,640]
        childNodes: Element[642,660] name="path" selfClosing name[643,647] content[660,660] startTag[642,660]
          attributes: Attribute[648,658] name="d" value="M0 0h1" name[648,649] value[651,657]
    childNodes[20]: Text[668,671] value="\n  "
    childNodes[21]: Element[671,767] name="g" name[672,673] content[708,763] startTag[671,708] endTag[763,767]
      attributes[0]: Attribute[674,684] name="fill" value="red" name[674,678] value[680,683]
      attributes[1]: Attribute[685,707] name="stroke-linecap" value="round" name[685,699] value[701,706]
      childNodes[0]: Element[708,745] name="g" name[709,710] content[723,741] startTag[708,723] endTag[741,745]
        attributes: Attribute[711,722] name="fill" value="blue" name[711,715] value[717,721]
        childNodes: Element[723,741] name="path" selfClosing name[724,728] content[741,741] startTag[723,741]
          attributes: Attribute[729,739] name="d" value="M0 0h1" name[729,730] value[732,738]
      childNodes[1]: Element[745,763] name="path" selfClosing name[746,750] content[763,763] startTag[745,763]
        attributes: Attribute[751,761] name="d" value="M0 4h1" name[751,752] value[754,760]
    childNodes[22]: Text[767,770] value="\n  "
    childNodes[23]: Element[770,823] name="a" name[771,772] content[783,819] startTag[770,783] endTag[819,823]
      attributes: Attribute[773,782] name="href" value="#x" name[773,777] value[779,781]
      childNodes: Element[783,819] name="g" name[784,785] content[797,815] startTag[783,797] endTag[815,819]
        attributes: Attribute[786,796] name="fill" value="red" name[786,790] value[792,795]
        childNodes: Element[797,815] name="path" selfClosing name[798,802] content[815,815] startTag[797,815]
          attributes: Attribute[803,813] name="d" value="M0 0h1" name[803,804] value[806,812]
    childNodes[24]: Text[823,826] value="\n  "
    childNodes[25]: Element[826,879] name="switch" name[827,833] content[834,870] startTag[826,834] endTag[870,879]
      childNodes: Element[834,870] name="g" name[835,836] content[848,866] startTag[834,848] endTag[866,870]
        attributes: Attribute[837,847] name="fill" value="red" name[837,841] value[843,846]
        childNodes: Element[848,866] name="path" selfClosing name[849,853] content[866,866] startTag[848,866]
          attributes: Attribute[854,864] name="d" value="M0 0h1" name[854,855] value[857,863]
    childNodes[26]: Text[879,882] value="\n  "
    childNodes[27]: Element[882,933] name="g" name[883,884] content[911,929] startTag[882,911] endTag[929,933]
      attributes[0]: Attribute[885,895] name="fill" value="red" name[885,889] value[891,894]
      attributes[1]: Attribute[896,910] name="mask" value="url(#m)" name[896,900] value[902,909]
      childNodes: Element[911,929] name="path" selfClosing name[912,916] content[929,929] startTag[911,929]
        attributes: Attribute[917,927] name="d" value="M0 0h1" name[917,918] value[920,926]
    childNodes[28]: Text[933,936] value="\n  "
    childNodes[29]: Element[936,982] name="g" name[937,938] content[960,978] startTag[936,960] endTag[978,982]
      attributes[0]: Attribute[939,948] name="class" value="c" name[939,944] value[946,947]
      attributes[1]: Attribute[949,959] name="fill" value="red" name[949,953] value[955,958]
      childNodes: Element[960,978] name="path" selfClosing name[961,965] content[978,978] startTag[960,978]
        attributes: Attribute[966,976] name="d" value="M0 0h1" name[966,967] value[969,975]
    childNodes[30]: Text[982,985] value="\n  "
    childNodes[31]: Element[985,992] name="g" name[986,987] content[988,988] startTag[985,988] endTag[988,992]
    childNodes[32]: Element[992,1000] name="g" name[993,994] content[995,996] startTag[992,995] endTag[996,1000]
      childNodes: Text[995,996] value=" "
    childNodes[33]: Element[1000,1011] name="g" name[1001,1002] content[1003,1007] startTag[1000,1003] endTag[1007,1011]
      childNodes: Element[1003,1007] name="g" selfClosing name[1004,1005] content[1007,1007] startTag[1003,1007]
    childNodes[34]: Text[1011,1012] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path d="M0 0h10" fill="green"/></g>
  <g fill="red"><path d="M0 0h10" fill="inherit"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect width="10" height="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g id="named" fill="red"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g class="c" fill="red"><path d="M0 0h1"/></g>
  <g></g><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path d="M0 0h10" fill="green"/></g>
  <g fill="red"><path d="M0 0h10" fill="inherit"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect width="10" height="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g id="named" fill="red"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g class="c" fill="red"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path d="M0 0h10" fill="green"/></g>
  <g fill="red"><path d="M0 0h10" fill="inherit"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect width="10" height="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g id="named" fill="red"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g class="c" fill="red"><path d="M0 0h1"/></g>
  <g></g><g> </g><g><g/></g>
</svg>

```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgEditorData":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeEmptyAttributes":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeEmptyElements":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g> </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"collapseWhitespace":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g><g fill="red"><path fill="green" d="M0 0h10"/></g><g fill="red"><path fill="inherit" d="M0 0h10"/></g><g fill="red"><path d="M0 0h10" style="fill:blue"/></g><g fill="red" opacity="0.5"><rect height="10" width="10"/></g><g fill="var(--x)"><circle r="5"/></g><g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g><g fill="red" id="named"><path d="M0 0h1"/></g><g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g><g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g><g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g><a href="#x"><g fill="red"><path d="M0 0h1"/></g></a><switch><g fill="red"><path d="M0 0h1"/></g></switch><g fill="red" mask="url(#m)"><path d="M0 0h1"/></g><g fill="red" class="c"><path d="M0 0h1"/></g><g/><g/><g><g/></g></svg>
```

## prints {"mode":"minify","sortAttributes":true,"shortenSvgNumbers":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity=".5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"shortenSvgColors":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"shortenSvgPathData":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0"/></g>
  <g fill="red"><path fill="inherit" d="M0 0"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0"/><path d="M0 2"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0"/></g><path d="M0 4"/></g>
  <a href="#x"><g fill="red"><path d="M0 0"/></g></a>
  <switch><g fill="red"><path d="M0 0"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"sortSvgSymbols":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"convertSvgShapes":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><path d="M0 0H10V10H0z"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"cleanupSvgStructure":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 0h10v10z" fill="red" stroke="blue" stroke-width="2"/>
  <path d="M0 0h10" fill="green"/>
  <path d="M0 0h10" fill="red"/>
  <path d="M0 0h10" fill="blue"/>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <path d="M1 1h5" fill="red" stroke="blue"/>
  <path d="M0 0h1" transform="translate(10 10) scale(2)"/>
  <g fill="red" stroke-linecap="round"><path d="M0 0h1" fill="blue"/><path d="M0 4h1"/></g>
  <a href="#x"><path d="M0 0h1" fill="red"/></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
   
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"mergeSvgPaths":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"reuseSvgPaths":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g fill="red" stroke="blue" stroke-width="2"><path d="M0 0h10v10z"/></g>
  <g fill="red"><path fill="green" d="M0 0h10"/></g>
  <g fill="red"><path fill="inherit" d="M0 0h10"/></g>
  <g fill="red"><path d="M0 0h10" style="fill:blue"/></g>
  <g fill="red" opacity="0.5"><rect height="10" width="10"/></g>
  <g fill="var(--x)"><circle r="5"/></g>
  <g fill="red"><path d="M0 0h1"/><path d="M0 2h1"/></g>
  <g fill="red" id="named"><path d="M0 0h1"/></g>
  <g><g fill="red"><g stroke="blue"><path d="M1 1h5"/></g></g></g>
  <g transform="translate(10 10)"><g transform="scale(2)"><path d="M0 0h1"/></g></g>
  <g fill="red" stroke-linecap="round"><g fill="blue"><path d="M0 0h1"/></g><path d="M0 4h1"/></g>
  <a href="#x"><g fill="red"><path d="M0 0h1"/></g></a>
  <switch><g fill="red"><path d="M0 0h1"/></g></switch>
  <g fill="red" mask="url(#m)"><path d="M0 0h1"/></g>
  <g fill="red" class="c"><path d="M0 0h1"/></g>
  <g/><g> </g><g><g/></g>
</svg>
```
