## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,53|55,100|54,55|100,101]" open[41,103|42,43|101,102]/ text[103,104] attr[107,116|118,182|117,118|182,183]" open[104,185|105,106|183,184]/ text[185,186] attr[189,198|200,239|199,200|239,240]" open[186,242|187,188|240,241]/ text[242,243] attr[246,255|257,303|256,257|303,304]" open[243,306|244,245|304,305]/ text[306,307] attr[310,319|321,371|320,321|371,372]" open[307,374|308,309|372,373]/ text[374,375] attr[378,387|389,408|388,389|408,409]" open[375,411|376,377|409,410]/ text[411,412] close[412,418|414,417] text[418,419] end=419
```

## parses: tree

```
Document[0,419]
  childNodes: Element[0,418] name="svg" name[1,4] content[40,412] startTag[0,40] endTag[412,418]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,103] name="g" selfClosing name[42,43] content[103,103] startTag[41,103]
      attributes: Attribute[44,101] name="transform" value="translate(10 20) rotate(45) translate(-10-20)" name[44,53] value[55,100]
    childNodes[2]: Text[103,104] value="\n"
    childNodes[3]: Element[104,185] name="g" selfClosing name[105,106] content[185,185] startTag[104,185]
      attributes: Attribute[107,183] name="transform" value="scale(2) translate(10 20) rotate(45) translate(-10 -20) scale(3)" name[107,116] value[118,182]
    childNodes[4]: Text[185,186] value="\n"
    childNodes[5]: Element[186,242] name="g" selfClosing name[187,188] content[242,242] startTag[186,242]
      attributes: Attribute[189,240] name="transform" value="translate(10) rotate(45) translate(-10)" name[189,198] value[200,239]
    childNodes[6]: Text[242,243] value="\n"
    childNodes[7]: Element[243,306] name="g" selfClosing name[244,245] content[306,306] startTag[243,306]
      attributes: Attribute[246,304] name="transform" value="translate(10 20) rotate(45) translate(-10 -21)" name[246,255] value[257,303]
    childNodes[8]: Text[306,307] value="\n"
    childNodes[9]: Element[307,374] name="g" selfClosing name[308,309] content[374,374] startTag[307,374]
      attributes: Attribute[310,372] name="transform" value="translate(10 20) rotate(45 1 1) translate(-10 -20)" name[310,319] value[321,371]
    childNodes[10]: Text[374,375] value="\n"
    childNodes[11]: Element[375,411] name="g" selfClosing name[376,377] content[411,411] startTag[375,411]
      attributes: Attribute[378,409] name="transform" value="matrix(1 0 0 1-5-6)" name[378,387] value[389,408]
    childNodes[12]: Text[411,412] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="translate(10 20) rotate(45) translate(-10-20)"/>
<g
  transform="scale(2) translate(10 20) rotate(45) translate(-10 -20) scale(3)"
/>
<g transform="translate(10) rotate(45) translate(-10)"/>
<g transform="translate(10 20) rotate(45) translate(-10 -21)"/>
<g transform="translate(10 20) rotate(45 1 1) translate(-10 -20)"/>
<g transform="matrix(1 0 0 1-5-6)"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="rotate(45 10 20)"/>
<g transform="scale(2) rotate(45 10 20) scale(3)"/>
<g transform="rotate(45 10 0)"/>
<g transform="translate(10 20) rotate(45) translate(-10 -21)"/>
<g transform="translate(10 20) rotate(45 1 1) translate(-10 -20)"/>
<g transform="translate(-5 -6)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="translate(10 20) rotate(45) translate(-10-20)"/>
<g transform="scale(2) translate(10 20) rotate(45) translate(-10 -20) scale(3)"/>
<g transform="translate(10) rotate(45) translate(-10)"/>
<g transform="translate(10 20) rotate(45) translate(-10 -21)"/>
<g transform="translate(10 20) rotate(45 1 1) translate(-10 -20)"/>
<g transform="matrix(1 0 0 1-5-6)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="translate(10 20) rotate(45) translate(-10-20)"/>
<g transform="scale(2) translate(10 20) rotate(45) translate(-10 -20) scale(3)"/>
<g transform="translate(10) rotate(45) translate(-10)"/>
<g transform="translate(10 20) rotate(45) translate(-10 -21)"/>
<g transform="translate(10 20) rotate(45 1 1) translate(-10 -20)"/>
<g transform="matrix(1 0 0 1-5-6)"/>
</svg>

```
