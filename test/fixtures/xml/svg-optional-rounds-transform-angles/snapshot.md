## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,64] attr[70,71|73,75|72,73|75,76]" attr[77,86|88,174|87,88|174,175]" open[64,176|65,69] text[176,180] close[180,187|182,186] text[187,189] attr[195,196|198,200|197,198|200,201]" attr[202,211|213,228|212,213|228,229]" open[189,230|190,194] text[230,245] close[245,252|247,251] text[252,254] attr[260,261|263,265|262,263|265,266]" attr[267,276|278,300|277,278|300,301]" open[254,302|255,259] text[302,308] close[308,315|310,314] text[315,316] close[316,322|318,321] text[322,323] end=323
```

## parses: tree

```
Document[0,323]
  childNodes: Element[0,322] name="svg" name[1,4] content[62,316] startTag[0,62] endTag[316,322]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 256 256" name[40,47] value[49,60]
    childNodes[0]: Text[62,64] value="\n\t"
    childNodes[1]: Element[64,187] name="text" name[65,69] content[176,180] startTag[64,176] endTag[180,187]
      attributes[0]: Attribute[70,76] name="y" value="96" name[70,71] value[73,75]
      attributes[1]: Attribute[77,175] name="transform" value="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)" name[77,86] value[88,174]
      childNodes: Text[176,180] value="tiny"
    childNodes[2]: Text[187,189] value="\n\t"
    childNodes[3]: Element[189,252] name="text" name[190,194] content[230,245] startTag[189,230] endTag[245,252]
      attributes[0]: Attribute[195,201] name="y" value="96" name[195,196] value[198,200]
      attributes[1]: Attribute[202,229] name="transform" value="rotate(30.4567)" name[202,211] value[213,228]
      childNodes: Text[230,245] value="kept to a place"
    childNodes[4]: Text[252,254] value="\n\t"
    childNodes[5]: Element[254,315] name="text" name[255,259] content[302,308] startTag[254,302] endTag[308,315]
      attributes[0]: Attribute[260,266] name="y" value="96" name[260,261] value[263,265]
      attributes[1]: Attribute[267,301] name="transform" value="rotate(30.04) scale(2)" name[267,276] value[278,300]
      childNodes: Text[302,308] value="scaled"
    childNodes[6]: Text[315,316] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
	<text
  y="96"
  transform="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)"
>tiny</text>
	<text y="96" transform="rotate(30.4567)">kept to a place</text>
	<text y="96" transform="rotate(30.04) scale(2)">scaled</text>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"convertSvgTransforms":true,"svgAnglePrecision":1}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><text y="96" transform="scale(1)">tiny</text><text y="96" transform="rotate(30.5)">kept to a place</text><text y="96" transform="rotate(30)scale(2)">scaled</text></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"convertSvgTransforms":true,"svgAnglePrecision":1.5}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><text y="96" transform="rotate(.01)">tiny</text><text y="96" transform="rotate(30.457)">kept to a place</text><text y="96" transform="rotate(30.04)scale(2)">scaled</text></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"convertSvgTransforms":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><text y="96" transform="rotate(.01)">tiny</text><text y="96" transform="rotate(30.457)">kept to a place</text><text y="96" transform="rotate(30.04)scale(2)">scaled</text></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
	<text y="96" transform="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)">tiny</text>
	<text y="96" transform="rotate(30.4567)">kept to a place</text>
	<text y="96" transform="rotate(30.04) scale(2)">scaled</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
	<text y="96" transform="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)">tiny</text>
	<text y="96" transform="rotate(30.4567)">kept to a place</text>
	<text y="96" transform="rotate(30.04) scale(2)">scaled</text>
</svg>

```
