## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,50|52,74|51,52|74,75]" open[42,76|43,44] attr[82,92|94,100|93,94|100,101]" open[76,102|77,81] text[102,104] close[104,111|106,110] close[111,115|113,114] text[115,117] attr[120,125|127,147|126,127|147,148]" open[117,149|118,119] attr[155,166|168,174|167,168|174,175]" open[149,176|150,154] text[176,178] close[178,185|180,184] close[185,189|187,188] text[189,191] attr[199,201|203,204|202,203|204,205]" open[191,206|192,198] attr[212,217|219,221|218,219|221,222]" attr[223,229|231,233|230,231|233,234]" open[206,236|207,211|234,235]/ close[236,245|238,244] text[245,247] attr[250,255|257,271|256,257|271,272]" open[247,273|248,249] attr[279,280|282,294|281,282|294,295]" attr[296,302|304,308|303,304|308,309]" attr[310,322|324,328|323,324|328,329]" open[273,331|274,278|329,330]/ close[331,335|333,334] text[335,337] attr[340,351|353,359|352,353|359,360]" attr[361,365|367,370|366,367|370,371]" open[337,372|338,339] attr[378,379|381,394|380,381|394,395]" open[372,397|373,377|395,396]/ close[397,401|399,400] text[401,403] attr[419,421|423,424|422,423|424,425]" attr[426,443|445,453|444,445|453,454]" open[403,455|404,418] attr[461,471|473,476|472,473|476,477]" open[455,479|456,460|477,478]/ close[479,496|481,495] text[496,498] attr[514,516|518,519|517,518|519,520]" attr[521,525|527,529|526,527|529,530]" open[498,532|499,513|530,531]/ text[532,534] attr[540,545|547,549|546,547|549,550]" attr[551,557|559,561|558,559|561,562]" attr[563,567|569,576|568,569|576,577]" open[534,579|535,539|577,578]/ attr[585,590|592,594|591,592|594,595]" attr[596,602|604,606|603,604|606,607]" attr[608,612|614,621|613,614|621,622]" open[579,624|580,584|622,623]/ text[624,625] close[625,631|627,630] text[631,632] end=632
```

## parses: tree

```
Document[0,632]
  childNodes: Element[0,631] name="svg" name[1,4] content[40,625] startTag[0,40] endTag[625,631]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,115] name="g" name[43,44] content[76,111] startTag[42,76] endTag[111,115]
      attributes: Attribute[45,75] name="style" value="font:italic 30px serif" name[45,50] value[52,74]
      childNodes: Element[76,111] name="text" name[77,81] content[102,104] startTag[76,102] endTag[104,111]
        attributes: Attribute[82,101] name="font-style" value="normal" name[82,92] value[94,100]
        childNodes: Text[102,104] value="AW"
    childNodes[2]: Text[115,117] value="\n\t"
    childNodes[3]: Element[117,189] name="g" name[118,119] content[149,185] startTag[117,149] endTag[185,189]
      attributes: Attribute[120,148] name="style" value="font:bold 30px serif" name[120,125] value[127,147]
      childNodes: Element[149,185] name="text" name[150,154] content[176,178] startTag[149,176] endTag[178,185]
        attributes: Attribute[155,175] name="font-weight" value="normal" name[155,166] value[168,174]
        childNodes: Text[176,178] value="AW"
    childNodes[4]: Text[189,191] value="\n\t"
    childNodes[5]: Element[191,245] name="marker" name[192,198] content[206,236] startTag[191,206] endTag[236,245]
      attributes: Attribute[199,205] name="id" value="m" name[199,201] value[203,204]
      childNodes: Element[206,236] name="rect" selfClosing name[207,211] content[236,236] startTag[206,236]
        attributes[0]: Attribute[212,222] name="width" value="10" name[212,217] value[219,221]
        attributes[1]: Attribute[223,234] name="height" value="10" name[223,229] value[231,233]
    childNodes[6]: Text[245,247] value="\n\t"
    childNodes[7]: Element[247,335] name="g" name[248,249] content[273,331] startTag[247,273] endTag[331,335]
      attributes: Attribute[250,272] name="style" value="marker:url(#m)" name[250,255] value[257,271]
      childNodes: Element[273,331] name="path" selfClosing name[274,278] content[331,331] startTag[273,331]
        attributes[0]: Attribute[279,295] name="d" value="M10 10h80v80" name[279,280] value[282,294]
        attributes[1]: Attribute[296,309] name="stroke" value="#000" name[296,302] value[304,308]
        attributes[2]: Attribute[310,329] name="marker-start" value="none" name[310,322] value[324,328]
    childNodes[8]: Text[335,337] value="\n\t"
    childNodes[9]: Element[337,401] name="g" name[338,339] content[372,397] startTag[337,372] endTag[397,401]
      attributes[0]: Attribute[340,360] name="font-weight" value="normal" name[340,351] value[353,359]
      attributes[1]: Attribute[361,371] name="fill" value="red" name[361,365] value[367,370]
      childNodes: Element[372,397] name="path" selfClosing name[373,377] content[397,397] startTag[372,397]
        attributes: Attribute[378,395] name="d" value="M10 10h50v50z" name[378,379] value[381,394]
    childNodes[10]: Text[401,403] value="\n\t"
    childNodes[11]: Element[403,496] name="linearGradient" name[404,418] content[455,479] startTag[403,455] endTag[479,496]
      attributes[0]: Attribute[419,425] name="id" value="s" name[419,421] value[423,424]
      attributes[1]: Attribute[426,454] name="gradientTransform" value="scale(0)" name[426,443] value[445,453]
      childNodes: Element[455,479] name="stop" selfClosing name[456,460] content[479,479] startTag[455,479]
        attributes: Attribute[461,477] name="stop-color" value="red" name[461,471] value[473,476]
    childNodes[12]: Text[496,498] value="\n\t"
    childNodes[13]: Element[498,532] name="linearGradient" selfClosing name[499,513] content[532,532] startTag[498,532]
      attributes[0]: Attribute[514,520] name="id" value="t" name[514,516] value[518,519]
      attributes[1]: Attribute[521,530] name="href" value="#s" name[521,525] value[527,529]
    childNodes[14]: Text[532,534] value="\n\t"
    childNodes[15]: Element[534,579] name="rect" selfClosing name[535,539] content[579,579] startTag[534,579]
      attributes[0]: Attribute[540,550] name="width" value="50" name[540,545] value[547,549]
      attributes[1]: Attribute[551,562] name="height" value="50" name[551,557] value[559,561]
      attributes[2]: Attribute[563,577] name="fill" value="url(#s)" name[563,567] value[569,576]
    childNodes[16]: Element[579,624] name="rect" selfClosing name[580,584] content[624,624] startTag[579,624]
      attributes[0]: Attribute[585,595] name="width" value="50" name[585,590] value[592,594]
      attributes[1]: Attribute[596,607] name="height" value="50" name[596,602] value[604,606]
      attributes[2]: Attribute[608,622] name="fill" value="url(#t)" name[608,612] value[614,621]
    childNodes[17]: Text[624,625] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g style="font:italic 30px serif"><text font-style="normal">AW</text></g>
	<g style="font:bold 30px serif"><text font-weight="normal">AW</text></g>
	<marker id="m"><rect width="10" height="10"/></marker>
	<g style="marker:url(#m)"><path d="M10 10h80v80" stroke="#000" marker-start="none"/></g>
	<g font-weight="normal" fill="red"><path d="M10 10h50v50z"/></g>
	<linearGradient id="s" gradientTransform="scale(0)"><stop stop-color="red"/></linearGradient>
	<linearGradient id="t" href="#s"/>
	<rect width="50" height="50" fill="url(#s)"/><rect width="50" height="50" fill="url(#t)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="font:italic 30px serif"><text font-style="normal">AW</text></g><g style="font:bold 30px serif"><text font-weight="normal">AW</text></g><marker id="m"><rect width="10" height="10"/></marker><g style="marker:url(#m)"><path d="M10 10h80v80" stroke="#000" marker-start="none"/></g><path d="M10 10h50v50z" fill="red"/><linearGradient id="s" gradientTransform="scale(0)"><stop stop-color="red"/></linearGradient><linearGradient id="t" href="#s"/><rect width="50" height="50" fill="url(#s)"/><rect width="50" height="50" fill="url(#t)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g style="font:italic 30px serif"><text font-style="normal">AW</text></g>
	<g style="font:bold 30px serif"><text font-weight="normal">AW</text></g>
	<marker id="m"><rect width="10" height="10"/></marker>
	<g style="marker:url(#m)"><path d="M10 10h80v80" stroke="#000" marker-start="none"/></g>
	<g font-weight="normal" fill="red"><path d="M10 10h50v50z"/></g>
	<linearGradient id="s" gradientTransform="scale(0)"><stop stop-color="red"/></linearGradient>
	<linearGradient id="t" href="#s"/>
	<rect width="50" height="50" fill="url(#s)"/><rect width="50" height="50" fill="url(#t)"/>
</svg>

```
