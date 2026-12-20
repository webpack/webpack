## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,48|43,47] text[48,51] attr[59,61|63,68|62,63|68,69]" open[51,71|52,58|69,70]/ text[71,74] attr[82,84|86,90|85,86|90,91]" open[74,92|75,81] attr[98,103|105,106|104,105|106,107]" attr[108,114|116,117|115,116|117,118]" open[92,120|93,97|118,119]/ close[120,129|122,128] text[129,132] attr[138,140|142,145|141,142|145,146]" attr[147,148|150,154|149,150|154,155]" open[132,157|133,137|155,156]/ text[157,160] attr[168,170|172,177|171,172|177,178]" attr[179,190|192,206|191,192|206,207]" open[160,208|161,167] open[208,218|209,216|216,217]/ close[218,227|220,226] text[227,230] attr[233,235|237,245|236,237|245,246]" attr[247,253|255,266|254,255|266,267]" open[230,269|231,232|267,268]/ text[269,271] close[271,278|273,277] text[278,280] attr[288,289|291,292|290,291|292,293]" attr[294,298|300,304|299,300|304,305]" open[280,307|281,287|305,306]/ text[307,309] attr[317,318|320,321|319,320|321,322]" attr[323,327|329,332|328,329|332,333]" attr[334,346|348,349|347,348|349,350]" attr[351,357|359,363|358,359|363,364]" attr[365,377|379,380|378,379|380,381]" open[309,383|310,316|381,382]/ text[383,385] attr[388,392|394,398|393,394|398,399]" open[385,400|386,387] text[400,403] attr[409,414|416,417|415,416|417,418]" attr[419,425|427,428|426,427|428,429]" open[403,431|404,408|429,430]/ text[431,434] attr[440,445|447,448|446,447|448,449]" attr[450,456|458,459|457,458|459,460]" attr[461,467|469,472|468,469|472,473]" open[434,475|435,439|473,474]/ text[475,478] attr[484,489|491,492|490,491|492,493]" attr[494,500|502,503|501,502|503,504]" attr[505,510|512,520|511,512|520,521]" open[478,523|479,483|521,522]/ text[523,526] attr[532,533|535,541|534,535|541,542]" attr[543,553|555,562|554,555|562,563]" open[526,565|527,531|563,564]/ text[565,567] close[567,571|569,570] text[571,573] attr[576,580|582,586|581,582|586,587]" attr[588,593|595,598|594,595|598,599]" open[573,600|574,575] attr[608,609|611,612|610,611|612,613]" attr[614,618|620,632|619,620|632,633]" open[600,635|601,607|633,634]/ close[635,639|637,638] text[639,641] attr[647,652|654,655|653,654|655,656]" attr[657,663|665,666|664,665|666,667]" attr[668,672|674,678|673,674|678,679]" attr[680,694|696,699|695,696|699,700]" open[641,702|642,646|700,701]/ text[702,704] attr[709,713|715,721|714,715|721,722]" open[704,724|705,708|722,723]/ text[724,726] attr[731,735|737,742|736,737|742,743]" open[726,745|727,730|743,744]/ text[745,747] attr[752,756|758,762|757,758|762,763]" open[747,765|748,751|763,764]/ text[765,767] attr[772,776|778,782|777,778|782,783]" attr[784,796|798,805|797,798|805,806]" open[767,808|768,771|806,807]/ text[808,810] attr[815,819|821,830|820,821|830,831]" open[810,833|811,814|831,832]/ text[833,835] open[835,841|836,840] open[841,848|842,846|846,847]/ text[848,849] close[849,856|851,855] text[856,858] attr[864,868|870,872|869,870|872,873]" open[858,875|859,863|873,874]/ text[875,877] attr[880,884|886,890|885,886|890,891]" attr[892,897|899,915|898,899|915,916]" open[877,917|878,879] attr[923,924|926,932|925,926|932,933]" open[917,935|918,922|933,934]/ close[935,939|937,938] text[939,941] attr[944,948|950,954|949,950|954,955]" attr[956,961|963,983|962,963|983,984]" open[941,985|942,943] attr[991,992|994,1000|993,994|1000,1001]" open[985,1003|986,990|1001,1002]/ close[1003,1007|1005,1006] text[1007,1008] close[1008,1014|1010,1013] text[1014,1015] end=1015
```

## parses: tree

```
Document[0,1015]
  childNodes: Element[0,1014] name="svg" name[1,4] content[40,1008] startTag[0,40] endTag[1008,1014]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,278] name="defs" name[43,47] content[48,271] startTag[42,48] endTag[271,278]
      childNodes[0]: Text[48,51] value="\n\t\t"
      childNodes[1]: Element[51,71] name="symbol" selfClosing name[52,58] content[71,71] startTag[51,71]
        attributes: Attribute[59,69] name="id" value="empty" name[59,61] value[63,68]
      childNodes[2]: Text[71,74] value="\n\t\t"
      childNodes[3]: Element[74,129] name="symbol" name[75,81] content[92,120] startTag[74,92] endTag[120,129]
        attributes: Attribute[82,91] name="id" value="full" name[82,84] value[86,90]
        childNodes: Element[92,120] name="rect" selfClosing name[93,97] content[120,120] startTag[92,120]
          attributes[0]: Attribute[98,107] name="width" value="1" name[98,103] value[105,106]
          attributes[1]: Attribute[108,118] name="height" value="1" name[108,114] value[116,117]
      childNodes[4]: Text[129,132] value="\n\t\t"
      childNodes[5]: Element[132,157] name="path" selfClosing name[133,137] content[157,157] startTag[132,157]
        attributes[0]: Attribute[138,146] name="id" value="dot" name[138,140] value[142,145]
        attributes[1]: Attribute[147,155] name="d" value="M1 1" name[147,148] value[150,154]
      childNodes[6]: Text[157,160] value="\n\t\t"
      childNodes[7]: Element[160,227] name="filter" name[161,167] content[208,218] startTag[160,208] endTag[218,227]
        attributes[0]: Attribute[168,178] name="id" value="flood" name[168,170] value[172,177]
        attributes[1]: Attribute[179,207] name="filterUnits" value="userSpaceOnUse" name[179,190] value[192,206]
        childNodes: Element[208,218] name="feFlood" selfClosing name[209,216] content[218,218] startTag[208,218]
      childNodes[8]: Text[227,230] value="\n\t\t"
      childNodes[9]: Element[230,269] name="g" selfClosing name[231,232] content[269,269] startTag[230,269]
        attributes[0]: Attribute[233,246] name="id" value="filtered" name[233,235] value[237,245]
        attributes[1]: Attribute[247,267] name="filter" value="url(#flood)" name[247,253] value[255,266]
      childNodes[10]: Text[269,271] value="\n\t"
    childNodes[2]: Text[278,280] value="\n\t"
    childNodes[3]: Element[280,307] name="circle" selfClosing name[281,287] content[307,307] startTag[280,307]
      attributes[0]: Attribute[288,293] name="r" value="5" name[288,289] value[291,292]
      attributes[1]: Attribute[294,305] name="fill" value="none" name[294,298] value[300,304]
    childNodes[4]: Text[307,309] value="\n\t"
    childNodes[5]: Element[309,383] name="circle" selfClosing name[310,316] content[383,383] startTag[309,383]
      attributes[0]: Attribute[317,322] name="r" value="5" name[317,318] value[320,321]
      attributes[1]: Attribute[323,333] name="fill" value="red" name[323,327] value[329,332]
      attributes[2]: Attribute[334,350] name="fill-opacity" value="0" name[334,346] value[348,349]
      attributes[3]: Attribute[351,364] name="stroke" value="#000" name[351,357] value[359,363]
      attributes[4]: Attribute[365,381] name="stroke-width" value="0" name[365,377] value[379,380]
    childNodes[6]: Text[383,385] value="\n\t"
    childNodes[7]: Element[385,571] name="g" name[386,387] content[400,567] startTag[385,400] endTag[567,571]
      attributes: Attribute[388,399] name="fill" value="none" name[388,392] value[394,398]
      childNodes[0]: Text[400,403] value="\n\t\t"
      childNodes[1]: Element[403,431] name="rect" selfClosing name[404,408] content[431,431] startTag[403,431]
        attributes[0]: Attribute[409,418] name="width" value="1" name[409,414] value[416,417]
        attributes[1]: Attribute[419,429] name="height" value="1" name[419,425] value[427,428]
      childNodes[2]: Text[431,434] value="\n\t\t"
      childNodes[3]: Element[434,475] name="rect" selfClosing name[435,439] content[475,475] startTag[434,475]
        attributes[0]: Attribute[440,449] name="width" value="1" name[440,445] value[447,448]
        attributes[1]: Attribute[450,460] name="height" value="1" name[450,456] value[458,459]
        attributes[2]: Attribute[461,473] name="stroke" value="red" name[461,467] value[469,472]
      childNodes[4]: Text[475,478] value="\n\t\t"
      childNodes[5]: Element[478,523] name="rect" selfClosing name[479,483] content[523,523] startTag[478,523]
        attributes[0]: Attribute[484,493] name="width" value="1" name[484,489] value[491,492]
        attributes[1]: Attribute[494,504] name="height" value="1" name[494,500] value[502,503]
        attributes[2]: Attribute[505,521] name="style" value="fill:red" name[505,510] value[512,520]
      childNodes[6]: Text[523,526] value="\n\t\t"
      childNodes[7]: Element[526,565] name="path" selfClosing name[527,531] content[565,565] startTag[526,565]
        attributes[0]: Attribute[532,542] name="d" value="M0 0h1" name[532,533] value[535,541]
        attributes[1]: Attribute[543,563] name="marker-end" value="url(#m)" name[543,553] value[555,562]
      childNodes[8]: Text[565,567] value="\n\t"
    childNodes[8]: Text[571,573] value="\n\t"
    childNodes[9]: Element[573,639] name="g" name[574,575] content[600,635] startTag[573,600] endTag[635,639]
      attributes[0]: Attribute[576,587] name="fill" value="none" name[576,580] value[582,586]
      attributes[1]: Attribute[588,599] name="color" value="red" name[588,593] value[595,598]
      childNodes: Element[600,635] name="circle" selfClosing name[601,607] content[635,635] startTag[600,635]
        attributes[0]: Attribute[608,613] name="r" value="1" name[608,609] value[611,612]
        attributes[1]: Attribute[614,633] name="fill" value="currentColor" name[614,618] value[620,632]
    childNodes[10]: Text[639,641] value="\n\t"
    childNodes[11]: Element[641,702] name="rect" selfClosing name[642,646] content[702,702] startTag[641,702]
      attributes[0]: Attribute[647,656] name="width" value="1" name[647,652] value[654,655]
      attributes[1]: Attribute[657,667] name="height" value="1" name[657,663] value[665,666]
      attributes[2]: Attribute[668,679] name="fill" value="none" name[668,672] value[674,678]
      attributes[3]: Attribute[680,700] name="pointer-events" value="all" name[680,694] value[696,699]
    childNodes[12]: Text[702,704] value="\n\t"
    childNodes[13]: Element[704,724] name="use" selfClosing name[705,708] content[724,724] startTag[704,724]
      attributes: Attribute[709,722] name="href" value="#empty" name[709,713] value[715,721]
    childNodes[14]: Text[724,726] value="\n\t"
    childNodes[15]: Element[726,745] name="use" selfClosing name[727,730] content[745,745] startTag[726,745]
      attributes: Attribute[731,743] name="href" value="#full" name[731,735] value[737,742]
    childNodes[16]: Text[745,747] value="\n\t"
    childNodes[17]: Element[747,765] name="use" selfClosing name[748,751] content[765,765] startTag[747,765]
      attributes: Attribute[752,763] name="href" value="#dot" name[752,756] value[758,762]
    childNodes[18]: Text[765,767] value="\n\t"
    childNodes[19]: Element[767,808] name="use" selfClosing name[768,771] content[808,808] startTag[767,808]
      attributes[0]: Attribute[772,783] name="href" value="#dot" name[772,776] value[778,782]
      attributes[1]: Attribute[784,806] name="marker-start" value="url(#m)" name[784,796] value[798,805]
    childNodes[20]: Text[808,810] value="\n\t"
    childNodes[21]: Element[810,833] name="use" selfClosing name[811,814] content[833,833] startTag[810,833]
      attributes: Attribute[815,831] name="href" value="#filtered" name[815,819] value[821,830]
    childNodes[22]: Text[833,835] value="\n\t"
    childNodes[23]: Element[835,856] name="text" name[836,840] content[841,849] startTag[835,841] endTag[849,856]
      childNodes[0]: Element[841,848] name="tref" selfClosing name[842,846] content[848,848] startTag[841,848]
      childNodes[1]: Text[848,849] value="a"
    childNodes[24]: Text[856,858] value="\n\t"
    childNodes[25]: Element[858,875] name="tref" selfClosing name[859,863] content[875,875] startTag[858,875]
      attributes: Attribute[864,873] name="href" value="#t" name[864,868] value[870,872]
    childNodes[26]: Text[875,877] value="\n\t"
    childNodes[27]: Element[877,939] name="g" name[878,879] content[917,935] startTag[877,917] endTag[935,939]
      attributes[0]: Attribute[880,891] name="fill" value="none" name[880,884] value[886,890]
      attributes[1]: Attribute[892,916] name="style" value="all:initial;-x:1" name[892,897] value[899,915]
      childNodes: Element[917,935] name="path" selfClosing name[918,922] content[935,935] startTag[917,935]
        attributes: Attribute[923,933] name="d" value="M0 0h1" name[923,924] value[926,932]
    childNodes[28]: Text[939,941] value="\n\t"
    childNodes[29]: Element[941,1007] name="g" name[942,943] content[985,1003] startTag[941,985] endTag[1003,1007]
      attributes[0]: Attribute[944,955] name="fill" value="none" name[944,948] value[950,954]
      attributes[1]: Attribute[956,984] name="style" value="all/**/:initial;-x:1" name[956,961] value[963,983]
      childNodes: Element[985,1003] name="path" selfClosing name[986,990] content[1003,1003] startTag[985,1003]
        attributes: Attribute[991,1001] name="d" value="M0 0h1" name[991,992] value[994,1000]
    childNodes[30]: Text[1007,1008] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<defs>
		<symbol id="empty"/>
		<symbol id="full"><rect width="1" height="1"/></symbol>
		<path id="dot" d="M1 1"/>
		<filter id="flood" filterUnits="userSpaceOnUse"><feFlood/></filter>
		<g id="filtered" filter="url(#flood)"/>
	</defs>
	<circle r="5" fill="none"/>
	<circle r="5" fill="red" fill-opacity="0" stroke="#000" stroke-width="0"/>
	<g fill="none">
		<rect width="1" height="1"/>
		<rect width="1" height="1" stroke="red"/>
		<rect width="1" height="1" style="fill:red"/>
		<path d="M0 0h1" marker-end="url(#m)"/>
	</g>
	<g fill="none" color="red"><circle r="1" fill="currentColor"/></g>
	<rect width="1" height="1" fill="none" pointer-events="all"/>
	<use href="#empty"/>
	<use href="#full"/>
	<use href="#dot"/>
	<use href="#dot" marker-start="url(#m)"/>
	<use href="#filtered"/>
	<text><tref/>a</text>
	<tref href="#t"/>
	<g fill="none" style="all:initial;-x:1"><path d="M0 0h1"/></g>
	<g fill="none" style="all/**/:initial;-x:1"><path d="M0 0h1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="empty"/><symbol id="full"><rect width="1" height="1"/></symbol><path id="dot" d="M1 1"/><filter id="flood" filterUnits="userSpaceOnUse"><feFlood/></filter><g id="filtered" filter="url(#flood)"/></defs><g fill="none"><rect width="1" height="1" stroke="red"/><rect width="1" height="1" style="fill:red"/><path d="M0 0h1" marker-end="url(#m)"/></g><g fill="none" color="red"><circle r="1" fill="currentColor"/></g><rect width="1" height="1" fill="none" pointer-events="all"/><use href="#full"/><use href="#dot" marker-start="url(#m)"/><use href="#filtered"/><text>a</text><tref href="#t"/><g fill="none" style="all:initial;-x:1"><path d="M0 0h1"/></g><g fill="none" style="all/**/:initial;-x:1"><path d="M0 0h1"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<defs>
		<symbol id="empty"/>
		<symbol id="full"><rect width="1" height="1"/></symbol>
		<path id="dot" d="M1 1"/>
		<filter id="flood" filterUnits="userSpaceOnUse"><feFlood/></filter>
		<g id="filtered" filter="url(#flood)"/>
	</defs>
	<circle r="5" fill="none"/>
	<circle r="5" fill="red" fill-opacity="0" stroke="#000" stroke-width="0"/>
	<g fill="none">
		<rect width="1" height="1"/>
		<rect width="1" height="1" stroke="red"/>
		<rect width="1" height="1" style="fill:red"/>
		<path d="M0 0h1" marker-end="url(#m)"/>
	</g>
	<g fill="none" color="red"><circle r="1" fill="currentColor"/></g>
	<rect width="1" height="1" fill="none" pointer-events="all"/>
	<use href="#empty"/>
	<use href="#full"/>
	<use href="#dot"/>
	<use href="#dot" marker-start="url(#m)"/>
	<use href="#filtered"/>
	<text><tref/>a</text>
	<tref href="#t"/>
	<g fill="none" style="all:initial;-x:1"><path d="M0 0h1"/></g>
	<g fill="none" style="all/**/:initial;-x:1"><path d="M0 0h1"/></g>
</svg>

```
