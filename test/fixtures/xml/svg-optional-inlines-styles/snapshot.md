## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[49,53|55,63|54,55|63,64]" open[42,65|43,48] comment[65,279|74,276|65,74]<![CDATA[ close[279,287|281,286] text[287,289] attr[296,300|302,314|301,302|314,315]" open[289,316|290,295] text[316,329] close[329,337|331,336] text[337,339] attr[342,344|346,347|345,346|347,348]" open[339,349|340,341] text[349,352] attr[358,363|365,371|364,365|371,372]" attr[373,378|380,391|379,380|391,392]" open[352,394|353,357|392,393]/ text[394,397] attr[403,408|410,413|409,410|413,414]" attr[415,420|422,423|421,422|423,424]" open[397,426|398,402|424,425]/ text[426,428] close[428,432|430,431] text[432,434] attr[440,441|443,449|442,443|449,450]" attr[451,455|457,460|456,457|460,461]" open[434,463|435,439|461,462]/ text[463,465] attr[471,472|474,480|473,474|480,481]" attr[482,486|488,492|487,488|492,493]" attr[494,500|502,503|501,502|503,504]" open[465,506|466,470|504,505]/ text[506,507] close[507,513|509,512] text[513,514] end=514
```

## parses: tree

```
Document[0,514]
  childNodes: Element[0,513] name="svg" name[1,4] content[40,507] startTag[0,40] endTag[507,513]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,287] name="style" name[43,48] content[65,279] startTag[42,65] endTag[279,287]
      attributes: Attribute[49,64] name="type" value="text/css" name[49,53] value[55,63]
      childNodes: Text[65,279] value="\n\t\t.a { fill: red; }\n\t\t#b rect, [data-x='1'] { stroke: blue }\n\t\t.a.c { fill: green !important }\n\t\tpath:not([fill=blue]) { stroke-width: 2 }\n\t\trect:first-child { opacity: .5 }\n\t\t.unused { fill: black }\n\t"
    childNodes[2]: Text[287,289] value="\n\t"
    childNodes[3]: Element[289,337] name="style" name[290,295] content[316,329] startTag[289,316] endTag[329,337]
      attributes: Attribute[296,315] name="type" value="text/invalid" name[296,300] value[302,314]
      childNodes: Text[316,329] value=".a{fill:pink}"
    childNodes[4]: Text[337,339] value="\n\t"
    childNodes[5]: Element[339,432] name="g" name[340,341] content[349,428] startTag[339,349] endTag[428,432]
      attributes: Attribute[342,348] name="id" value="b" name[342,344] value[346,347]
      childNodes[0]: Text[349,352] value="\n\t\t"
      childNodes[1]: Element[352,394] name="rect" selfClosing name[353,357] content[394,394] startTag[352,394]
        attributes[0]: Attribute[358,372] name="class" value="a keep" name[358,363] value[365,371]
        attributes[1]: Attribute[373,392] name="style" value="fill:yellow" name[373,378] value[380,391]
      childNodes[2]: Text[394,397] value="\n\t\t"
      childNodes[3]: Element[397,426] name="rect" selfClosing name[398,402] content[426,426] startTag[397,426]
        attributes[0]: Attribute[403,414] name="class" value="a c" name[403,408] value[410,413]
        attributes[1]: Attribute[415,424] name="width" value="2" name[415,420] value[422,423]
      childNodes[4]: Text[426,428] value="\n\t"
    childNodes[6]: Text[432,434] value="\n\t"
    childNodes[7]: Element[434,463] name="path" selfClosing name[435,439] content[463,463] startTag[434,463]
      attributes[0]: Attribute[440,450] name="d" value="M0 0h1" name[440,441] value[443,449]
      attributes[1]: Attribute[451,461] name="fill" value="red" name[451,455] value[457,460]
    childNodes[8]: Text[463,465] value="\n\t"
    childNodes[9]: Element[465,506] name="path" selfClosing name[466,470] content[506,506] startTag[465,506]
      attributes[0]: Attribute[471,481] name="d" value="M0 0h2" name[471,472] value[474,480]
      attributes[1]: Attribute[482,493] name="fill" value="blue" name[482,486] value[488,492]
      attributes[2]: Attribute[494,504] name="data-x" value="1" name[494,500] value[502,503]
    childNodes[10]: Text[506,507] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style type="text/css"><![CDATA[
		.a { fill: red; }
		#b rect, [data-x='1'] { stroke: blue }
		.a.c { fill: green !important }
		path:not([fill=blue]) { stroke-width: 2 }
		rect:first-child { opacity: .5 }
		.unused { fill: black }
	]]></style>
	<style type="text/invalid">.a{fill:pink}</style>
	<g id="b">
		<rect class="a keep" style="fill:yellow"/>
		<rect class="a c" width="2"/>
	</g>
	<path d="M0 0h1" fill="red"/>
	<path d="M0 0h2" fill="blue" data-x="1"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style type="text/css">
		.a { fill: red; }
		#b rect, [data-x='1'] { stroke: blue }
		.a.c { fill: green !important }
		path:not([fill=blue]) { stroke-width: 2 }
		rect:first-child { opacity: .5 }
		.unused { fill: black }
	</style>
	<style type="text/invalid">.a{fill:pink}</style>
	<g id="b">
		<rect class="a keep" style="fill:yellow"/>
		<rect class="a c" width="2"/>
	</g>
	<path d="M0 0h1" fill="red"/>
	<path d="M0 0h2" fill="blue" data-x="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style type="text/invalid">.a{fill:pink}</style><g id="b"><rect class="keep" style="fill:red;opacity:.5;stroke:blue;fill:yellow"/><rect width="2" style="fill:red;fill:green!important;stroke:blue"/></g><path d="M0 0h1" fill="red" style="stroke-width:2"/><path d="M0 0h2" fill="blue" data-x="1" style="stroke:blue"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style type="text/invalid">.a{fill:pink}</style><g id="b"><rect class="keep" style="fill:red;opacity:.5;stroke:blue;fill:yellow"/><rect width="2" style="fill:red;fill:green!important;stroke:blue"/></g><path d="M0 0h1" fill="red" style="stroke-width:2"/><path d="M0 0h2" fill="blue" data-x="1" style="stroke:blue"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style type="text/css"><![CDATA[
		.a { fill: red; }
		#b rect, [data-x='1'] { stroke: blue }
		.a.c { fill: green !important }
		path:not([fill=blue]) { stroke-width: 2 }
		rect:first-child { opacity: .5 }
		.unused { fill: black }
	]]></style>
	<style type="text/invalid">.a{fill:pink}</style>
	<g id="b">
		<rect class="a keep" style="fill:yellow"/>
		<rect class="a c" width="2"/>
	</g>
	<path d="M0 0h1" fill="red"/>
	<path d="M0 0h2" fill="blue" data-x="1"/>
</svg>

```
