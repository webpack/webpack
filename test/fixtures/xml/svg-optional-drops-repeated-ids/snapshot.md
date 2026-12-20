## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[58,60|62,67|61,62|67,68]" open[42,69|43,57] attr[75,85|87,90|86,87|90,91]" open[69,93|70,74|91,92]/ close[93,110|95,109] text[110,112] attr[128,130|132,137|131,132|137,138]" open[112,139|113,127] attr[145,155|157,161|156,157|161,162]" open[139,164|140,144|162,163]/ close[164,181|166,180] text[181,183] attr[189,194|196,197|195,196|197,198]" attr[199,205|207,208|206,207|208,209]" attr[210,214|216,227|215,216|227,228]" open[183,230|184,188|228,229]/ text[230,231] close[231,237|233,236] text[237,238] end=238
```

## parses: tree

```
Document[0,238]
  childNodes: Element[0,237] name="svg" name[1,4] content[40,231] startTag[0,40] endTag[231,237]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,110] name="linearGradient" name[43,57] content[69,93] startTag[42,69] endTag[93,110]
      attributes: Attribute[58,68] name="id" value="paint" name[58,60] value[62,67]
      childNodes: Element[69,93] name="stop" selfClosing name[70,74] content[93,93] startTag[69,93]
        attributes: Attribute[75,91] name="stop-color" value="red" name[75,85] value[87,90]
    childNodes[2]: Text[110,112] value="\n\t"
    childNodes[3]: Element[112,181] name="linearGradient" name[113,127] content[139,164] startTag[112,139] endTag[164,181]
      attributes: Attribute[128,138] name="id" value="paint" name[128,130] value[132,137]
      childNodes: Element[139,164] name="stop" selfClosing name[140,144] content[164,164] startTag[139,164]
        attributes: Attribute[145,162] name="stop-color" value="blue" name[145,155] value[157,161]
    childNodes[4]: Text[181,183] value="\n\t"
    childNodes[5]: Element[183,230] name="rect" selfClosing name[184,188] content[230,230] startTag[183,230]
      attributes[0]: Attribute[189,198] name="width" value="1" name[189,194] value[196,197]
      attributes[1]: Attribute[199,209] name="height" value="1" name[199,205] value[207,208]
      attributes[2]: Attribute[210,228] name="fill" value="url(#paint)" name[210,214] value[216,227]
    childNodes[6]: Text[230,231] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<linearGradient id="paint"><stop stop-color="red"/></linearGradient>
	<linearGradient id="paint"><stop stop-color="blue"/></linearGradient>
	<rect width="1" height="1" fill="url(#paint)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="a"><stop stop-color="red"/></linearGradient><linearGradient><stop stop-color="blue"/></linearGradient><rect width="1" height="1" fill="url(#a)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<linearGradient id="paint"><stop stop-color="red"/></linearGradient>
	<linearGradient id="paint"><stop stop-color="blue"/></linearGradient>
	<rect width="1" height="1" fill="url(#paint)"/>
</svg>

```
