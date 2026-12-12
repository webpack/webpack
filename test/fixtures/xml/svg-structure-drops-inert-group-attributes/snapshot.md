## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,58|60,78|59,60|78,79]" attr[80,90|92,95|91,92|95,96]" attr[97,109|111,113|110,111|113,114]" attr[115,126|128,131|127,128|131,132]" attr[133,146|148,150|147,148|150,151]" attr[152,166|168,171|167,168|171,172]" attr[173,179|181,185|180,181|185,186]" open[42,187|43,44] text[187,190] attr[196,197|199,206|198,199|206,207]" open[190,209|191,195|207,208]/ text[209,211] close[211,215|213,214] text[215,217] attr[220,234|236,239|235,236|239,240]" attr[241,245|247,251|246,247|251,252]" open[217,253|218,219] open[253,259|254,258] text[259,264] close[264,271|266,270] open[271,277|272,276] text[277,282] close[282,289|284,288] close[289,293|291,292] text[293,295] attr[298,309|311,314|310,311|314,315]" open[295,316|296,297] text[316,319] attr[327,329|331,339|330,331|339,340]" attr[341,352|354,361|353,354|361,362]" open[319,363|320,326] attr[372,383|385,392|384,385|392,393]" open[363,395|364,371|393,394]/ close[395,404|397,403] text[404,406] close[406,410|408,409] text[410,412] attr[415,425|427,430|426,427|430,431]" open[412,432|413,414] text[432,435] attr[451,453|455,461|454,455|461,462]" open[435,463|436,450] attr[469,474|476,494|475,476|494,495]" open[463,497|464,468|495,496]/ close[497,514|499,513] text[514,516] close[516,520|518,519] text[520,522] attr[528,533|535,536|534,535|536,537]" attr[538,544|546,547|545,546|547,548]" attr[549,555|557,571|556,557|571,572]" attr[573,577|579,591|578,579|591,592]" open[522,594|523,527|592,593]/ text[594,595] close[595,601|597,600] text[601,602] end=602
```

## parses: tree

```
Document[0,602]
  childNodes: Element[0,601] name="svg" name[1,4] content[40,595] startTag[0,40] endTag[595,601]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,215] name="g" name[43,44] content[187,211] startTag[42,187] endTag[211,215]
      attributes[0]: Attribute[45,79] name="vector-effect" value="non-scaling-stroke" name[45,58] value[60,78]
      attributes[1]: Attribute[80,96] name="stop-color" value="red" name[80,90] value[92,95]
      attributes[2]: Attribute[97,114] name="stop-opacity" value=".5" name[97,109] value[111,113]
      attributes[3]: Attribute[115,132] name="flood-color" value="red" name[115,126] value[128,131]
      attributes[4]: Attribute[133,151] name="flood-opacity" value=".5" name[133,146] value[148,150]
      attributes[5]: Attribute[152,172] name="lighting-color" value="red" name[152,166] value[168,171]
      attributes[6]: Attribute[173,186] name="stroke" value="blue" name[173,179] value[181,185]
      childNodes[0]: Text[187,190] value="\n\t\t"
      childNodes[1]: Element[190,209] name="path" selfClosing name[191,195] content[209,209] startTag[190,209]
        attributes: Attribute[196,207] name="d" value="M0 0h10" name[196,197] value[199,206]
      childNodes[2]: Text[209,211] value="\n\t"
    childNodes[2]: Text[215,217] value="\n\t"
    childNodes[3]: Element[217,293] name="g" name[218,219] content[253,289] startTag[217,253] endTag[289,293]
      attributes[0]: Attribute[220,240] name="lighting-color" value="red" name[220,234] value[236,239]
      attributes[1]: Attribute[241,252] name="fill" value="blue" name[241,245] value[247,251]
      childNodes[0]: Element[253,271] name="text" name[254,258] content[259,264] startTag[253,259] endTag[264,271]
        childNodes: Text[259,264] value="label"
      childNodes[1]: Element[271,289] name="text" name[272,276] content[277,282] startTag[271,277] endTag[282,289]
        childNodes: Text[277,282] value="other"
    childNodes[4]: Text[293,295] value="\n\t"
    childNodes[5]: Element[295,410] name="g" name[296,297] content[316,406] startTag[295,316] endTag[406,410]
      attributes: Attribute[298,315] name="flood-color" value="red" name[298,309] value[311,314]
      childNodes[0]: Text[316,319] value="\n\t\t"
      childNodes[1]: Element[319,404] name="filter" name[320,326] content[363,395] startTag[319,363] endTag[395,404]
        attributes[0]: Attribute[327,340] name="id" value="inherits" name[327,329] value[331,339]
        attributes[1]: Attribute[341,362] name="flood-color" value="inherit" name[341,352] value[354,361]
        childNodes: Element[363,395] name="feFlood" selfClosing name[364,371] content[395,395] startTag[363,395]
          attributes: Attribute[372,393] name="flood-color" value="inherit" name[372,383] value[385,392]
      childNodes[2]: Text[404,406] value="\n\t"
    childNodes[6]: Text[410,412] value="\n\t"
    childNodes[7]: Element[412,520] name="g" name[413,414] content[432,516] startTag[412,432] endTag[516,520]
      attributes: Attribute[415,431] name="stop-color" value="red" name[415,425] value[427,430]
      childNodes[0]: Text[432,435] value="\n\t\t"
      childNodes[1]: Element[435,514] name="linearGradient" name[436,450] content[463,497] startTag[435,463] endTag[497,514]
        attributes: Attribute[451,462] name="id" value="styled" name[451,453] value[455,461]
        childNodes: Element[463,497] name="stop" selfClosing name[464,468] content[497,497] startTag[463,497]
          attributes: Attribute[469,495] name="style" value="stop-color:inherit" name[469,474] value[476,494]
      childNodes[2]: Text[514,516] value="\n\t"
    childNodes[8]: Text[520,522] value="\n\t"
    childNodes[9]: Element[522,594] name="rect" selfClosing name[523,527] content[594,594] startTag[522,594]
      attributes[0]: Attribute[528,537] name="width" value="1" name[528,533] value[535,536]
      attributes[1]: Attribute[538,548] name="height" value="1" name[538,544] value[546,547]
      attributes[2]: Attribute[549,572] name="filter" value="url(#inherits)" name[549,555] value[557,571]
      attributes[3]: Attribute[573,592] name="fill" value="url(#styled)" name[573,577] value[579,591]
    childNodes[10]: Text[594,595] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g
  vector-effect="non-scaling-stroke" stop-color="red" stop-opacity=".5"
  flood-color="red" flood-opacity=".5" lighting-color="red" stroke="blue"
>
		<path d="M0 0h10"/>
	</g>
	<g lighting-color="red" fill="blue"><text>label</text><text>other</text></g>
	<g flood-color="red">
		<filter id="inherits" flood-color="inherit"><feFlood flood-color="inherit"/></filter>
	</g>
	<g stop-color="red">
		<linearGradient id="styled"><stop style="stop-color:inherit"/></linearGradient>
	</g>
	<rect width="1" height="1" filter="url(#inherits)" fill="url(#styled)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h10" stroke="blue"/><g fill="blue"><text>label</text><text>other</text></g><g flood-color="red"><filter flood-color="inherit" id="inherits"><feFlood flood-color="inherit"/></filter></g><g stop-color="red"><linearGradient id="styled"><stop style="stop-color:inherit"/></linearGradient></g><rect fill="url(#styled)" filter="url(#inherits)" height="1" width="1"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g vector-effect="non-scaling-stroke" stop-color="red" stop-opacity=".5" flood-color="red" flood-opacity=".5" lighting-color="red" stroke="blue">
		<path d="M0 0h10"/>
	</g>
	<g lighting-color="red" fill="blue"><text>label</text><text>other</text></g>
	<g flood-color="red">
		<filter id="inherits" flood-color="inherit"><feFlood flood-color="inherit"/></filter>
	</g>
	<g stop-color="red">
		<linearGradient id="styled"><stop style="stop-color:inherit"/></linearGradient>
	</g>
	<rect width="1" height="1" filter="url(#inherits)" fill="url(#styled)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g vector-effect="non-scaling-stroke" stop-color="red" stop-opacity=".5" flood-color="red" flood-opacity=".5" lighting-color="red" stroke="blue">
		<path d="M0 0h10"/>
	</g>
	<g lighting-color="red" fill="blue"><text>label</text><text>other</text></g>
	<g flood-color="red">
		<filter id="inherits" flood-color="inherit"><feFlood flood-color="inherit"/></filter>
	</g>
	<g stop-color="red">
		<linearGradient id="styled"><stop style="stop-color:inherit"/></linearGradient>
	</g>
	<rect width="1" height="1" filter="url(#inherits)" fill="url(#styled)"/>
</svg>

```
