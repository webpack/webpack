## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,69|48,49|69,70]" open[0,71|1,4] text[71,73] attr[79,80|82,89|81,82|89,90]" attr[91,96|98,104|97,98|104,105]" attr[106,112|114,118|113,114|118,119]" attr[120,129|131,219|130,131|219,220]" open[73,222|74,78|220,221]/ text[222,224] attr[230,231|233,237|232,233|237,238]" attr[239,244|246,254|245,246|254,255]" attr[256,262|264,273|263,264|273,274]" attr[275,287|289,297|288,289|297,298]" open[224,300|225,229|298,299]/ text[300,302] attr[308,313|315,318|314,315|318,319]" attr[320,326|328,329|327,328|329,330]" open[302,332|303,307|330,331]/ text[332,334] attr[340,341|343,360|342,343|360,361]" attr[362,363|365,372|364,365|372,373]" open[334,374|335,339] text[374,375] close[375,382|377,381] text[382,383] close[383,389|385,388] text[389,390] end=390
```

## parses: tree

```
Document[0,390]
  childNodes: Element[0,389] name="svg" name[1,4] content[71,383] startTag[0,71] endTag[383,389]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,70] name="viewBox" value="0 0 10.12345 9.99999" name[40,47] value[49,69]
    childNodes[0]: Text[71,73] value="\n\t"
    childNodes[1]: Element[73,222] name="rect" selfClosing name[74,78] content[222,222] startTag[73,222]
      attributes[0]: Attribute[79,90] name="x" value="1.23456" name[79,80] value[82,89]
      attributes[1]: Attribute[91,105] name="width" value="2.0004" name[91,96] value[98,104]
      attributes[2]: Attribute[106,119] name="height" value="1e-5" name[106,112] value[114,118]
      attributes[3]: Attribute[120,220] name="transform" value="translate(1.23456 7.00049) matrix(-.026464 -1.45383 -1.28883 .029854 1465.123456 3284.4)" name[120,129] value[131,219]
    childNodes[2]: Text[222,224] value="\n\t"
    childNodes[3]: Element[224,300] name="rect" selfClosing name[225,229] content[300,300] startTag[224,300]
      attributes[0]: Attribute[230,238] name="x" value="1e40" name[230,231] value[233,237]
      attributes[1]: Attribute[239,255] name="width" value="-0.00049" name[239,244] value[246,254]
      attributes[2]: Attribute[256,274] name="height" value="0.9999951" name[256,262] value[264,273]
      attributes[3]: Attribute[275,298] name="stroke-width" value="99.99999" name[275,287] value[289,297]
    childNodes[4]: Text[300,302] value="\n\t"
    childNodes[5]: Element[302,332] name="rect" selfClosing name[303,307] content[332,332] startTag[302,332]
      attributes[0]: Attribute[308,319] name="width" value="2e3" name[308,313] value[315,318]
      attributes[1]: Attribute[320,330] name="height" value="1" name[320,326] value[328,329]
    childNodes[6]: Text[332,334] value="\n\t"
    childNodes[7]: Element[334,382] name="text" name[335,339] content[374,375] startTag[334,374] endTag[375,382]
      attributes[0]: Attribute[340,361] name="x" value="1.23456 2.34567px" name[340,341] value[343,360]
      attributes[1]: Attribute[362,373] name="y" value="-.00001" name[362,363] value[365,372]
      childNodes: Text[374,375] value="t"
    childNodes[8]: Text[382,383] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10.12345 9.99999">
	<rect
  x="1.23456" width="2.0004" height="1e-5"
  transform="translate(1.23456 7.00049) matrix(-.026464 -1.45383 -1.28883 .029854 1465.123456 3284.4)"
/>
	<rect x="1e40" width="-0.00049" height="0.9999951" stroke-width="99.99999"/>
	<rect width="2e3" height="1"/>
	<text x="1.23456 2.34567px" y="-.00001">t</text>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":3}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10.123 10"><rect x="1.235" width="2" height="0" transform="translate(1.235 7) matrix(-.02646 -1.45383 -1.28883 .02985 1465.12346 3284.4)"/><rect x="1e40" width="0" height="1" stroke-width="100"/><rect width="2e3" height="1"/><text x="1.235 2.346" y="0">t</text></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10.12345 9.99999">
	<rect x="1.23456" width="2.0004" height="1e-5" transform="translate(1.23456 7.00049) matrix(-.026464 -1.45383 -1.28883 .029854 1465.123456 3284.4)"/>
	<rect x="1e40" width="-0.00049" height="0.9999951" stroke-width="99.99999"/>
	<rect width="2e3" height="1"/>
	<text x="1.23456 2.34567px" y="-.00001">t</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10.12345 9.99999">
	<rect x="1.23456" width="2.0004" height="1e-5" transform="translate(1.23456 7.00049) matrix(-.026464 -1.45383 -1.28883 .029854 1465.123456 3284.4)"/>
	<rect x="1e40" width="-0.00049" height="0.9999951" stroke-width="99.99999"/>
	<rect width="2e3" height="1"/>
	<text x="1.23456 2.34567px" y="-.00001">t</text>
</svg>

```
