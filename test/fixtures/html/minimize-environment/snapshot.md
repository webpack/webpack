## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,40] open[40,47|41,46] text[47,670] close[670,678|672,677] text[678,679] close[679,686|681,685] text[686,687] open[687,693|688,692] text[693,694] attr[697,702|704,727|703,704|727,728]" open[694,729|695,696] text[729,759] close[759,763|761,762] text[763,764] attr[767,772|774,818|773,774|818,819]" open[764,820|765,766] text[820,837] close[837,841|839,840] text[841,842] attr[845,850|852,891|851,852|891,892]" open[842,893|843,844] text[893,914] close[914,918|916,917] text[918,919] close[919,926|921,925] text[926,927] close[927,934|929,933] text[934,935] end=935
```

## parses: tree

```
Document[0,935]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,935] name="html" name[17,21] content[32,935] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,679] name="head" name[34,38] content[39,679] startTag[33,39]
      childNodes[0]: Text[39,40] value="\n"
      childNodes[1]: Element[40,678] name="style" name[41,46] content[47,670] startTag[40,47] endTag[670,678]
        childNodes: Text[47,670] value="\n\t/* the keyword stays a keyword */\n\t.t01 { background-color: rgba(0, 0, 0, 0) }\n\t/* the four longhands stay longhands: `inset` is CSS Position 3 */\n\t.t02 { top: 1px; right: 2px; bottom: 1px; left: 2px }\n\t/* the media feature keeps the `min-` spelling */\n\t@media (min-width: 1200px) { .t03 { color: red } }\n\t/* the pair stays two longhands: `place-items` is CSS Box Alignment 3 */\n\t.t05 { align-items: center; justify-items: end }\n\t/* rounding is not gated, so it still applies; the length keeps its unit\n\t   because that rewrite is off for every target, not only a gated one */\n\t.t04 { width: 16px; height: 33.33333333% }\n"
      childNodes[2]: Text[678,679] value="\n"
    childNodes[1]: Text[686,687] value="\n"
    childNodes[2]: Element[687,935] name="body" name[688,692] content[693,935] startTag[687,693]
      childNodes[0]: Text[693,694] value="\n"
      childNodes[1]: Element[694,763] name="p" name[695,696] content[729,759] startTag[694,729] endTag[759,763]
        attributes: Attribute[697,728] name="style" value="color: rgba(0, 0, 0, 0)" name[697,702] value[704,727]
        childNodes: Text[729,759] value="a style attribute is gated too"
      childNodes[2]: Text[763,764] value="\n"
      childNodes[3]: Element[764,841] name="p" name[765,766] content[820,837] startTag[764,820] endTag[837,841]
        attributes: Attribute[767,819] name="style" value="top: 1px; right: 2px; bottom: 1px; left: 2px" name[767,772] value[774,818]
        childNodes: Text[820,837] value="...for every gate"
      childNodes[4]: Text[841,842] value="\n"
      childNodes[5]: Element[842,918] name="p" name[843,844] content[893,914] startTag[842,893] endTag[914,918]
        attributes: Attribute[845,892] name="style" value="align-items: center; justify-items: end" name[845,850] value[852,891]
        childNodes: Text[893,914] value="...including this one"
      childNodes[6]: Text[918,935] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
<style>
	/* the keyword stays a keyword */
	.t01 { background-color: rgba(0, 0, 0, 0) }
	/* the four longhands stay longhands: `inset` is CSS Position 3 */
	.t02 { top: 1px; right: 2px; bottom: 1px; left: 2px }
	/* the media feature keeps the `min-` spelling */
	@media (min-width: 1200px) { .t03 { color: red } }
	/* the pair stays two longhands: `place-items` is CSS Box Alignment 3 */
	.t05 { align-items: center; justify-items: end }
	/* rounding is not gated, so it still applies; the length keeps its unit
	   because that rewrite is off for every target, not only a gated one */
	.t04 { width: 16px; height: 33.33333333% }
</style>
</head>
<body>
<p style="color: rgba(0, 0, 0, 0)">a style attribute is gated too</p>
<p style="top: 1px; right: 2px; bottom: 1px; left: 2px">...for every gate</p>
<p style="align-items: center; justify-items: end">...including this one</p>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><style>
	/* the keyword stays a keyword */
	.t01 { background-color: rgba(0, 0, 0, 0) }
	/* the four longhands stay longhands: `inset` is CSS Position 3 */
	.t02 { top: 1px; right: 2px; bottom: 1px; left: 2px }
	/* the media feature keeps the `min-` spelling */
	@media (min-width: 1200px) { .t03 { color: red } }
	/* the pair stays two longhands: `place-items` is CSS Box Alignment 3 */
	.t05 { align-items: center; justify-items: end }
	/* rounding is not gated, so it still applies; the length keeps its unit
	   because that rewrite is off for every target, not only a gated one */
	.t04 { width: 16px; height: 33.33333333% }
</style></head><body>
<p style="color: rgba(0, 0, 0, 0)">a style attribute is gated too</p>
<p style="top: 1px; right: 2px; bottom: 1px; left: 2px">...for every gate</p>
<p style="align-items: center; justify-items: end">...including this one</p>


</body></html>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 50"]}}}}: code

```
<!doctype html><html lang=en><head><style>.t01{background-color:transparent}.t02{top:1px;right:2px;bottom:1px;left:2px}@media (min-width:1200px){.t03{color:red}}.t05{align-items:center;justify-items:end}.t04{width:16px;height:33.3333333%}</style></head><body>
<p style=color:transparent>a style attribute is gated too</p>
<p style=top:1px;right:2px;bottom:1px;left:2px>...for every gate</p>
<p style=align-items:center;justify-items:end>...including this one</p>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
<style>
	/* the keyword stays a keyword */
	.t01 { background-color: rgba(0, 0, 0, 0) }
	/* the four longhands stay longhands: `inset` is CSS Position 3 */
	.t02 { top: 1px; right: 2px; bottom: 1px; left: 2px }
	/* the media feature keeps the `min-` spelling */
	@media (min-width: 1200px) { .t03 { color: red } }
	/* the pair stays two longhands: `place-items` is CSS Box Alignment 3 */
	.t05 { align-items: center; justify-items: end }
	/* rounding is not gated, so it still applies; the length keeps its unit
	   because that rewrite is off for every target, not only a gated one */
	.t04 { width: 16px; height: 33.33333333% }
</style>
</head>
<body>
<p style="color: rgba(0, 0, 0, 0)">a style attribute is gated too</p>
<p style="top: 1px; right: 2px; bottom: 1px; left: 2px">...for every gate</p>
<p style="align-items: center; justify-items: end">...including this one</p>
</body>
</html>

```
