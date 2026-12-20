## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,62|59,60|62,63]" attr[64,81|83,97|82,83|97,98]" open[0,99|1,4] text[99,101] attr[109,111|113,114|112,113|114,115]" open[101,116|102,108] attr[126,128|130,131|129,130|131,132]" attr[133,135|137,138|136,137|138,139]" open[116,141|117,125|139,140]/ close[141,150|143,149] text[150,152] attr[157,162|164,166|163,164|166,167]" attr[168,174|176,178|175,176|178,179]" attr[180,197|199,213|198,199|213,214]" open[152,215|153,156] attr[221,226|228,230|227,228|230,231]" attr[232,238|240,242|239,240|242,243]" open[215,245|216,220|243,244]/ close[245,251|247,250] text[251,253] attr[259,261|263,264|262,263|264,265]" attr[266,271|273,276|272,273|276,277]" attr[278,284|286,288|285,286|288,289]" attr[290,307|309,325|308,309|325,326]" open[253,327|254,258] attr[333,338|340,341|339,340|341,342]" attr[343,349|351,352|350,351|352,353]" open[327,355|328,332|353,354]/ close[355,362|357,361] text[362,364] attr[373,375|377,378|376,377|378,379]" attr[380,385|387,390|386,387|390,391]" attr[392,398|400,402|399,400|402,403]" attr[404,421|423,437|422,423|437,438]" open[364,439|365,372] attr[445,450|452,453|451,452|453,454]" attr[455,461|463,464|462,463|464,465]" open[439,467|440,444|465,466]/ close[467,477|469,476] text[477,479] attr[485,487|489,490|488,489|490,491]" attr[492,497|499,502|498,499|502,503]" attr[504,521|523,537|522,523|537,538]" open[479,539|480,484] attr[545,550|552,553|551,552|553,554]" attr[555,561|563,564|562,563|564,565]" open[539,567|540,544|565,566]/ close[567,574|569,573] text[574,576] attr[579,596|598,612|597,598|612,613]" attr[614,620|622,629|621,622|629,630]" open[576,631|577,578] attr[637,642|644,646|643,644|646,647]" attr[648,654|656,658|655,656|658,659]" open[631,661|632,636|659,660]/ close[661,665|663,664] text[665,667] attr[673,678|680,682|679,680|682,683]" attr[684,690|692,694|691,692|694,695]" attr[696,700|702,709|701,702|709,710]" attr[711,715|717,724|716,717|724,725]" open[667,727|668,672|725,726]/ text[727,729] attr[735,740|742,744|741,742|744,745]" attr[746,752|754,756|753,754|756,757]" attr[758,762|764,771|763,764|771,772]" open[729,774|730,734|772,773]/ text[774,775] close[775,781|777,780] text[781,782] end=782
```

## parses: tree

```
Document[0,782]
  childNodes: Element[0,781] name="svg" name[1,4] content[99,775] startTag[0,99] endTag[775,781]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,63] name="height" value="50" name[52,58] value[60,62]
    attributes[3]: Attribute[64,98] name="enable-background" value="new 0 0 100 50" name[64,81] value[83,97]
    childNodes[0]: Text[99,101] value="\n\t"
    childNodes[1]: Element[101,150] name="filter" name[102,108] content[116,141] startTag[101,116] endTag[141,150]
      attributes: Attribute[109,115] name="id" value="f" name[109,111] value[113,114]
      childNodes: Element[116,141] name="feOffset" selfClosing name[117,125] content[141,141] startTag[116,141]
        attributes[0]: Attribute[126,132] name="dx" value="0" name[126,128] value[130,131]
        attributes[1]: Attribute[133,139] name="dy" value="5" name[133,135] value[137,138]
    childNodes[2]: Text[150,152] value="\n\t"
    childNodes[3]: Element[152,251] name="svg" name[153,156] content[215,245] startTag[152,215] endTag[245,251]
      attributes[0]: Attribute[157,167] name="width" value="50" name[157,162] value[164,166]
      attributes[1]: Attribute[168,179] name="height" value="50" name[168,174] value[176,178]
      attributes[2]: Attribute[180,214] name="enable-background" value="new 0 0 100 50" name[180,197] value[199,213]
      childNodes: Element[215,245] name="rect" selfClosing name[216,220] content[245,245] startTag[215,245]
        attributes[0]: Attribute[221,231] name="width" value="10" name[221,226] value[228,230]
        attributes[1]: Attribute[232,243] name="height" value="10" name[232,238] value[240,242]
    childNodes[4]: Text[251,253] value="\n\t"
    childNodes[5]: Element[253,362] name="mask" name[254,258] content[327,355] startTag[253,327] endTag[355,362]
      attributes[0]: Attribute[259,265] name="id" value="m" name[259,261] value[263,264]
      attributes[1]: Attribute[266,277] name="width" value="100" name[266,271] value[273,276]
      attributes[2]: Attribute[278,289] name="height" value="50" name[278,284] value[286,288]
      attributes[3]: Attribute[290,326] name="enable-background" value=" new 0 0 100 50 " name[290,307] value[309,325]
      childNodes: Element[327,355] name="rect" selfClosing name[328,332] content[355,355] startTag[327,355]
        attributes[0]: Attribute[333,342] name="width" value="1" name[333,338] value[340,341]
        attributes[1]: Attribute[343,353] name="height" value="1" name[343,349] value[351,352]
    childNodes[6]: Text[362,364] value="\n\t"
    childNodes[7]: Element[364,477] name="pattern" name[365,372] content[439,467] startTag[364,439] endTag[467,477]
      attributes[0]: Attribute[373,379] name="id" value="p" name[373,375] value[377,378]
      attributes[1]: Attribute[380,391] name="width" value="100" name[380,385] value[387,390]
      attributes[2]: Attribute[392,403] name="height" value="50" name[392,398] value[400,402]
      attributes[3]: Attribute[404,438] name="enable-background" value="new 0 0 100 50" name[404,421] value[423,437]
      childNodes: Element[439,467] name="rect" selfClosing name[440,444] content[467,467] startTag[439,467]
        attributes[0]: Attribute[445,454] name="width" value="1" name[445,450] value[452,453]
        attributes[1]: Attribute[455,465] name="height" value="1" name[455,461] value[463,464]
    childNodes[8]: Text[477,479] value="\n\t"
    childNodes[9]: Element[479,574] name="mask" name[480,484] content[539,567] startTag[479,539] endTag[567,574]
      attributes[0]: Attribute[485,491] name="id" value="n" name[485,487] value[489,490]
      attributes[1]: Attribute[492,503] name="width" value="100" name[492,497] value[499,502]
      attributes[2]: Attribute[504,538] name="enable-background" value="new 0 0 100 50" name[504,521] value[523,537]
      childNodes: Element[539,567] name="rect" selfClosing name[540,544] content[567,567] startTag[539,567]
        attributes[0]: Attribute[545,554] name="width" value="1" name[545,550] value[552,553]
        attributes[1]: Attribute[555,565] name="height" value="1" name[555,561] value[563,564]
    childNodes[10]: Text[574,576] value="\n\t"
    childNodes[11]: Element[576,665] name="g" name[577,578] content[631,661] startTag[576,631] endTag[661,665]
      attributes[0]: Attribute[579,613] name="enable-background" value="new 0 0 100 50" name[579,596] value[598,612]
      attributes[1]: Attribute[614,630] name="filter" value="url(#f)" name[614,620] value[622,629]
      childNodes: Element[631,661] name="rect" selfClosing name[632,636] content[661,661] startTag[631,661]
        attributes[0]: Attribute[637,647] name="width" value="10" name[637,642] value[644,646]
        attributes[1]: Attribute[648,659] name="height" value="10" name[648,654] value[656,658]
    childNodes[12]: Text[665,667] value="\n\t"
    childNodes[13]: Element[667,727] name="rect" selfClosing name[668,672] content[727,727] startTag[667,727]
      attributes[0]: Attribute[673,683] name="width" value="10" name[673,678] value[680,682]
      attributes[1]: Attribute[684,695] name="height" value="10" name[684,690] value[692,694]
      attributes[2]: Attribute[696,710] name="mask" value="url(#m)" name[696,700] value[702,709]
      attributes[3]: Attribute[711,725] name="fill" value="url(#p)" name[711,715] value[717,724]
    childNodes[14]: Text[727,729] value="\n\t"
    childNodes[15]: Element[729,774] name="rect" selfClosing name[730,734] content[774,774] startTag[729,774]
      attributes[0]: Attribute[735,745] name="width" value="10" name[735,740] value[742,744]
      attributes[1]: Attribute[746,757] name="height" value="10" name[746,752] value[754,756]
      attributes[2]: Attribute[758,772] name="mask" value="url(#n)" name[758,762] value[764,771]
    childNodes[16]: Text[774,775] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="100" height="50"
  enable-background="new 0 0 100 50"
>
	<filter id="f"><feOffset dx="0" dy="5"/></filter>
	<svg width="50" height="50" enable-background="new 0 0 100 50"><rect width="10" height="10"/></svg>
	<mask id="m" width="100" height="50" enable-background=" new 0 0 100 50 "><rect width="1" height="1"/></mask>
	<pattern id="p" width="100" height="50" enable-background="new 0 0 100 50"><rect width="1" height="1"/></pattern>
	<mask id="n" width="100" enable-background="new 0 0 100 50"><rect width="1" height="1"/></mask>
	<g enable-background="new 0 0 100 50" filter="url(#f)"><rect width="10" height="10"/></g>
	<rect width="10" height="10" mask="url(#m)" fill="url(#p)"/>
	<rect width="10" height="10" mask="url(#n)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg width="100" height="50" xmlns="http://www.w3.org/2000/svg"><filter id="f"><feOffset dx="0" dy="5"/></filter><svg width="50" height="50" enable-background="new 0 0 100 50"><rect width="10" height="10"/></svg><mask width="100" height="50" enable-background="new" id="m"><rect width="1" height="1"/></mask><pattern width="100" height="50" enable-background="new" id="p"><rect width="1" height="1"/></pattern><mask width="100" enable-background="new 0 0 100 50" id="n"><rect width="1" height="1"/></mask><g enable-background="new 0 0 100 50" filter="url(#f)"><rect width="10" height="10"/></g><rect width="10" height="10" mask="url(#m)" fill="url(#p)"/><rect width="10" height="10" mask="url(#n)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" enable-background="new 0 0 100 50">
	<filter id="f"><feOffset dx="0" dy="5"/></filter>
	<svg width="50" height="50" enable-background="new 0 0 100 50"><rect width="10" height="10"/></svg>
	<mask id="m" width="100" height="50" enable-background=" new 0 0 100 50 "><rect width="1" height="1"/></mask>
	<pattern id="p" width="100" height="50" enable-background="new 0 0 100 50"><rect width="1" height="1"/></pattern>
	<mask id="n" width="100" enable-background="new 0 0 100 50"><rect width="1" height="1"/></mask>
	<g enable-background="new 0 0 100 50" filter="url(#f)"><rect width="10" height="10"/></g>
	<rect width="10" height="10" mask="url(#m)" fill="url(#p)"/>
	<rect width="10" height="10" mask="url(#n)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" enable-background="new 0 0 100 50">
	<filter id="f"><feOffset dx="0" dy="5"/></filter>
	<svg width="50" height="50" enable-background="new 0 0 100 50"><rect width="10" height="10"/></svg>
	<mask id="m" width="100" height="50" enable-background=" new 0 0 100 50 "><rect width="1" height="1"/></mask>
	<pattern id="p" width="100" height="50" enable-background="new 0 0 100 50"><rect width="1" height="1"/></pattern>
	<mask id="n" width="100" enable-background="new 0 0 100 50"><rect width="1" height="1"/></mask>
	<g enable-background="new 0 0 100 50" filter="url(#f)"><rect width="10" height="10"/></g>
	<rect width="10" height="10" mask="url(#m)" fill="url(#p)"/>
	<rect width="10" height="10" mask="url(#n)"/>
</svg>

```
