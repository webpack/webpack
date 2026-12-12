## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,85] attr[88,92|94,100|93,94|100,101]" attr[102,112|114,117|113,114|117,118]" attr[119,129|131,137|130,131|137,138]" open[85,139|86,87] attr[145,150|152,153|151,152|153,154]" attr[155,161|163,164|162,163|164,165]" open[139,167|140,144|165,166]/ close[167,171|169,170] text[171,173] attr[176,180|182,188|181,182|188,189]" attr[190,200|202,209|201,202|209,210]" open[173,211|174,175] attr[217,222|224,225|223,224|225,226]" attr[227,233|235,236|234,235|236,237]" open[211,239|212,216|237,238]/ close[239,243|241,242] text[243,245] attr[248,252|254,260|253,254|260,261]" attr[262,272|274,279|273,274|279,280]" attr[281,291|293,301|292,293|301,302]" open[245,303|246,247] attr[309,314|316,317|315,316|317,318]" attr[319,325|327,328|326,327|328,329]" open[303,331|304,308|329,330]/ close[331,335|333,334] text[335,337] attr[340,344|346,352|345,346|352,353]" attr[354,364|366,369|365,366|369,370]" attr[371,377|379,384|378,379|384,385]" open[337,386|338,339] attr[392,397|399,400|398,399|400,401]" attr[402,408|410,411|409,410|411,412]" open[386,414|387,391|412,413]/ close[414,418|416,417] text[418,420] attr[425,429|431,433|430,431|433,434]" attr[435,445|447,450|446,447|450,451]" open[420,453|421,424|451,452]/ text[453,455] attr[458,462|464,470|463,464|470,471]" attr[472,483|485,506|484,485|506,507]" open[455,508|456,457] attr[514,519|521,522|520,521|522,523]" attr[524,530|532,533|531,532|533,534]" open[508,536|509,513|534,535]/ close[536,540|538,539] text[540,542] attr[545,549|551,557|550,551|557,558]" attr[559,570|572,576|571,572|576,577]" open[542,578|543,544] open[578,585|579,584] text[585,588] close[588,596|590,595] close[596,600|598,599] text[600,602] attr[605,609|611,617|610,611|617,618]" attr[619,630|632,633|631,632|633,634]" open[602,636|603,604|634,635]/ text[636,638] attr[643,650|652,678|651,652|678,679]" attr[680,691|693,701|692,693|701,702]" open[638,704|639,642|702,703]/ text[704,705] close[705,711|707,710] text[711,712] end=712
```

## parses: tree

```
Document[0,712]
  childNodes: Element[0,711] name="svg" name[1,4] content[83,705] startTag[0,83] endTag[705,711]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,85] value="\n\t"
    childNodes[1]: Element[85,171] name="a" name[86,87] content[139,167] startTag[85,139] endTag[167,171]
      attributes[0]: Attribute[88,101] name="href" value="a.html" name[88,92] value[94,100]
      attributes[1]: Attribute[102,118] name="xlink:show" value="new" name[102,112] value[114,117]
      attributes[2]: Attribute[119,138] name="xlink:type" value="simple" name[119,129] value[131,137]
      childNodes: Element[139,167] name="rect" selfClosing name[140,144] content[167,167] startTag[139,167]
        attributes[0]: Attribute[145,154] name="width" value="1" name[145,150] value[152,153]
        attributes[1]: Attribute[155,165] name="height" value="1" name[155,161] value[163,164]
    childNodes[2]: Text[171,173] value="\n\t"
    childNodes[3]: Element[173,243] name="a" name[174,175] content[211,239] startTag[173,211] endTag[239,243]
      attributes[0]: Attribute[176,189] name="href" value="b.html" name[176,180] value[182,188]
      attributes[1]: Attribute[190,210] name="xlink:show" value="replace" name[190,200] value[202,209]
      childNodes: Element[211,239] name="rect" selfClosing name[212,216] content[239,239] startTag[211,239]
        attributes[0]: Attribute[217,226] name="width" value="1" name[217,222] value[224,225]
        attributes[1]: Attribute[227,237] name="height" value="1" name[227,233] value[235,236]
    childNodes[4]: Text[243,245] value="\n\t"
    childNodes[5]: Element[245,335] name="a" name[246,247] content[303,331] startTag[245,303] endTag[331,335]
      attributes[0]: Attribute[248,261] name="href" value="c.html" name[248,252] value[254,260]
      attributes[1]: Attribute[262,280] name="xlink:show" value="embed" name[262,272] value[274,279]
      attributes[2]: Attribute[281,302] name="xlink:type" value="extended" name[281,291] value[293,301]
      childNodes: Element[303,331] name="rect" selfClosing name[304,308] content[331,331] startTag[303,331]
        attributes[0]: Attribute[309,318] name="width" value="1" name[309,314] value[316,317]
        attributes[1]: Attribute[319,329] name="height" value="1" name[319,325] value[327,328]
    childNodes[6]: Text[335,337] value="\n\t"
    childNodes[7]: Element[337,418] name="a" name[338,339] content[386,414] startTag[337,386] endTag[414,418]
      attributes[0]: Attribute[340,353] name="href" value="d.html" name[340,344] value[346,352]
      attributes[1]: Attribute[354,370] name="xlink:show" value="new" name[354,364] value[366,369]
      attributes[2]: Attribute[371,385] name="target" value="frame" name[371,377] value[379,384]
      childNodes: Element[386,414] name="rect" selfClosing name[387,391] content[414,414] startTag[386,414]
        attributes[0]: Attribute[392,401] name="width" value="1" name[392,397] value[399,400]
        attributes[1]: Attribute[402,412] name="height" value="1" name[402,408] value[410,411]
    childNodes[8]: Text[418,420] value="\n\t"
    childNodes[9]: Element[420,453] name="use" selfClosing name[421,424] content[453,453] startTag[420,453]
      attributes[0]: Attribute[425,434] name="href" value="#x" name[425,429] value[431,433]
      attributes[1]: Attribute[435,451] name="xlink:show" value="new" name[435,445] value[447,450]
    childNodes[10]: Text[453,455] value="\n\t"
    childNodes[11]: Element[455,540] name="a" name[456,457] content[508,536] startTag[455,508] endTag[536,540]
      attributes[0]: Attribute[458,471] name="href" value="e.html" name[458,462] value[464,470]
      attributes[1]: Attribute[472,507] name="xlink:title" value="Duck & <Go>" name[472,483] value[485,506]
      childNodes: Element[508,536] name="rect" selfClosing name[509,513] content[536,536] startTag[508,536]
        attributes[0]: Attribute[514,523] name="width" value="1" name[514,519] value[521,522]
        attributes[1]: Attribute[524,534] name="height" value="1" name[524,530] value[532,533]
    childNodes[12]: Text[540,542] value="\n\t"
    childNodes[13]: Element[542,600] name="a" name[543,544] content[578,596] startTag[542,578] endTag[596,600]
      attributes[0]: Attribute[545,558] name="href" value="f.html" name[545,549] value[551,557]
      attributes[1]: Attribute[559,577] name="xlink:title" value="kept" name[559,570] value[572,576]
      childNodes: Element[578,596] name="title" name[579,584] content[585,588] startTag[578,585] endTag[588,596]
        childNodes: Text[585,588] value="own"
    childNodes[14]: Text[600,602] value="\n\t"
    childNodes[15]: Element[602,636] name="a" selfClosing name[603,604] content[636,636] startTag[602,636]
      attributes[0]: Attribute[605,618] name="href" value="g.html" name[605,609] value[611,617]
      attributes[1]: Attribute[619,634] name="xlink:title" value=" " name[619,630] value[632,633]
    childNodes[16]: Text[636,638] value="\n\t"
    childNodes[17]: Element[638,704] name="s:a" selfClosing name[639,642] content[704,704] startTag[638,704]
      attributes[0]: Attribute[643,679] name="xmlns:s" value="http://www.w3.org/2000/svg" name[643,650] value[652,678]
      attributes[1]: Attribute[680,702] name="xlink:title" value="prefixed" name[680,691] value[693,701]
    childNodes[18]: Text[704,705] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
	<a href="a.html" xlink:show="new" xlink:type="simple"><rect width="1" height="1"/></a>
	<a href="b.html" xlink:show="replace"><rect width="1" height="1"/></a>
	<a href="c.html" xlink:show="embed" xlink:type="extended"><rect width="1" height="1"/></a>
	<a href="d.html" xlink:show="new" target="frame"><rect width="1" height="1"/></a>
	<use href="#x" xlink:show="new"/>
	<a href="e.html" xlink:title="Duck &amp; &lt;Go&gt;"><rect width="1" height="1"/></a>
	<a href="f.html" xlink:title="kept"><title>own</title></a>
	<a href="g.html" xlink:title=" "/>
	<s:a xmlns:s="http://www.w3.org/2000/svg" xlink:title="prefixed"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<a href="a.html" xlink:show="new" xlink:type="simple"><rect width="1" height="1"/></a>
	<a href="b.html" xlink:show="replace"><rect width="1" height="1"/></a>
	<a href="c.html" xlink:show="embed" xlink:type="extended"><rect width="1" height="1"/></a>
	<a href="d.html" xlink:show="new" target="frame"><rect width="1" height="1"/></a>
	<use href="#x" xlink:show="new"/>
	<a href="e.html" xlink:title="Duck &amp; &lt;Go>"><rect width="1" height="1"/></a>
	<a href="f.html" xlink:title="kept"><title>own</title></a>
	<a href="g.html" xlink:title=" "/>
	<s:a xmlns:s="http://www.w3.org/2000/svg" xlink:title="prefixed"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgXlink":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><a href="a.html" target="_blank"><rect width="1" height="1"/></a><a href="b.html" target="_self"><rect width="1" height="1"/></a><a href="c.html" xlink:show="embed" xlink:type="extended"><rect width="1" height="1"/></a><a href="d.html" xlink:show="new" target="frame"><rect width="1" height="1"/></a><use href="#x" xlink:show="new"/><a href="e.html"><title>Duck &amp; &lt;Go&gt;</title><rect width="1" height="1"/></a><a href="f.html" xlink:title="kept"><title>own</title></a><a href="g.html" xlink:title=" "/><s:a xmlns:s="http://www.w3.org/2000/svg"><s:title>prefixed</s:title></s:a></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgXlink":true,"removeUnusedSvgNamespaces":true,"removeSvgTitles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><a href="a.html" target="_blank"><rect width="1" height="1"/></a><a href="b.html" target="_self"><rect width="1" height="1"/></a><a href="c.html" xlink:show="embed" xlink:type="extended"><rect width="1" height="1"/></a><a href="d.html" xlink:show="new" target="frame"><rect width="1" height="1"/></a><use href="#x" xlink:show="new"/><a href="e.html"><rect width="1" height="1"/></a><a href="f.html"/><a href="g.html"/><s:a xmlns:s="http://www.w3.org/2000/svg"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<a href="a.html" xlink:show="new" xlink:type="simple"><rect width="1" height="1"/></a>
	<a href="b.html" xlink:show="replace"><rect width="1" height="1"/></a>
	<a href="c.html" xlink:show="embed" xlink:type="extended"><rect width="1" height="1"/></a>
	<a href="d.html" xlink:show="new" target="frame"><rect width="1" height="1"/></a>
	<use href="#x" xlink:show="new"/>
	<a href="e.html" xlink:title="Duck &amp; &lt;Go&gt;"><rect width="1" height="1"/></a>
	<a href="f.html" xlink:title="kept"><title>own</title></a>
	<a href="g.html" xlink:title=" "/>
	<s:a xmlns:s="http://www.w3.org/2000/svg" xlink:title="prefixed"/>
</svg>

```
