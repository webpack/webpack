## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[47,52|54,56|53,54|56,57]" attr[58,64|66,68|65,66|68,69]" open[41,71|42,46|69,70]/ text[71,72] attr[78,79|81,83|80,81|83,84]" attr[85,86|88,90|87,88|90,91]" attr[92,97|99,101|98,99|101,102]" attr[103,109|111,113|110,111|113,114]" open[72,116|73,77|114,115]/ text[116,117] attr[123,124|126,128|125,126|128,129]" attr[130,131|133,135|132,133|135,136]" attr[137,142|144,146|143,144|146,147]" attr[148,154|156,158|155,156|158,159]" attr[160,164|166,170|165,166|170,171]" open[117,173|118,122|171,172]/ text[173,174] attr[180,181|183,185|182,183|185,186]" attr[187,188|190,192|189,190|192,193]" attr[194,199|201,204|200,201|204,205]" attr[206,212|214,217|213,214|217,218]" attr[219,223|225,229|224,225|229,230]" attr[231,237|239,242|238,239|242,243]" attr[244,260|262,267|261,262|267,268]" open[174,270|175,179|268,269]/ text[270,271] attr[277,278|280,283|279,280|283,284]" attr[285,286|288,292|287,288|292,293]" attr[294,299|301,308|300,301|308,309]" attr[310,316|318,321|317,318|321,322]" open[271,324|272,276|322,323]/ text[324,325] attr[331,336|338,341|337,338|341,342]" attr[343,349|351,352|350,351|352,353]" open[325,355|326,330|353,354]/ text[355,356] attr[362,367|369,373|368,369|373,374]" attr[375,381|383,384|382,383|384,385]" open[356,387|357,361|385,386]/ text[387,388] attr[394,399|401,404|400,401|404,405]" attr[406,412|414,415|413,414|415,416]" open[388,418|389,393|416,417]/ text[418,419] attr[425,430|432,433|431,432|433,434]" attr[435,441|443,444|442,443|444,445]" attr[446,448|450,451|449,450|451,452]" open[419,454|420,424|452,453]/ text[454,455] attr[461,466|468,469|467,468|469,470]" attr[471,477|479,480|478,479|480,481]" attr[482,487|489,497|488,489|497,498]" open[455,500|456,460|498,499]/ text[500,501] attr[507,512|514,515|513,514|515,516]" attr[517,523|525,526|524,525|526,527]" open[501,529|502,506|527,528]/ text[529,530] attr[536,541|543,544|542,543|544,545]" open[530,547|531,535|545,546]/ text[547,548] attr[554,559|561,562|560,561|562,563]" attr[564,570|572,573|571,572|573,574]" open[548,576|549,553|574,575]/ text[576,577] attr[583,584|586,589|585,586|589,590]" attr[591,596|598,599|597,598|599,600]" attr[601,607|609,610|608,609|610,611]" open[577,613|578,582|611,612]/ text[613,614] attr[620,621|623,632|622,623|632,633]" attr[634,635|637,646|636,637|646,647]" attr[648,653|655,656|654,655|656,657]" attr[658,664|666,667|665,666|667,668]" open[614,670|615,619|668,669]/ text[670,671] attr[679,686|688,714|687,688|714,715]" attr[716,721|723,725|722,723|725,726]" attr[727,733|735,737|734,735|737,738]" open[671,740|672,678|738,739]/ text[740,741] close[741,747|743,746] text[747,748] end=748
```

## parses: tree

```
Document[0,748]
  childNodes: Element[0,747] name="svg" name[1,4] content[40,741] startTag[0,40] endTag[741,747]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,71] name="rect" selfClosing name[42,46] content[71,71] startTag[41,71]
      attributes[0]: Attribute[47,57] name="width" value="32" name[47,52] value[54,56]
      attributes[1]: Attribute[58,69] name="height" value="32" name[58,64] value[66,68]
    childNodes[2]: Text[71,72] value="\n"
    childNodes[3]: Element[72,116] name="rect" selfClosing name[73,77] content[116,116] startTag[72,116]
      attributes[0]: Attribute[78,84] name="x" value="20" name[78,79] value[81,83]
      attributes[1]: Attribute[85,91] name="y" value="10" name[85,86] value[88,90]
      attributes[2]: Attribute[92,102] name="width" value="50" name[92,97] value[99,101]
      attributes[3]: Attribute[103,114] name="height" value="40" name[103,109] value[111,113]
    childNodes[4]: Text[116,117] value="\n"
    childNodes[5]: Element[117,173] name="rect" selfClosing name[118,122] content[173,173] startTag[117,173]
      attributes[0]: Attribute[123,129] name="x" value="10" name[123,124] value[126,128]
      attributes[1]: Attribute[130,136] name="y" value="10" name[130,131] value[133,135]
      attributes[2]: Attribute[137,147] name="width" value="10" name[137,142] value[144,146]
      attributes[3]: Attribute[148,159] name="height" value="10" name[148,154] value[156,158]
      attributes[4]: Attribute[160,171] name="fill" value="#666" name[160,164] value[166,170]
    childNodes[6]: Text[173,174] value="\n"
    childNodes[7]: Element[174,270] name="rect" selfClosing name[175,179] content[270,270] startTag[174,270]
      attributes[0]: Attribute[180,186] name="x" value="20" name[180,181] value[183,185]
      attributes[1]: Attribute[187,193] name="y" value="10" name[187,188] value[190,192]
      attributes[2]: Attribute[194,205] name="width" value="150" name[194,199] value[201,204]
      attributes[3]: Attribute[206,218] name="height" value="100" name[206,212] value[214,217]
      attributes[4]: Attribute[219,230] name="fill" value="none" name[219,223] value[225,229]
      attributes[5]: Attribute[231,243] name="stroke" value="red" name[231,237] value[239,242]
      attributes[6]: Attribute[244,268] name="stroke-dasharray" value="37 11" name[244,260] value[262,267]
    childNodes[8]: Text[270,271] value="\n"
    childNodes[9]: Element[271,324] name="rect" selfClosing name[272,276] content[324,324] startTag[271,324]
      attributes[0]: Attribute[277,284] name="x" value="-.5" name[277,278] value[280,283]
      attributes[1]: Attribute[285,293] name="y" value="1.25" name[285,286] value[288,292]
      attributes[2]: Attribute[294,309] name="width" value="150.125" name[294,299] value[301,308]
      attributes[3]: Attribute[310,322] name="height" value="100" name[310,316] value[318,321]
    childNodes[10]: Text[324,325] value="\n"
    childNodes[11]: Element[325,355] name="rect" selfClosing name[326,330] content[355,355] startTag[325,355]
      attributes[0]: Attribute[331,342] name="width" value="1.1" name[331,336] value[338,341]
      attributes[1]: Attribute[343,353] name="height" value="2" name[343,349] value[351,352]
    childNodes[12]: Text[355,356] value="\n"
    childNodes[13]: Element[356,387] name="rect" selfClosing name[357,361] content[387,387] startTag[356,387]
      attributes[0]: Attribute[362,374] name="width" value="100%" name[362,367] value[369,373]
      attributes[1]: Attribute[375,385] name="height" value="5" name[375,381] value[383,384]
    childNodes[14]: Text[387,388] value="\n"
    childNodes[15]: Element[388,418] name="rect" selfClosing name[389,393] content[418,418] startTag[388,418]
      attributes[0]: Attribute[394,405] name="width" value="5px" name[394,399] value[401,404]
      attributes[1]: Attribute[406,416] name="height" value="5" name[406,412] value[414,415]
    childNodes[16]: Text[418,419] value="\n"
    childNodes[17]: Element[419,454] name="rect" selfClosing name[420,424] content[454,454] startTag[419,454]
      attributes[0]: Attribute[425,434] name="width" value="5" name[425,430] value[432,433]
      attributes[1]: Attribute[435,445] name="height" value="5" name[435,441] value[443,444]
      attributes[2]: Attribute[446,452] name="rx" value="1" name[446,448] value[450,451]
    childNodes[18]: Text[454,455] value="\n"
    childNodes[19]: Element[455,500] name="rect" selfClosing name[456,460] content[500,500] startTag[455,500]
      attributes[0]: Attribute[461,470] name="width" value="5" name[461,466] value[468,469]
      attributes[1]: Attribute[471,481] name="height" value="5" name[471,477] value[479,480]
      attributes[2]: Attribute[482,498] name="style" value="fill:red" name[482,487] value[489,497]
    childNodes[20]: Text[500,501] value="\n"
    childNodes[21]: Element[501,529] name="rect" selfClosing name[502,506] content[529,529] startTag[501,529]
      attributes[0]: Attribute[507,516] name="width" value="0" name[507,512] value[514,515]
      attributes[1]: Attribute[517,527] name="height" value="5" name[517,523] value[525,526]
    childNodes[22]: Text[529,530] value="\n"
    childNodes[23]: Element[530,547] name="rect" selfClosing name[531,535] content[547,547] startTag[530,547]
      attributes: Attribute[536,545] name="width" value="5" name[536,541] value[543,544]
    childNodes[24]: Text[547,548] value="\n"
    childNodes[25]: Element[548,576] name="rect" selfClosing name[549,553] content[576,576] startTag[548,576]
      attributes[0]: Attribute[554,563] name="width" value="1" name[554,559] value[561,562]
      attributes[1]: Attribute[564,574] name="height" value="1" name[564,570] value[572,573]
    childNodes[26]: Text[576,577] value="\n"
    childNodes[27]: Element[577,613] name="rect" selfClosing name[578,582] content[613,613] startTag[577,613]
      attributes[0]: Attribute[583,590] name="x" value="1e7" name[583,584] value[586,589]
      attributes[1]: Attribute[591,600] name="width" value="5" name[591,596] value[598,599]
      attributes[2]: Attribute[601,611] name="height" value="5" name[601,607] value[609,610]
    childNodes[28]: Text[613,614] value="\n"
    childNodes[29]: Element[614,670] name="rect" selfClosing name[615,619] content[670,670] startTag[614,670]
      attributes[0]: Attribute[620,633] name="x" value="-123456.5" name[620,621] value[623,632]
      attributes[1]: Attribute[634,647] name="y" value="-123456.5" name[634,635] value[637,646]
      attributes[2]: Attribute[648,657] name="width" value="1" name[648,653] value[655,656]
      attributes[3]: Attribute[658,668] name="height" value="1" name[658,664] value[666,667]
    childNodes[30]: Text[670,671] value="\n"
    childNodes[31]: Element[671,740] name="s:rect" selfClosing name[672,678] content[740,740] startTag[671,740]
      attributes[0]: Attribute[679,715] name="xmlns:s" value="http://www.w3.org/2000/svg" name[679,686] value[688,714]
      attributes[1]: Attribute[716,726] name="width" value="32" name[716,721] value[723,725]
      attributes[2]: Attribute[727,738] name="height" value="32" name[727,733] value[735,737]
    childNodes[32]: Text[740,741] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<rect width="32" height="32"/>
<rect x="20" y="10" width="50" height="40"/>
<rect x="10" y="10" width="10" height="10" fill="#666"/>
<rect
  x="20" y="10" width="150" height="100" fill="none" stroke="red"
  stroke-dasharray="37 11"
/>
<rect x="-.5" y="1.25" width="150.125" height="100"/>
<rect width="1.1" height="2"/>
<rect width="100%" height="5"/>
<rect width="5px" height="5"/>
<rect width="5" height="5" rx="1"/>
<rect width="5" height="5" style="fill:red"/>
<rect width="0" height="5"/>
<rect width="5"/>
<rect width="1" height="1"/>
<rect x="1e7" width="5" height="5"/>
<rect x="-123456.5" y="-123456.5" width="1" height="1"/>
<s:rect xmlns:s="http://www.w3.org/2000/svg" width="32" height="32"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0H32V32H0"/><path d="M20 10H70V50H20"/><path d="M10 10H20V20H10" fill="#666"/><rect x="20" y="10" width="150" height="100" fill="none" stroke="red" stroke-dasharray="37 11"/><path d="M-.5 1.25h150.125v100H-.5"/><rect width="1.1" height="2"/><rect width="100%" height="5"/><rect width="5px" height="5"/><rect width="5" height="5" rx="1"/><rect width="5" height="5" style="fill:red"/><rect width="0" height="5"/><rect width="5"/><path d="M0 0H1V1H0"/><rect x="1e7" width="5" height="5"/><path d="M-123456.5-123456.5h1v1h-1"/><s:path d="M0 0H32V32H0" xmlns:s="http://www.w3.org/2000/svg"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0H32V32H0z"/><path d="M20 10H70V50H20z"/><path d="M10 10H20V20H10z" fill="#666"/><rect x="20" y="10" width="150" height="100" fill="none" stroke="red" stroke-dasharray="37 11"/><path d="M-.5 1.25H149.625V101.25H-.5z"/><rect width="1.1" height="2"/><rect width="100%" height="5"/><rect width="5px" height="5"/><rect width="5" height="5" rx="1"/><rect width="5" height="5" style="fill:red"/><rect width="0" height="5"/><rect width="5"/><path d="M0 0H1V1H0z"/><rect x="1e7" width="5" height="5"/><rect x="-123456.5" y="-123456.5" width="1" height="1"/><s:path d="M0 0H32V32H0z" xmlns:s="http://www.w3.org/2000/svg"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<rect width="32" height="32"/>
<rect x="20" y="10" width="50" height="40"/>
<rect x="10" y="10" width="10" height="10" fill="#666"/>
<rect x="20" y="10" width="150" height="100" fill="none" stroke="red" stroke-dasharray="37 11"/>
<rect x="-.5" y="1.25" width="150.125" height="100"/>
<rect width="1.1" height="2"/>
<rect width="100%" height="5"/>
<rect width="5px" height="5"/>
<rect width="5" height="5" rx="1"/>
<rect width="5" height="5" style="fill:red"/>
<rect width="0" height="5"/>
<rect width="5"/>
<rect width="1" height="1"/>
<rect x="1e7" width="5" height="5"/>
<rect x="-123456.5" y="-123456.5" width="1" height="1"/>
<s:rect xmlns:s="http://www.w3.org/2000/svg" width="32" height="32"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<rect width="32" height="32"/>
<rect x="20" y="10" width="50" height="40"/>
<rect x="10" y="10" width="10" height="10" fill="#666"/>
<rect x="20" y="10" width="150" height="100" fill="none" stroke="red" stroke-dasharray="37 11"/>
<rect x="-.5" y="1.25" width="150.125" height="100"/>
<rect width="1.1" height="2"/>
<rect width="100%" height="5"/>
<rect width="5px" height="5"/>
<rect width="5" height="5" rx="1"/>
<rect width="5" height="5" style="fill:red"/>
<rect width="0" height="5"/>
<rect width="5"/>
<rect width="1" height="1"/>
<rect x="1e7" width="5" height="5"/>
<rect x="-123456.5" y="-123456.5" width="1" height="1"/>
<s:rect xmlns:s="http://www.w3.org/2000/svg" width="32" height="32"/>
</svg>

```
