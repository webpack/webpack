## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" attr[79,94|96,109|95,96|109,110]" open[0,111|1,4] text[111,113] open[113,119|114,118] text[119,122] attr[138,140|142,148|141,142|148,149]" open[122,150|123,137] open[150,157|151,155|155,156]/ close[157,174|159,173] text[174,177] attr[193,195|197,205|196,197|205,206]" open[177,207|178,192] open[207,214|208,212|212,213]/ close[214,231|216,230] text[231,234] attr[244,246|248,252|247,248|252,253]" open[234,254|235,243] attr[260,265|267,268|266,267|268,269]" attr[270,276|278,279|277,278|279,280]" open[254,282|255,259|280,281]/ close[282,293|284,292] text[293,296] attr[302,304|306,307|305,306|307,308]" attr[309,310|312,318|311,312|318,319]" open[296,321|297,301|319,320]/ text[321,323] close[323,330|325,329] text[330,332] attr[338,340|342,347|341,342|347,348]" open[332,349|333,337] text[349,354] close[354,361|356,360] text[361,363] attr[369,374|376,377|375,376|377,378]" attr[379,385|387,388|386,387|388,389]" attr[390,394|396,413|395,396|413,414]" attr[415,420|422,453|421,422|453,454]" attr[455,464|466,476|465,466|476,477]" open[363,479|364,368|477,478]/ text[479,481] attr[486,490|492,496|491,492|496,497]" open[481,499|482,485|497,498]/ text[499,501] attr[506,510|512,528|511,512|528,529]" open[501,531|502,505|529,530]/ text[531,533] attr[548,553|555,556|554,555|556,557]" attr[558,564|566,567|565,566|567,568]" open[533,569|534,547] attr[578,581|583,588|582,583|588,589]" open[569,590|570,577] text[590,591] close[591,601|593,600] attr[610,612|614,619|613,614|619,620]" open[601,622|602,609|620,621]/ close[622,638|624,637] text[638,639] close[639,645|641,644] text[645,646] end=646
```

## parses: tree

```
Document[0,646]
  childNodes: Element[0,645] name="svg" name[1,4] content[111,639] startTag[0,111] endTag[639,645]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    attributes[2]: Attribute[79,110] name="aria-labelledby" value="label missing" name[79,94] value[96,109]
    childNodes[0]: Text[111,113] value="\n\t"
    childNodes[1]: Element[113,330] name="defs" name[114,118] content[119,323] startTag[113,119] endTag[323,330]
      childNodes[0]: Text[119,122] value="\n\t\t"
      childNodes[1]: Element[122,174] name="linearGradient" name[123,137] content[150,157] startTag[122,150] endTag[157,174]
        attributes: Attribute[138,149] name="id" value="unused" name[138,140] value[142,148]
        childNodes: Element[150,157] name="stop" selfClosing name[151,155] content[157,157] startTag[150,157]
      childNodes[2]: Text[174,177] value="\n\t\t"
      childNodes[3]: Element[177,231] name="linearGradient" name[178,192] content[207,214] startTag[177,207] endTag[214,231]
        attributes: Attribute[193,206] name="id" value="gradient" name[193,195] value[197,205]
        childNodes: Element[207,214] name="stop" selfClosing name[208,212] content[214,214] startTag[207,214]
      childNodes[4]: Text[231,234] value="\n\t\t"
      childNodes[5]: Element[234,293] name="clipPath" name[235,243] content[254,282] startTag[234,254] endTag[282,293]
        attributes: Attribute[244,253] name="id" value="clip" name[244,246] value[248,252]
        childNodes: Element[254,282] name="rect" selfClosing name[255,259] content[282,282] startTag[254,282]
          attributes[0]: Attribute[260,269] name="width" value="1" name[260,265] value[267,268]
          attributes[1]: Attribute[270,280] name="height" value="1" name[270,276] value[278,279]
      childNodes[6]: Text[293,296] value="\n\t\t"
      childNodes[7]: Element[296,321] name="path" selfClosing name[297,301] content[321,321] startTag[296,321]
        attributes[0]: Attribute[302,308] name="id" value="b" name[302,304] value[306,307]
        attributes[1]: Attribute[309,319] name="d" value="M0 0h1" name[309,310] value[312,318]
      childNodes[8]: Text[321,323] value="\n\t"
    childNodes[2]: Text[330,332] value="\n\t"
    childNodes[3]: Element[332,361] name="text" name[333,337] content[349,354] startTag[332,349] endTag[354,361]
      attributes: Attribute[338,348] name="id" value="label" name[338,340] value[342,347]
      childNodes: Text[349,354] value="Label"
    childNodes[4]: Text[361,363] value="\n\t"
    childNodes[5]: Element[363,479] name="rect" selfClosing name[364,368] content[479,479] startTag[363,479]
      attributes[0]: Attribute[369,378] name="width" value="1" name[369,374] value[376,377]
      attributes[1]: Attribute[379,389] name="height" value="1" name[379,385] value[387,388]
      attributes[2]: Attribute[390,414] name="fill" value="url( 'gradient' )" name[390,394] value[396,413]
      attributes[3]: Attribute[415,454] name="style" value="fill:url(\"#gradient\")" name[415,420] value[422,453]
      attributes[4]: Attribute[455,477] name="clip-path" value="url(#clip)" name[455,464] value[466,476]
    childNodes[6]: Text[479,481] value="\n\t"
    childNodes[7]: Element[481,499] name="use" selfClosing name[482,485] content[499,499] startTag[481,499]
      attributes: Attribute[486,497] name="href" value=" #b " name[486,490] value[492,496]
    childNodes[8]: Text[499,501] value="\n\t"
    childNodes[9]: Element[501,531] name="use" selfClosing name[502,505] content[531,531] startTag[501,531]
      attributes: Attribute[506,529] name="href" value="other.svg#unused" name[506,510] value[512,528]
    childNodes[10]: Text[531,533] value="\n\t"
    childNodes[11]: Element[533,638] name="foreignObject" name[534,547] content[569,622] startTag[533,569] endTag[622,638]
      attributes[0]: Attribute[548,557] name="width" value="1" name[548,553] value[555,556]
      attributes[1]: Attribute[558,568] name="height" value="1" name[558,564] value[566,567]
      childNodes[0]: Element[569,601] name="h:label" name[570,577] content[590,591] startTag[569,590] endTag[591,601]
        attributes: Attribute[578,589] name="for" value="input" name[578,581] value[583,588]
        childNodes: Text[590,591] value="x"
      childNodes[1]: Element[601,622] name="h:input" selfClosing name[602,609] content[622,622] startTag[601,622]
        attributes: Attribute[610,620] name="id" value="input" name[610,612] value[614,619]
    childNodes[12]: Text[638,639] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml"
  aria-labelledby="label missing"
>
	<defs>
		<linearGradient id="unused"><stop/></linearGradient>
		<linearGradient id="gradient"><stop/></linearGradient>
		<clipPath id="clip"><rect width="1" height="1"/></clipPath>
		<path id="b" d="M0 0h1"/>
	</defs>
	<text id="label">Label</text>
	<rect
  width="1" height="1" fill="url( 'gradient' )"
  style="fill:url(&quot;#gradient&quot;)" clip-path="url(#clip)"
/>
	<use href=" #b "/>
	<use href="other.svg#unused"/>
	<foreignObject width="1" height="1"><h:label for="input">x</h:label><h:input id="input"/></foreignObject>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml" aria-labelledby="label missing">
	<defs>
		<linearGradient id="unused"><stop/></linearGradient>
		<linearGradient id="gradient"><stop/></linearGradient>
		<clipPath id="clip"><rect width="1" height="1"/></clipPath>
		<path id="b" d="M0 0h1"/>
	</defs>
	<text id="label">Label</text>
	<rect width="1" height="1" fill="url( 'gradient' )" style='fill:url("#gradient")' clip-path="url(#clip)"/>
	<use href=" #b "/>
	<use href="other.svg#unused"/>
	<foreignObject width="1" height="1"><h:label for="input">x</h:label><h:input id="input"/></foreignObject>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true,"sortSvgDefinitions":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml" aria-labelledby="d missing"><defs><linearGradient><stop/></linearGradient><clipPath id="c"><rect width="1" height="1"/></clipPath><linearGradient id="a"><stop/></linearGradient><path id="b" d="M0 0h1"/></defs><text id="d">Label</text><rect width="1" height="1" fill="url( 'gradient' )" style="fill:url(#a)" clip-path="url(#c)"/><use href=" #b "/><use href="other.svg#unused"/><foreignObject width="1" height="1"><h:label for="e">x</h:label><h:input id="e"/></foreignObject></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml" aria-labelledby="label missing">
	<defs>
		<linearGradient id="unused"><stop/></linearGradient>
		<linearGradient id="gradient"><stop/></linearGradient>
		<clipPath id="clip"><rect width="1" height="1"/></clipPath>
		<path id="b" d="M0 0h1"/>
	</defs>
	<text id="label">Label</text>
	<rect width="1" height="1" fill="url( 'gradient' )" style="fill:url(&quot;#gradient&quot;)" clip-path="url(#clip)"/>
	<use href=" #b "/>
	<use href="other.svg#unused"/>
	<foreignObject width="1" height="1"><h:label for="input">x</h:label><h:input id="input"/></foreignObject>
</svg>

```
