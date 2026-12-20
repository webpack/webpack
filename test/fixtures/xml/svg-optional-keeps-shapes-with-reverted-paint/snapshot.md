## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,51|53,56|52,53|56,57]" open[42,58|43,44] attr[64,69|71,73|70,71|73,74]" attr[75,81|83,85|82,83|85,86]" attr[87,91|93,97|92,93|97,98]" attr[99,105|107,113|106,107|113,114]" open[58,116|59,63|114,115]/ close[116,120|118,119] text[120,122] attr[125,131|133,136|132,133|136,137]" open[122,138|123,124] attr[144,149|151,153|150,151|153,154]" attr[155,161|163,165|162,163|165,166]" attr[167,171|173,177|172,173|177,178]" attr[179,185|187,194|186,187|194,195]" open[138,197|139,143|195,196]/ close[197,201|199,200] text[201,203] attr[206,212|214,217|213,214|217,218]" open[203,219|204,205] attr[225,230|232,234|231,232|234,235]" attr[236,242|244,246|243,244|246,247]" attr[248,252|254,258|253,254|258,259]" attr[260,266|268,275|267,268|275,276]" open[219,278|220,224|276,277]/ close[278,282|280,281] text[282,283] close[283,289|285,288] text[289,290] end=290
```

## parses: tree

```
Document[0,290]
  childNodes: Element[0,289] name="svg" name[1,4] content[40,283] startTag[0,40] endTag[283,289]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,120] name="g" name[43,44] content[58,116] startTag[42,58] endTag[116,120]
      attributes: Attribute[45,57] name="stroke" value="red" name[45,51] value[53,56]
      childNodes: Element[58,116] name="rect" selfClosing name[59,63] content[116,116] startTag[58,116]
        attributes[0]: Attribute[64,74] name="width" value="10" name[64,69] value[71,73]
        attributes[1]: Attribute[75,86] name="height" value="10" name[75,81] value[83,85]
        attributes[2]: Attribute[87,98] name="fill" value="none" name[87,91] value[93,97]
        attributes[3]: Attribute[99,114] name="stroke" value="revert" name[99,105] value[107,113]
    childNodes[2]: Text[120,122] value="\n\t"
    childNodes[3]: Element[122,201] name="g" name[123,124] content[138,197] startTag[122,138] endTag[197,201]
      attributes: Attribute[125,137] name="stroke" value="red" name[125,131] value[133,136]
      childNodes: Element[138,197] name="rect" selfClosing name[139,143] content[197,197] startTag[138,197]
        attributes[0]: Attribute[144,154] name="width" value="10" name[144,149] value[151,153]
        attributes[1]: Attribute[155,166] name="height" value="10" name[155,161] value[163,165]
        attributes[2]: Attribute[167,178] name="fill" value="none" name[167,171] value[173,177]
        attributes[3]: Attribute[179,195] name="stroke" value="Inherit" name[179,185] value[187,194]
    childNodes[4]: Text[201,203] value="\n\t"
    childNodes[5]: Element[203,282] name="g" name[204,205] content[219,278] startTag[203,219] endTag[278,282]
      attributes: Attribute[206,218] name="stroke" value="red" name[206,212] value[214,217]
      childNodes: Element[219,278] name="rect" selfClosing name[220,224] content[278,278] startTag[219,278]
        attributes[0]: Attribute[225,235] name="width" value="10" name[225,230] value[232,234]
        attributes[1]: Attribute[236,247] name="height" value="10" name[236,242] value[244,246]
        attributes[2]: Attribute[248,259] name="fill" value="none" name[248,252] value[254,258]
        attributes[3]: Attribute[260,276] name="stroke" value="initial" name[260,266] value[268,275]
    childNodes[6]: Text[282,283] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g stroke="red"><rect width="10" height="10" fill="none" stroke="revert"/></g>
	<g stroke="red"><rect width="10" height="10" fill="none" stroke="Inherit"/></g>
	<g stroke="red"><rect width="10" height="10" fill="none" stroke="initial"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g stroke="red"><rect width="10" height="10" fill="none" stroke="revert"/></g><g stroke="red"><rect width="10" height="10" fill="none" stroke="Inherit"/></g><g stroke="red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g stroke="red"><rect width="10" height="10" fill="none" stroke="revert"/></g>
	<g stroke="red"><rect width="10" height="10" fill="none" stroke="Inherit"/></g>
	<g stroke="red"><rect width="10" height="10" fill="none" stroke="initial"/></g>
</svg>

```
