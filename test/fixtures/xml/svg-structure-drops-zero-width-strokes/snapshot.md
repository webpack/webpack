## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[50,51|53,54|52,53|54,55]" attr[56,60|62,65|61,62|65,66]" attr[67,73|75,79|74,75|79,80]" attr[81,93|95,96|94,95|96,97]" attr[98,115|117,118|116,117|118,119]" open[42,121|43,49|119,120]/ text[121,123] attr[129,134|136,137|135,136|137,138]" attr[139,145|147,148|146,147|148,149]" attr[150,156|158,162|157,158|162,163]" attr[164,176|178,182|177,178|182,183]" open[123,185|124,128|183,184]/ text[185,187] attr[196,198|200,201|199,200|201,202]" attr[203,205|207,208|206,207|208,209]" attr[210,222|224,225|223,224|225,226]" attr[227,241|243,248|242,243|248,249]" open[187,251|188,195|249,250]/ text[251,253] attr[256,262|264,268|263,264|268,269]" attr[270,282|284,285|283,284|285,286]" open[253,287|254,255] text[287,290] attr[298,299|301,302|300,301|302,303]" attr[304,310|312,315|311,312|315,316]" attr[317,329|331,332|330,331|332,333]" open[290,335|291,297|333,334]/ text[335,338] attr[346,347|349,350|348,349|350,351]" attr[352,364|366,368|365,366|368,369]" open[338,371|339,345|369,370]/ text[371,374] attr[380,381|383,389|382,383|389,390]" attr[391,403|405,406|404,405|406,407]" open[374,409|375,379|407,408]/ text[409,411] close[411,415|413,414] text[415,417] attr[420,426|428,432|427,428|432,433]" attr[434,448|450,456|449,450|456,457]" open[417,458|418,419] text[458,461] attr[469,470|472,473|471,472|473,474]" attr[475,487|489,490|488,489|490,491]" open[461,493|462,468|491,492]/ text[493,495] close[495,499|497,498] text[499,501] attr[509,510|512,513|511,512|513,514]" attr[515,521|523,527|522,523|527,528]" attr[529,541|543,545|542,543|545,546]" open[501,548|502,508|546,547]/ text[548,549] close[549,555|551,554] text[555,556] end=556
```

## parses: tree

```
Document[0,556]
  childNodes: Element[0,555] name="svg" name[1,4] content[40,549] startTag[0,40] endTag[549,555]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,121] name="circle" selfClosing name[43,49] content[121,121] startTag[42,121]
      attributes[0]: Attribute[50,55] name="r" value="5" name[50,51] value[53,54]
      attributes[1]: Attribute[56,66] name="fill" value="red" name[56,60] value[62,65]
      attributes[2]: Attribute[67,80] name="stroke" value="#000" name[67,73] value[75,79]
      attributes[3]: Attribute[81,97] name="stroke-width" value="0" name[81,93] value[95,96]
      attributes[4]: Attribute[98,119] name="stroke-dashoffset" value="5" name[98,115] value[117,118]
    childNodes[2]: Text[121,123] value="\n\t"
    childNodes[3]: Element[123,185] name="rect" selfClosing name[124,128] content[185,185] startTag[123,185]
      attributes[0]: Attribute[129,138] name="width" value="5" name[129,134] value[136,137]
      attributes[1]: Attribute[139,149] name="height" value="5" name[139,145] value[147,148]
      attributes[2]: Attribute[150,163] name="stroke" value="#000" name[150,156] value[158,162]
      attributes[3]: Attribute[164,183] name="stroke-width" value=".0px" name[164,176] value[178,182]
    childNodes[4]: Text[185,187] value="\n\t"
    childNodes[5]: Element[187,251] name="ellipse" selfClosing name[188,195] content[251,251] startTag[187,251]
      attributes[0]: Attribute[196,202] name="rx" value="5" name[196,198] value[200,201]
      attributes[1]: Attribute[203,209] name="ry" value="2" name[203,205] value[207,208]
      attributes[2]: Attribute[210,226] name="stroke-width" value="6" name[210,222] value[224,225]
      attributes[3]: Attribute[227,249] name="stroke-linecap" value="round" name[227,241] value[243,248]
    childNodes[6]: Text[251,253] value="\n\t"
    childNodes[7]: Element[253,415] name="g" name[254,255] content[287,411] startTag[253,287] endTag[411,415]
      attributes[0]: Attribute[256,269] name="stroke" value="#000" name[256,262] value[264,268]
      attributes[1]: Attribute[270,286] name="stroke-width" value="6" name[270,282] value[284,285]
      childNodes[0]: Text[287,290] value="\n\t\t"
      childNodes[1]: Element[290,335] name="circle" selfClosing name[291,297] content[335,335] startTag[290,335]
        attributes[0]: Attribute[298,303] name="r" value="4" name[298,299] value[301,302]
        attributes[1]: Attribute[304,316] name="stroke" value="red" name[304,310] value[312,315]
        attributes[2]: Attribute[317,333] name="stroke-width" value="0" name[317,329] value[331,332]
      childNodes[2]: Text[335,338] value="\n\t\t"
      childNodes[3]: Element[338,371] name="circle" selfClosing name[339,345] content[371,371] startTag[338,371]
        attributes[0]: Attribute[346,351] name="r" value="3" name[346,347] value[349,350]
        attributes[1]: Attribute[352,369] name="stroke-width" value="0%" name[352,364] value[366,368]
      childNodes[4]: Text[371,374] value="\n\t\t"
      childNodes[5]: Element[374,409] name="path" selfClosing name[375,379] content[409,409] startTag[374,409]
        attributes[0]: Attribute[380,390] name="d" value="M0 0h5" name[380,381] value[383,389]
        attributes[1]: Attribute[391,407] name="stroke-width" value="0" name[391,403] value[405,406]
      childNodes[6]: Text[409,411] value="\n\t"
    childNodes[8]: Text[415,417] value="\n\t"
    childNodes[9]: Element[417,499] name="g" name[418,419] content[458,495] startTag[417,458] endTag[495,499]
      attributes[0]: Attribute[420,433] name="stroke" value="#000" name[420,426] value[428,432]
      attributes[1]: Attribute[434,457] name="pointer-events" value="stroke" name[434,448] value[450,456]
      childNodes[0]: Text[458,461] value="\n\t\t"
      childNodes[1]: Element[461,493] name="circle" selfClosing name[462,468] content[493,493] startTag[461,493]
        attributes[0]: Attribute[469,474] name="r" value="2" name[469,470] value[472,473]
        attributes[1]: Attribute[475,491] name="stroke-width" value="0" name[475,487] value[489,490]
      childNodes[2]: Text[493,495] value="\n\t"
    childNodes[10]: Text[499,501] value="\n\t"
    childNodes[11]: Element[501,548] name="circle" selfClosing name[502,508] content[548,548] startTag[501,548]
      attributes[0]: Attribute[509,514] name="r" value="1" name[509,510] value[512,513]
      attributes[1]: Attribute[515,528] name="stroke" value="#000" name[515,521] value[523,527]
      attributes[2]: Attribute[529,546] name="stroke-width" value="-0" name[529,541] value[543,545]
    childNodes[12]: Text[548,549] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<circle r="5" fill="red" stroke="#000" stroke-width="0" stroke-dashoffset="5"/>
	<rect width="5" height="5" stroke="#000" stroke-width=".0px"/>
	<ellipse rx="5" ry="2" stroke-width="6" stroke-linecap="round"/>
	<g stroke="#000" stroke-width="6">
		<circle r="4" stroke="red" stroke-width="0"/>
		<circle r="3" stroke-width="0%"/>
		<path d="M0 0h5" stroke-width="0"/>
	</g>
	<g stroke="#000" pointer-events="stroke">
		<circle r="2" stroke-width="0"/>
	</g>
	<circle r="1" stroke="#000" stroke-width="-0"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="5" fill="red"/><rect width="5" height="5"/><ellipse rx="5" ry="2"/><g stroke="#000" stroke-width="6"><circle r="4" stroke="none"/><circle r="3" stroke="none"/><path d="M0 0h5" stroke-width="0"/></g><g stroke="#000" pointer-events="stroke"><circle r="2" stroke-width="0"/></g><circle r="1" stroke="#000" stroke-width="-0"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<circle r="5" fill="red" stroke="#000" stroke-width="0" stroke-dashoffset="5"/>
	<rect width="5" height="5" stroke="#000" stroke-width=".0px"/>
	<ellipse rx="5" ry="2" stroke-width="6" stroke-linecap="round"/>
	<g stroke="#000" stroke-width="6">
		<circle r="4" stroke="red" stroke-width="0"/>
		<circle r="3" stroke-width="0%"/>
		<path d="M0 0h5" stroke-width="0"/>
	</g>
	<g stroke="#000" pointer-events="stroke">
		<circle r="2" stroke-width="0"/>
	</g>
	<circle r="1" stroke="#000" stroke-width="-0"/>
</svg>

```
