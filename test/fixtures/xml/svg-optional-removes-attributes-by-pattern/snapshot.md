## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" open[0,54|1,4] text[54,56] attr[64,65|67,68|66,67|68,69]" attr[70,76|78,81|77,78|81,82]" attr[83,95|97,98|96,97|98,99]" attr[100,104|106,110|105,106|110,111]" open[56,113|57,63|111,112]/ text[113,115] attr[121,122|124,130|123,124|130,131]" attr[132,136|138,141|137,138|141,142]" attr[143,149|151,155|150,151|155,156]" open[115,158|116,120|156,157]/ text[158,160] attr[167,171|173,197|172,173|197,198]" attr[199,206|208,210|207,208|210,211]" open[160,213|161,166|211,212]/ text[213,215] attr[221,226|228,229|227,228|229,230]" attr[231,237|239,240|238,239|240,241]" attr[242,246|248,251|247,248|251,252]" attr[253,260|262,265|261,262|265,266]" open[215,268|216,220|266,267]/ text[268,269] close[269,275|271,274] text[275,276] end=276
```

## parses: tree

```
Document[0,276]
  childNodes: Element[0,275] name="svg" name[1,4] content[54,269] startTag[0,54] endTag[269,275]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    childNodes[0]: Text[54,56] value="\n\t"
    childNodes[1]: Element[56,113] name="circle" selfClosing name[57,63] content[113,113] startTag[56,113]
      attributes[0]: Attribute[64,69] name="r" value="1" name[64,65] value[67,68]
      attributes[1]: Attribute[70,82] name="stroke" value="red" name[70,76] value[78,81]
      attributes[2]: Attribute[83,99] name="stroke-width" value="2" name[83,95] value[97,98]
      attributes[3]: Attribute[100,111] name="fill" value="blue" name[100,104] value[106,110]
    childNodes[2]: Text[113,115] value="\n\t"
    childNodes[3]: Element[115,158] name="path" selfClosing name[116,120] content[158,158] startTag[115,158]
      attributes[0]: Attribute[121,131] name="d" value="M0 0h1" name[121,122] value[124,130]
      attributes[1]: Attribute[132,142] name="fill" value="red" name[132,136] value[138,141]
      attributes[2]: Attribute[143,156] name="stroke" value="#FFF" name[143,149] value[151,155]
    childNodes[4]: Text[158,160] value="\n\t"
    childNodes[5]: Element[160,213] name="image" selfClosing name[161,166] content[213,213] startTag[160,213]
      attributes[0]: Attribute[167,198] name="href" value="data:image/png;base64,AA" name[167,171] value[173,197]
      attributes[1]: Attribute[199,211] name="opacity" value=".5" name[199,206] value[208,210]
    childNodes[6]: Text[213,215] value="\n\t"
    childNodes[7]: Element[215,268] name="rect" selfClosing name[216,220] content[268,268] startTag[215,268]
      attributes[0]: Attribute[221,230] name="width" value="1" name[221,226] value[228,229]
      attributes[1]: Attribute[231,241] name="height" value="1" name[231,237] value[239,240]
      attributes[2]: Attribute[242,252] name="FILL" value="red" name[242,246] value[248,251]
      attributes[3]: Attribute[253,266] name="opacity" value="0.5" name[253,260] value[262,265]
    childNodes[8]: Text[268,269] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
	<circle r="1" stroke="red" stroke-width="2" fill="blue"/>
	<path d="M0 0h1" fill="red" stroke="#FFF"/>
	<image href="data:image/png;base64,AA" opacity=".5"/>
	<rect width="1" height="1" FILL="red" opacity="0.5"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgAttributes":["circle:stroke.*","path:fill","*:(stroke|fill):((?!#fff).)*","svg:version","image:href:data:image/png;.*","*:opacity:0\\.5"]}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="1"/><path d="M0 0h1" stroke="#FFF"/><image opacity=".5"/><rect width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
	<circle r="1" stroke="red" stroke-width="2" fill="blue"/>
	<path d="M0 0h1" fill="red" stroke="#FFF"/>
	<image href="data:image/png;base64,AA" opacity=".5"/>
	<rect width="1" height="1" FILL="red" opacity="0.5"/>
</svg>

```
