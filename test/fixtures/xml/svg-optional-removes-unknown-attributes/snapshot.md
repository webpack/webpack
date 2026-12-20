## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,75|51,52|75,76]" attr[77,81|83,86|82,83|86,87]" attr[88,97|99,102|98,99|102,103]" attr[104,113|115,116|114,115|116,117]" attr[118,122|124,127|123,124|127,128]" attr[129,139|141,145|140,141|145,146]" open[0,147|1,4] text[147,149] attr[155,160|162,163|161,162|163,164]" attr[165,171|173,174|172,173|174,175]" attr[176,180|182,185|181,182|185,186]" attr[187,192|194,195|193,194|195,196]" attr[197,209|211,212|210,211|212,213]" attr[214,227|229,247|228,229|247,248]" open[149,250|150,154|248,249]/ text[250,252] attr[261,268|270,271|269,270|271,272]" open[252,274|253,260|272,273]/ text[274,276] attr[285,298|300,301|299,300|301,302]" attr[303,307|309,310|308,309|310,311]" attr[312,314|316,317|315,316|317,318]" attr[319,322|324,326|323,324|326,327]" attr[328,332|334,340|333,334|340,341]" attr[342,350|352,353|351,352|353,354]" open[276,356|277,284|354,355]/ text[356,358] attr[373,378|380,381|379,380|381,382]" attr[383,389|391,392|390,391|392,393]" open[358,394|359,372] attr[399,404|406,434|405,406|434,435]" attr[436,443|445,446|444,445|446,447]" open[394,448|395,398] text[448,452] close[452,458|454,457] close[458,474|460,473] text[474,475] close[475,481|477,480] text[481,482] end=482
```

## parses: tree

```
Document[0,482]
  childNodes: Element[0,481] name="svg" name[1,4] content[147,475] startTag[0,147] endTag[475,481]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,76] name="xmlns:test" value="http://example.com/test" name[40,50] value[52,75]
    attributes[2]: Attribute[77,87] name="attr" value="val" name[77,81] value[83,86]
    attributes[3]: Attribute[88,103] name="test:attr" value="val" name[88,97] value[99,102]
    attributes[4]: Attribute[104,117] name="data-kept" value="1" name[104,113] value[115,116]
    attributes[5]: Attribute[118,128] name="role" value="img" name[118,122] value[124,127]
    attributes[6]: Attribute[129,146] name="aria-label" value="Kept" name[129,139] value[141,145]
    childNodes[0]: Text[147,149] value="\n\t"
    childNodes[1]: Element[149,250] name="rect" selfClosing name[150,154] content[250,250] startTag[149,250]
      attributes[0]: Attribute[155,164] name="width" value="1" name[155,160] value[162,163]
      attributes[1]: Attribute[165,175] name="height" value="1" name[165,171] value[173,174]
      attributes[2]: Attribute[176,186] name="fill" value="red" name[176,180] value[182,185]
      attributes[3]: Attribute[187,196] name="bogus" value="1" name[187,192] value[194,195]
      attributes[4]: Attribute[197,213] name="stroke-width" value="2" name[197,209] value[211,212]
      attributes[5]: Attribute[214,248] name="vector-effect" value="non-scaling-stroke" name[214,227] value[229,247]
    childNodes[2]: Text[250,252] value="\n\t"
    childNodes[3]: Element[252,274] name="unknown" selfClosing name[253,260] content[274,274] startTag[252,274]
      attributes: Attribute[261,272] name="made-up" value="1" name[261,268] value[270,271]
    childNodes[4]: Text[274,276] value="\n\t"
    childNodes[5]: Element[276,356] name="animate" selfClosing name[277,284] content[356,356] startTag[276,356]
      attributes[0]: Attribute[285,302] name="attributeName" value="x" name[285,298] value[300,301]
      attributes[1]: Attribute[303,311] name="from" value="0" name[303,307] value[309,310]
      attributes[2]: Attribute[312,318] name="to" value="1" name[312,314] value[316,317]
      attributes[3]: Attribute[319,327] name="dur" value="1s" name[319,322] value[324,326]
      attributes[4]: Attribute[328,341] name="fill" value="freeze" name[328,332] value[334,340]
      attributes[5]: Attribute[342,354] name="whatever" value="1" name[342,350] value[352,353]
    childNodes[6]: Text[356,358] value="\n\t"
    childNodes[7]: Element[358,474] name="foreignObject" name[359,372] content[394,458] startTag[358,394] endTag[458,474]
      attributes[0]: Attribute[373,382] name="width" value="1" name[373,378] value[380,381]
      attributes[1]: Attribute[383,393] name="height" value="1" name[383,389] value[391,392]
      childNodes: Element[394,458] name="div" name[395,398] content[448,452] startTag[394,448] endTag[452,458]
        attributes[0]: Attribute[399,435] name="xmlns" value="http://www.w3.org/1999/xhtml" name[399,404] value[406,434]
        attributes[1]: Attribute[436,447] name="made-up" value="1" name[436,443] value[445,446]
        childNodes: Text[448,452] value="kept"
    childNodes[8]: Text[474,475] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test"
  attr="val" test:attr="val" data-kept="1" role="img" aria-label="Kept"
>
	<rect
  width="1" height="1" fill="red" bogus="1" stroke-width="2"
  vector-effect="non-scaling-stroke"
/>
	<unknown made-up="1"/>
	<animate attributeName="x" from="0" to="1" dur="1s" fill="freeze" whatever="1"/>
	<foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml" made-up="1">kept</div></foreignObject>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeUnknownSvgAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test" test:attr="val" data-kept="1" role="img" aria-label="Kept"><rect width="1" height="1" fill="red" stroke-width="2" vector-effect="non-scaling-stroke"/><unknown made-up="1"/><animate attributeName="x" from="0" to="1" dur="1s" fill="freeze"/><foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml" made-up="1">kept</div></foreignObject></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeUnknownSvgAttributes":"unsafe"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test" test:attr="val" data-kept="1" aria-label="Kept"><rect width="1" height="1" fill="red" stroke-width="2" vector-effect="non-scaling-stroke"/><unknown made-up="1"/><animate attributeName="x" from="0" to="1" dur="1s" fill="freeze"/><foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml" made-up="1">kept</div></foreignObject></svg>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test" attr="val" test:attr="val" data-kept="1" role="img" aria-label="Kept"><rect width="1" height="1" fill="red" bogus="1" stroke-width="2" vector-effect="non-scaling-stroke"/><unknown made-up="1"/><animate attributeName="x" from="0" to="1" dur="1s" fill="freeze" whatever="1"/><foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml" made-up="1">kept</div></foreignObject></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test" attr="val" test:attr="val" data-kept="1" role="img" aria-label="Kept">
	<rect width="1" height="1" fill="red" bogus="1" stroke-width="2" vector-effect="non-scaling-stroke"/>
	<unknown made-up="1"/>
	<animate attributeName="x" from="0" to="1" dur="1s" fill="freeze" whatever="1"/>
	<foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml" made-up="1">kept</div></foreignObject>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test" attr="val" test:attr="val" data-kept="1" role="img" aria-label="Kept">
	<rect width="1" height="1" fill="red" bogus="1" stroke-width="2" vector-effect="non-scaling-stroke"/>
	<unknown made-up="1"/>
	<animate attributeName="x" from="0" to="1" dur="1s" fill="freeze" whatever="1"/>
	<foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml" made-up="1">kept</div></foreignObject>
</svg>

```
