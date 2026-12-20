## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,140] open[140,146|141,145] text[146,148] attr[164,166|168,170|167,168|170,171]" open[148,172|149,163] text[172,175] attr[181,187|189,190|188,189|190,191]" attr[192,202|204,207|203,204|207,208]" open[175,210|176,180|208,209]/ text[210,213] attr[219,225|227,228|226,227|228,229]" attr[230,240|242,246|241,242|246,247]" open[213,249|214,218|247,248]/ text[249,251] close[251,268|253,267] text[268,270] attr[286,288|290,292|289,290|292,293]" open[270,294|271,285] text[294,297] attr[303,309|311,312|310,311|312,313]" attr[314,324|326,331|325,326|331,332]" open[297,334|298,302|332,333]/ text[334,337] attr[343,349|351,352|350,351|352,353]" attr[354,364|366,372|365,366|372,373]" open[337,375|338,342|373,374]/ text[375,377] close[377,394|379,393] text[394,395] close[395,402|397,401] text[402,403] attr[410,414|416,424|415,416|424,425]" open[403,426|404,409] comment[426,501|435,498|426,435]<![CDATA[ close[501,509|503,508] text[509,511] attr[518,522|524,532|523,524|532,533]" open[511,534|512,517] text[534,592] close[592,600|594,599] text[600,602] attr[608,614|616,619|615,616|619,620]" attr[621,626|628,631|627,628|631,632]" open[602,634|603,607|632,633]/ text[634,635] attr[643,648|650,654|649,650|654,655]" attr[656,658|660,663|659,660|663,664]" attr[665,667|669,672|668,669|672,673]" attr[674,675|677,679|676,677|679,680]" open[635,682|636,642|680,681]/ text[682,684] close[684,690|686,689] text[690,691] end=691
```

## parses: tree

```
Document[0,691]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,690] name="svg" name[56,59] content[138,684] startTag[55,138] endTag[684,690]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,140] value="\n\n"
    childNodes[1]: Element[140,402] name="defs" name[141,145] content[146,395] startTag[140,146] endTag[395,402]
      childNodes[0]: Text[146,148] value="\n\t"
      childNodes[1]: Element[148,268] name="linearGradient" name[149,163] content[172,251] startTag[148,172] endTag[251,268]
        attributes: Attribute[164,171] name="id" value="g1" name[164,166] value[168,170]
        childNodes[0]: Text[172,175] value="\n\t\t"
        childNodes[1]: Element[175,210] name="stop" selfClosing name[176,180] content[210,210] startTag[175,210]
          attributes[0]: Attribute[181,191] name="offset" value="0" name[181,187] value[189,190]
          attributes[1]: Attribute[192,208] name="stop-color" value="red" name[192,202] value[204,207]
        childNodes[2]: Text[210,213] value="\n\t\t"
        childNodes[3]: Element[213,249] name="stop" selfClosing name[214,218] content[249,249] startTag[213,249]
          attributes[0]: Attribute[219,229] name="offset" value="1" name[219,225] value[227,228]
          attributes[1]: Attribute[230,247] name="stop-color" value="blue" name[230,240] value[242,246]
        childNodes[4]: Text[249,251] value="\n\t"
      childNodes[2]: Text[268,270] value="\n\t"
      childNodes[3]: Element[270,394] name="linearGradient" name[271,285] content[294,377] startTag[270,294] endTag[377,394]
        attributes: Attribute[286,293] name="id" value="g2" name[286,288] value[290,292]
        childNodes[0]: Text[294,297] value="\n\t\t"
        childNodes[1]: Element[297,334] name="stop" selfClosing name[298,302] content[334,334] startTag[297,334]
          attributes[0]: Attribute[303,313] name="offset" value="0" name[303,309] value[311,312]
          attributes[1]: Attribute[314,332] name="stop-color" value="green" name[314,324] value[326,331]
        childNodes[2]: Text[334,337] value="\n\t\t"
        childNodes[3]: Element[337,375] name="stop" selfClosing name[338,342] content[375,375] startTag[337,375]
          attributes[0]: Attribute[343,353] name="offset" value="1" name[343,349] value[351,352]
          attributes[1]: Attribute[354,373] name="stop-color" value="yellow" name[354,364] value[366,372]
        childNodes[4]: Text[375,377] value="\n\t"
      childNodes[4]: Text[394,395] value="\n"
    childNodes[2]: Text[402,403] value="\n"
    childNodes[3]: Element[403,509] name="style" name[404,409] content[426,501] startTag[403,426] endTag[501,509]
      attributes: Attribute[410,425] name="type" value="text/css" name[410,414] value[416,424]
      childNodes: Text[426,501] value="\n\trect {\n\t\tstroke: red;\n\t\tstroke-width: 10;\n\t\tfill:url(#g1)\n\t}\n"
    childNodes[4]: Text[509,511] value="\n\n"
    childNodes[5]: Element[511,600] name="style" name[512,517] content[534,592] startTag[511,534] endTag[592,600]
      attributes: Attribute[518,533] name="type" value="text/css" name[518,522] value[524,532]
      childNodes: Text[534,592] value=".circ { fill: none; stroke: url(\"#g2\"); stroke-width: 15 }"
    childNodes[6]: Text[600,602] value="\n\n"
    childNodes[7]: Element[602,634] name="rect" selfClosing name[603,607] content[634,634] startTag[602,634]
      attributes[0]: Attribute[608,620] name="height" value="300" name[608,614] value[616,619]
      attributes[1]: Attribute[621,632] name="width" value="300" name[621,626] value[628,631]
    childNodes[8]: Text[634,635] value="\n"
    childNodes[9]: Element[635,682] name="circle" selfClosing name[636,642] content[682,682] startTag[635,682]
      attributes[0]: Attribute[643,655] name="class" value="circ" name[643,648] value[650,654]
      attributes[1]: Attribute[656,664] name="cx" value="350" name[656,658] value[660,663]
      attributes[2]: Attribute[665,673] name="cy" value="350" name[665,667] value[669,672]
      attributes[3]: Attribute[674,680] name="r" value="40" name[674,675] value[677,679]
    childNodes[10]: Text[682,684] value="\n\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>

<defs>
	<linearGradient id="g1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id="g2">
		<stop offset="0" stop-color="green"/>
		<stop offset="1" stop-color="yellow"/>
	</linearGradient>
</defs>
<style type="text/css"><![CDATA[
	rect {
		stroke: red;
		stroke-width: 10;
		fill:url(#g1)
	}
]]></style>

<style type="text/css">.circ { fill: none; stroke: url("#g2"); stroke-width: 15 }</style>

<rect height="300" width="300"/>
<circle class="circ" cx="350" cy="350" r="40"/>

</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">

<defs>
	<linearGradient id="g1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id="g2">
		<stop offset="0" stop-color="green"/>
		<stop offset="1" stop-color="yellow"/>
	</linearGradient>
</defs>
<style type="text/css">
	rect {
		stroke: red;
		stroke-width: 10;
		fill:url(#g1)
	}
</style>

<style type="text/css">.circ { fill: none; stroke: url("#g2"); stroke-width: 15 }</style>

<rect height="300" width="300"/>
<circle class="circ" cx="350" cy="350" r="40"/>

</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">

<defs>
	<linearGradient id="g1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id="g2">
		<stop offset="0" stop-color="green"/>
		<stop offset="1" stop-color="yellow"/>
	</linearGradient>
</defs>
<style type="text/css">rect{stroke:red;stroke-width:10;fill:url(#g1)}</style>

<style type="text/css">.circ{fill:none;stroke:url(#g2);stroke-width:15}</style>

<rect height="300" width="300"/>
<circle class="circ" cx="350" cy="350" r="40"/>

</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1"><stop offset="0" stop-color="red"/><stop offset="1" stop-color="blue"/></linearGradient><linearGradient id="g2"><stop offset="0" stop-color="green"/><stop offset="1" stop-color="yellow"/></linearGradient></defs><style type="text/css">
	rect {
		stroke: red;
		stroke-width: 10;
		fill:url(#g1)
	}
</style><style type="text/css">.circ { fill: none; stroke: url("#g2"); stroke-width: 15 }</style><rect height="300" width="300"/><circle class="circ" cx="350" cy="350" r="40"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">

<defs>
	<linearGradient id="g1">
		<stop offset="0" stop-color="red"/>
		<stop offset="1" stop-color="blue"/>
	</linearGradient>
	<linearGradient id="g2">
		<stop offset="0" stop-color="green"/>
		<stop offset="1" stop-color="yellow"/>
	</linearGradient>
</defs>
<style type="text/css"><![CDATA[
	rect {
		stroke: red;
		stroke-width: 10;
		fill:url(#g1)
	}
]]></style>

<style type="text/css">.circ { fill: none; stroke: url("#g2"); stroke-width: 15 }</style>

<rect height="300" width="300"/>
<circle class="circ" cx="350" cy="350" r="40"/>

</svg>

```
