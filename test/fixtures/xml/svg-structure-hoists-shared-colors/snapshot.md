## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,44|42,43] attr[50,55|57,60|56,57|60,61]" attr[62,66|68,80|67,68|80,81]" attr[82,87|89,90|88,89|90,91]" attr[92,98|100,101|99,100|101,102]" open[44,104|45,49|102,103]/ attr[112,117|119,122|118,119|122,123]" attr[124,128|130,142|129,130|142,143]" attr[144,145|147,148|146,147|148,149]" open[104,151|105,111|149,150]/ close[151,155|153,154] text[155,156] open[156,159|157,158] attr[165,170|172,175|171,172|175,176]" attr[177,182|184,185|183,184|185,186]" attr[187,193|195,196|194,195|196,197]" open[159,199|160,164|197,198]/ attr[208,213|215,218|214,215|218,219]" open[199,221|200,207|219,220]/ close[221,225|223,224] text[225,226] open[226,229|227,228] attr[235,240|242,245|241,242|245,246]" attr[247,252|254,255|253,254|255,256]" attr[257,263|265,266|264,265|266,267]" open[229,269|230,234|267,268]/ open[269,279|270,277|277,278]/ close[279,283|281,282] text[283,284] attr[287,293|295,315|294,295|315,316]" open[284,317|285,286] attr[323,328|330,333|329,330|333,334]" attr[335,340|342,343|341,342|343,344]" attr[345,351|353,354|352,353|354,355]" open[317,357|318,322|355,356]/ attr[365,370|372,375|371,372|375,376]" attr[377,378|380,381|379,380|381,382]" open[357,384|358,364|382,383]/ close[384,388|386,387] text[388,389] attr[392,407|409,418|408,409|418,419]" open[389,420|390,391] attr[426,431|433,436|432,433|436,437]" open[420,438|421,425] text[438,439] close[439,446|441,445] attr[452,457|459,462|458,459|462,463]" open[446,464|447,451] text[464,465] close[465,472|467,471] close[472,476|474,475] text[476,477] open[477,480|478,479] attr[486,491|493,505|492,493|505,506]" attr[507,512|514,515|513,514|515,516]" attr[517,523|525,526|524,525|526,527]" open[480,529|481,485|527,528]/ attr[537,542|544,556|543,544|556,557]" attr[558,559|561,562|560,561|562,563]" open[529,565|530,536|563,564]/ close[565,569|567,568] text[569,570] open[570,573|571,572] attr[579,584|586,589|585,586|589,590]" attr[591,596|598,599|597,598|599,600]" attr[601,607|609,610|608,609|610,611]" open[573,613|574,578|611,612]/ attr[621,626|628,632|627,628|632,633]" attr[634,635|637,638|636,637|638,639]" open[613,641|614,620|639,640]/ close[641,645|643,644] text[645,646] open[646,649|647,648] attr[655,660|662,665|661,662|665,666]" attr[667,672|674,675|673,674|675,676]" attr[677,683|685,686|684,685|686,687]" open[649,689|650,654|687,688]/ attr[696,701|703,706|702,703|706,707]" open[689,708|690,695] text[708,709] close[709,717|711,716] close[717,721|719,720] text[721,722] close[722,728|724,727] text[728,729] end=729
```

## parses: tree

```
Document[0,729]
  childNodes: Element[0,728] name="svg" name[1,4] content[40,722] startTag[0,40] endTag[722,728]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,155] name="g" name[42,43] content[44,151] startTag[41,44] endTag[151,155]
      childNodes[0]: Element[44,104] name="rect" selfClosing name[45,49] content[104,104] startTag[44,104]
        attributes[0]: Attribute[50,61] name="color" value="red" name[50,55] value[57,60]
        attributes[1]: Attribute[62,81] name="fill" value="currentColor" name[62,66] value[68,80]
        attributes[2]: Attribute[82,91] name="width" value="1" name[82,87] value[89,90]
        attributes[3]: Attribute[92,102] name="height" value="1" name[92,98] value[100,101]
      childNodes[1]: Element[104,151] name="circle" selfClosing name[105,111] content[151,151] startTag[104,151]
        attributes[0]: Attribute[112,123] name="color" value="red" name[112,117] value[119,122]
        attributes[1]: Attribute[124,143] name="fill" value="currentColor" name[124,128] value[130,142]
        attributes[2]: Attribute[144,149] name="r" value="1" name[144,145] value[147,148]
    childNodes[2]: Text[155,156] value="\n"
    childNodes[3]: Element[156,225] name="g" name[157,158] content[159,221] startTag[156,159] endTag[221,225]
      childNodes[0]: Element[159,199] name="rect" selfClosing name[160,164] content[199,199] startTag[159,199]
        attributes[0]: Attribute[165,176] name="color" value="red" name[165,170] value[172,175]
        attributes[1]: Attribute[177,186] name="width" value="1" name[177,182] value[184,185]
        attributes[2]: Attribute[187,197] name="height" value="1" name[187,193] value[195,196]
      childNodes[1]: Element[199,221] name="unknown" selfClosing name[200,207] content[221,221] startTag[199,221]
        attributes: Attribute[208,219] name="color" value="red" name[208,213] value[215,218]
    childNodes[4]: Text[225,226] value="\n"
    childNodes[5]: Element[226,283] name="g" name[227,228] content[229,279] startTag[226,229] endTag[279,283]
      childNodes[0]: Element[229,269] name="rect" selfClosing name[230,234] content[269,269] startTag[229,269]
        attributes[0]: Attribute[235,246] name="color" value="red" name[235,240] value[242,245]
        attributes[1]: Attribute[247,256] name="width" value="1" name[247,252] value[254,255]
        attributes[2]: Attribute[257,267] name="height" value="1" name[257,263] value[265,266]
      childNodes[1]: Element[269,279] name="unknown" selfClosing name[270,277] content[279,279] startTag[269,279]
    childNodes[6]: Text[283,284] value="\n"
    childNodes[7]: Element[284,388] name="g" name[285,286] content[317,384] startTag[284,317] endTag[384,388]
      attributes: Attribute[287,316] name="filter" value="drop-shadow(1px 1px)" name[287,293] value[295,315]
      childNodes[0]: Element[317,357] name="rect" selfClosing name[318,322] content[357,357] startTag[317,357]
        attributes[0]: Attribute[323,334] name="color" value="red" name[323,328] value[330,333]
        attributes[1]: Attribute[335,344] name="width" value="1" name[335,340] value[342,343]
        attributes[2]: Attribute[345,355] name="height" value="1" name[345,351] value[353,354]
      childNodes[1]: Element[357,384] name="circle" selfClosing name[358,364] content[384,384] startTag[357,384]
        attributes[0]: Attribute[365,376] name="color" value="red" name[365,370] value[372,375]
        attributes[1]: Attribute[377,382] name="r" value="1" name[377,378] value[380,381]
    childNodes[8]: Text[388,389] value="\n"
    childNodes[9]: Element[389,476] name="g" name[390,391] content[420,472] startTag[389,420] endTag[472,476]
      attributes: Attribute[392,419] name="text-decoration" value="underline" name[392,407] value[409,418]
      childNodes[0]: Element[420,446] name="text" name[421,425] content[438,439] startTag[420,438] endTag[439,446]
        attributes: Attribute[426,437] name="color" value="red" name[426,431] value[433,436]
        childNodes: Text[438,439] value="a"
      childNodes[1]: Element[446,472] name="text" name[447,451] content[464,465] startTag[446,464] endTag[465,472]
        attributes: Attribute[452,463] name="color" value="red" name[452,457] value[459,462]
        childNodes: Text[464,465] value="b"
    childNodes[10]: Text[476,477] value="\n"
    childNodes[11]: Element[477,569] name="g" name[478,479] content[480,565] startTag[477,480] endTag[565,569]
      childNodes[0]: Element[480,529] name="rect" selfClosing name[481,485] content[529,529] startTag[480,529]
        attributes[0]: Attribute[486,506] name="color" value="currentColor" name[486,491] value[493,505]
        attributes[1]: Attribute[507,516] name="width" value="1" name[507,512] value[514,515]
        attributes[2]: Attribute[517,527] name="height" value="1" name[517,523] value[525,526]
      childNodes[1]: Element[529,565] name="circle" selfClosing name[530,536] content[565,565] startTag[529,565]
        attributes[0]: Attribute[537,557] name="color" value="currentColor" name[537,542] value[544,556]
        attributes[1]: Attribute[558,563] name="r" value="1" name[558,559] value[561,562]
    childNodes[12]: Text[569,570] value="\n"
    childNodes[13]: Element[570,645] name="g" name[571,572] content[573,641] startTag[570,573] endTag[641,645]
      childNodes[0]: Element[573,613] name="rect" selfClosing name[574,578] content[613,613] startTag[573,613]
        attributes[0]: Attribute[579,590] name="color" value="red" name[579,584] value[586,589]
        attributes[1]: Attribute[591,600] name="width" value="1" name[591,596] value[598,599]
        attributes[2]: Attribute[601,611] name="height" value="1" name[601,607] value[609,610]
      childNodes[1]: Element[613,641] name="circle" selfClosing name[614,620] content[641,641] startTag[613,641]
        attributes[0]: Attribute[621,633] name="color" value="blue" name[621,626] value[628,632]
        attributes[1]: Attribute[634,639] name="r" value="1" name[634,635] value[637,638]
    childNodes[14]: Text[645,646] value="\n"
    childNodes[15]: Element[646,721] name="g" name[647,648] content[649,717] startTag[646,649] endTag[717,721]
      childNodes[0]: Element[649,689] name="rect" selfClosing name[650,654] content[689,689] startTag[649,689]
        attributes[0]: Attribute[655,666] name="color" value="red" name[655,660] value[662,665]
        attributes[1]: Attribute[667,676] name="width" value="1" name[667,672] value[674,675]
        attributes[2]: Attribute[677,687] name="height" value="1" name[677,683] value[685,686]
      childNodes[1]: Element[689,717] name="title" name[690,695] content[708,709] startTag[689,708] endTag[709,717]
        attributes: Attribute[696,707] name="color" value="red" name[696,701] value[703,706]
        childNodes: Text[708,709] value="t"
    childNodes[16]: Text[721,722] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g><rect color="red" fill="currentColor" width="1" height="1"/><circle color="red" fill="currentColor" r="1"/></g>
<g><rect color="red" width="1" height="1"/><unknown color="red"/></g>
<g><rect color="red" width="1" height="1"/><unknown/></g>
<g filter="drop-shadow(1px 1px)"><rect color="red" width="1" height="1"/><circle color="red" r="1"/></g>
<g text-decoration="underline"><text color="red">a</text><text color="red">b</text></g>
<g><rect color="currentColor" width="1" height="1"/><circle color="currentColor" r="1"/></g>
<g><rect color="red" width="1" height="1"/><circle color="blue" r="1"/></g>
<g><rect color="red" width="1" height="1"/><title color="red">t</title></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g color="red"><rect fill="currentColor" width="1" height="1"/><circle fill="currentColor" r="1"/></g><g color="red"><rect width="1" height="1"/><unknown/></g><rect color="red" width="1" height="1"/><unknown/><g filter="drop-shadow(1px 1px)"><rect color="red" width="1" height="1"/><circle color="red" r="1"/></g><g text-decoration="underline"><text color="red">a</text><text color="red">b</text></g><rect color="currentColor" width="1" height="1"/><circle color="currentColor" r="1"/><rect color="red" width="1" height="1"/><circle color="blue" r="1"/><rect color="red" width="1" height="1"/><title color="red">t</title></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g><rect color="red" fill="currentColor" width="1" height="1"/><circle color="red" fill="currentColor" r="1"/></g>
<g><rect color="red" width="1" height="1"/><unknown color="red"/></g>
<g><rect color="red" width="1" height="1"/><unknown/></g>
<g filter="drop-shadow(1px 1px)"><rect color="red" width="1" height="1"/><circle color="red" r="1"/></g>
<g text-decoration="underline"><text color="red">a</text><text color="red">b</text></g>
<g><rect color="currentColor" width="1" height="1"/><circle color="currentColor" r="1"/></g>
<g><rect color="red" width="1" height="1"/><circle color="blue" r="1"/></g>
<g><rect color="red" width="1" height="1"/><title color="red">t</title></g>
</svg>

```
