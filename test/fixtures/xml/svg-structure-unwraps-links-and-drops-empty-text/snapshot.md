## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,77|50,51|77,78]" attr[79,86|88,114|87,88|114,115]" open[0,116|1,4] text[116,118] open[118,121|119,120] text[121,122] attr[128,133|135,136|134,135|136,137]" attr[138,144|146,147|145,146|147,148]" open[122,150|123,127|148,149]/ text[150,151] close[151,155|153,154] text[155,157] open[157,164|158,163] attr[174,179|181,182|180,181|182,183]" attr[184,190|192,193|191,192|193,194]" open[164,196|165,173|194,195]/ close[196,204|198,203] text[204,206] open[206,211|207,210] attr[217,222|224,225|223,224|225,226]" attr[227,233|235,236|234,235|236,237]" open[211,239|212,216|237,238]/ close[239,245|241,244] text[245,247] attr[250,254|256,265|255,256|265,266]" open[247,267|248,249] attr[273,278|280,281|279,280|281,282]" attr[283,289|291,292|290,291|292,293]" open[267,295|268,272|293,294]/ close[295,299|297,298] text[299,301] open[301,307|302,306] text[307,308] open[308,316|309,314|314,315]/ text[316,317] attr[324,325|327,328|326,327|328,329]" open[317,331|318,323|329,330]/ close[331,338|333,337] text[338,340] open[340,348|341,346|346,347]/ text[348,349] close[349,355|351,354] text[355,356] end=356
```

## parses: tree

```
Document[0,356]
  childNodes: Element[0,355] name="svg" name[1,4] content[116,349] startTag[0,116] endTag[349,355]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[40,49] value[51,77]
    attributes[2]: Attribute[79,115] name="xmlns:k" value="http://www.w3.org/2000/svg" name[79,86] value[88,114]
    childNodes[0]: Text[116,118] value="\n\t"
    childNodes[1]: Element[118,155] name="a" name[119,120] content[121,151] startTag[118,121] endTag[151,155]
      childNodes[0]: Text[121,122] value=" "
      childNodes[1]: Element[122,150] name="rect" selfClosing name[123,127] content[150,150] startTag[122,150]
        attributes[0]: Attribute[128,137] name="width" value="1" name[128,133] value[135,136]
        attributes[1]: Attribute[138,148] name="height" value="1" name[138,144] value[146,147]
      childNodes[2]: Text[150,151] value=" "
    childNodes[2]: Text[155,157] value="\n\t"
    childNodes[3]: Element[157,204] name="svg:a" name[158,163] content[164,196] startTag[157,164] endTag[196,204]
      childNodes: Element[164,196] name="svg:rect" selfClosing name[165,173] content[196,196] startTag[164,196]
        attributes[0]: Attribute[174,183] name="width" value="1" name[174,179] value[181,182]
        attributes[1]: Attribute[184,194] name="height" value="1" name[184,190] value[192,193]
    childNodes[4]: Text[204,206] value="\n\t"
    childNodes[5]: Element[206,245] name="k:g" name[207,210] content[211,239] startTag[206,211] endTag[239,245]
      childNodes: Element[211,239] name="rect" selfClosing name[212,216] content[239,239] startTag[211,239]
        attributes[0]: Attribute[217,226] name="width" value="1" name[217,222] value[224,225]
        attributes[1]: Attribute[227,237] name="height" value="1" name[227,233] value[235,236]
    childNodes[6]: Text[245,247] value="\n\t"
    childNodes[7]: Element[247,299] name="a" name[248,249] content[267,295] startTag[247,267] endTag[295,299]
      attributes: Attribute[250,266] name="href" value="page.html" name[250,254] value[256,265]
      childNodes: Element[267,295] name="rect" selfClosing name[268,272] content[295,295] startTag[267,295]
        attributes[0]: Attribute[273,282] name="width" value="1" name[273,278] value[280,281]
        attributes[1]: Attribute[283,293] name="height" value="1" name[283,289] value[291,292]
    childNodes[8]: Text[299,301] value="\n\t"
    childNodes[9]: Element[301,338] name="text" name[302,306] content[307,331] startTag[301,307] endTag[331,338]
      childNodes[0]: Text[307,308] value="a"
      childNodes[1]: Element[308,316] name="tspan" selfClosing name[309,314] content[316,316] startTag[308,316]
      childNodes[2]: Text[316,317] value="b"
      childNodes[3]: Element[317,331] name="tspan" selfClosing name[318,323] content[331,331] startTag[317,331]
        attributes: Attribute[324,329] name="x" value="1" name[324,325] value[327,328]
    childNodes[10]: Text[338,340] value="\n\t"
    childNodes[11]: Element[340,348] name="tspan" selfClosing name[341,346] content[348,348] startTag[340,348]
    childNodes[12]: Text[348,349] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:k="http://www.w3.org/2000/svg"
>
	<a> <rect width="1" height="1"/> </a>
	<svg:a><svg:rect width="1" height="1"/></svg:a>
	<k:g><rect width="1" height="1"/></k:g>
	<a href="page.html"><rect width="1" height="1"/></a>
	<text>a<tspan/>b<tspan x="1"/></text>
	<tspan/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"><rect width="1" height="1"/><svg:rect width="1" height="1"/><rect width="1" height="1"/><a href="page.html"><rect width="1" height="1"/></a><text>a<tspan/>b<tspan x="1"/></text></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:k="http://www.w3.org/2000/svg">
	<a> <rect width="1" height="1"/> </a>
	<svg:a><svg:rect width="1" height="1"/></svg:a>
	<k:g><rect width="1" height="1"/></k:g>
	<a href="page.html"><rect width="1" height="1"/></a>
	<text>a<tspan/>b<tspan x="1"/></text>
	<tspan/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:k="http://www.w3.org/2000/svg">
	<a> <rect width="1" height="1"/> </a>
	<svg:a><svg:rect width="1" height="1"/></svg:a>
	<k:g><rect width="1" height="1"/></k:g>
	<a href="page.html"><rect width="1" height="1"/></a>
	<text>a<tspan/>b<tspan x="1"/></text>
	<tspan/>
</svg>

```
