## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,140] attr[156,158|160,161|159,160|161,162]" attr[163,165|167,168|166,167|168,169]" attr[170,172|174,175|173,174|175,176]" attr[177,179|181,182|180,181|182,183]" open[140,184|141,155] text[184,187] attr[193,199|201,202|200,201|202,203]" attr[204,214|216,219|215,216|219,220]" open[187,222|188,192|220,221]/ text[222,225] attr[231,237|239,240|238,239|240,241]" attr[242,252|254,258|253,254|258,259]" open[225,261|226,230|259,260]/ text[261,263] close[263,280|265,279] text[280,282] attr[298,300|302,304|301,302|304,305]' attr[306,308|310,311|309,310|311,312]' attr[313,315|317,318|316,317|318,319]' attr[320,322|324,325|323,324|325,326]' attr[327,329|331,332|330,331|332,333]' open[282,334|283,297] text[334,337] attr[343,349|351,352|350,351|352,353]' attr[354,364|366,369|365,366|369,370]' open[337,372|338,342|370,371]/ text[372,375] attr[381,387|389,390|388,389|390,391]' attr[392,402|404,408|403,404|408,409]' open[375,411|376,380|409,410]/ text[411,413] close[413,430|415,429] text[430,432] attr[448,450|452,453|451,452|453,454]' attr[455,457|459,460|458,459|460,461]' attr[462,464|466,467|465,466|467,468]' attr[469,471|473,474|472,473|474,475]' open[432,476|433,447] text[476,479] attr[485,491|493,494|492,493|494,495]' attr[496,506|508,511|507,508|511,512]' open[479,514|480,484|512,513]/ text[514,517] attr[523,529|531,532|530,531|532,533]' attr[534,544|546,550|545,546|550,551]' open[517,553|518,522|551,552]/ text[553,555] close[555,572|557,571] text[572,575] attr[581,583|585,587|584,585|587,588]" attr[589,593|595,603|594,595|603,604]" attr[605,610|612,615|611,612|615,616]" attr[617,623|625,628|624,625|628,629]" open[575,631|576,580|629,630]/ text[631,632] close[632,638|634,637] text[638,639] end=639
```

## parses: tree

```
Document[0,639]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,638] name="svg" name[56,59] content[138,632] startTag[55,138] endTag[632,638]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,140] value="\n\t"
    childNodes[1]: Element[140,280] name="linearGradient" name[141,155] content[184,263] startTag[140,184] endTag[263,280]
      attributes[0]: Attribute[156,162] name="x1" value="0" name[156,158] value[160,161]
      attributes[1]: Attribute[163,169] name="y1" value="0" name[163,165] value[167,168]
      attributes[2]: Attribute[170,176] name="x2" value="1" name[170,172] value[174,175]
      attributes[3]: Attribute[177,183] name="y2" value="1" name[177,179] value[181,182]
      childNodes[0]: Text[184,187] value="\n\t\t"
      childNodes[1]: Element[187,222] name="stop" selfClosing name[188,192] content[222,222] startTag[187,222]
        attributes[0]: Attribute[193,203] name="offset" value="0" name[193,199] value[201,202]
        attributes[1]: Attribute[204,220] name="stop-color" value="red" name[204,214] value[216,219]
      childNodes[2]: Text[222,225] value="\n\t\t"
      childNodes[3]: Element[225,261] name="stop" selfClosing name[226,230] content[261,261] startTag[225,261]
        attributes[0]: Attribute[231,241] name="offset" value="1" name[231,237] value[239,240]
        attributes[1]: Attribute[242,259] name="stop-color" value="blue" name[242,252] value[254,258]
      childNodes[4]: Text[261,263] value="\n\t"
    childNodes[2]: Text[280,282] value="\n\t"
    childNodes[3]: Element[282,430] name="linearGradient" name[283,297] content[334,413] startTag[282,334] endTag[413,430]
      attributes[0]: Attribute[298,305] name="id" value="g1" name[298,300] value[302,304]
      attributes[1]: Attribute[306,312] name="x1" value="0" name[306,308] value[310,311]
      attributes[2]: Attribute[313,319] name="y1" value="0" name[313,315] value[317,318]
      attributes[3]: Attribute[320,326] name="x2" value="1" name[320,322] value[324,325]
      attributes[4]: Attribute[327,333] name="y2" value="1" name[327,329] value[331,332]
      childNodes[0]: Text[334,337] value="\n\t\t"
      childNodes[1]: Element[337,372] name="stop" selfClosing name[338,342] content[372,372] startTag[337,372]
        attributes[0]: Attribute[343,353] name="offset" value="0" name[343,349] value[351,352]
        attributes[1]: Attribute[354,370] name="stop-color" value="red" name[354,364] value[366,369]
      childNodes[2]: Text[372,375] value="\n\t\t"
      childNodes[3]: Element[375,411] name="stop" selfClosing name[376,380] content[411,411] startTag[375,411]
        attributes[0]: Attribute[381,391] name="offset" value="1" name[381,387] value[389,390]
        attributes[1]: Attribute[392,409] name="stop-color" value="blue" name[392,402] value[404,408]
      childNodes[4]: Text[411,413] value="\n\t"
    childNodes[4]: Text[430,432] value="\n\t"
    childNodes[5]: Element[432,572] name="linearGradient" name[433,447] content[476,555] startTag[432,476] endTag[555,572]
      attributes[0]: Attribute[448,454] name="x1" value="0" name[448,450] value[452,453]
      attributes[1]: Attribute[455,461] name="y1" value="0" name[455,457] value[459,460]
      attributes[2]: Attribute[462,468] name="x2" value="1" name[462,464] value[466,467]
      attributes[3]: Attribute[469,475] name="y2" value="1" name[469,471] value[473,474]
      childNodes[0]: Text[476,479] value="\n\t\t"
      childNodes[1]: Element[479,514] name="stop" selfClosing name[480,484] content[514,514] startTag[479,514]
        attributes[0]: Attribute[485,495] name="offset" value="0" name[485,491] value[493,494]
        attributes[1]: Attribute[496,512] name="stop-color" value="red" name[496,506] value[508,511]
      childNodes[2]: Text[514,517] value="\n\t\t"
      childNodes[3]: Element[517,553] name="stop" selfClosing name[518,522] content[553,553] startTag[517,553]
        attributes[0]: Attribute[523,533] name="offset" value="1" name[523,529] value[531,532]
        attributes[1]: Attribute[534,551] name="stop-color" value="blue" name[534,544] value[546,550]
      childNodes[4]: Text[553,555] value="\n\t"
    childNodes[6]: Text[572,575] value="\n\n\t"
    childNodes[7]: Element[575,631] name="rect" selfClosing name[576,580] content[631,631] startTag[575,631]
      attributes[0]: Attribute[581,588] name="id" value="r1" name[581,583] value[585,587]
      attributes[1]: Attribute[589,604] name="fill" value="url(#g1)" name[589,593] value[595,603]
      attributes[2]: Attribute[605,616] name="width" value="100" name[605,610] value[612,615]
      attributes[3]: Attribute[617,629] name="height" value="100" name[617,623] value[625,628]
    childNodes[8]: Text[631,632] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
	<linearGradient x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'>
		<stop offset='0' stop-color='red'/>
		<stop offset='1' stop-color='blue'/>
	</linearGradient>
	<linearGradient x1='0' y1='0' x2='1' y2='1'>
		<stop offset='0' stop-color='red'/>
		<stop offset='1' stop-color='blue'/>
	</linearGradient>

	<rect id="r1" fill="url(#g1)" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<linearGradient x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>

	<rect id="r1" fill="url(#g1)" width="100" height="100"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="g1" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="red"/><stop offset="1" stop-color="blue"/></linearGradient><path id="r1" d="M0 0h100v100H0z" fill="url(#g1)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<linearGradient x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>

	<rect id="r1" fill="url(#g1)" width="100" height="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<linearGradient x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'>
		<stop offset='0' stop-color='red'/>
		<stop offset='1' stop-color='blue'/>
	</linearGradient>
	<linearGradient x1='0' y1='0' x2='1' y2='1'>
		<stop offset='0' stop-color='red'/>
		<stop offset='1' stop-color='blue'/>
	</linearGradient>

	<rect id="r1" fill="url(#g1)" width="100" height="100"/>
</svg>

```
