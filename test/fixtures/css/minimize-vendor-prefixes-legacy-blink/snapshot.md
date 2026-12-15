## tokenizes: tokens

```
comment[0,237|2,235|0,2]/* whitespace[237,239] comment[239,313|241,311|239,241]/* whitespace[313,314] delim[314,315] ident[315,318] whitespace[318,319] left-curly-bracket[319,320] whitespace[320,321] ident[321,334] colon[334,335] whitespace[335,336] ident[336,341] whitespace[341,342] right-curly-bracket[342,343] whitespace[343,344] comment[344,412|346,410|344,346]/* whitespace[412,413] delim[413,414] ident[414,417] whitespace[417,418] left-curly-bracket[418,419] whitespace[419,420] ident[420,433] colon[433,434] whitespace[434,435] ident[435,450] whitespace[450,451] right-curly-bracket[451,452] whitespace[452,453] comment[453,527|455,525|453,455]/* whitespace[527,528] delim[528,529] ident[529,532] whitespace[532,533] left-curly-bracket[533,534] whitespace[534,535] ident[535,551] colon[551,552] whitespace[552,553] ident[553,558] whitespace[558,559] right-curly-bracket[559,560] whitespace[560,561] delim[561,562] ident[562,565] whitespace[565,566] left-curly-bracket[566,567] whitespace[567,568] ident[568,584] colon[584,585] whitespace[585,586] ident[586,593] whitespace[593,594] right-curly-bracket[594,595] whitespace[595,596] comment[596,669|598,667|596,598]/* whitespace[669,670] delim[670,671] ident[671,674] whitespace[674,675] left-curly-bracket[675,676] whitespace[676,677] ident[677,689] colon[689,690] whitespace[690,691] ident[691,698] whitespace[698,699] right-curly-bracket[699,700] whitespace[700,701] delim[701,702] ident[702,705] whitespace[705,706] left-curly-bracket[706,707] whitespace[707,708] ident[708,720] colon[720,721] whitespace[721,722] ident[722,738] whitespace[738,739] right-curly-bracket[739,740] whitespace[740,741] delim[741,742] ident[742,745] whitespace[745,746] left-curly-bracket[746,747] whitespace[747,748] ident[748,760] colon[760,761] whitespace[761,762] ident[762,771] whitespace[771,772] right-curly-bracket[772,773] whitespace[773,774] end=774
```

## parses: tree

```
Stylesheet[237,774]
  rules[0]: QualifiedRule[314,343] block[319,343]
    prelude[0]: Delim[314,315] value="."
    prelude[1]: Ident[315,318] value="t01"
    prelude[2]: Whitespace[318,319] value=" "
    declarations: Declaration[321,342] name="ruby-position" name[321,334] value[336,341]
      value: Ident[336,341] value="under"
  rules[1]: QualifiedRule[413,452] block[418,452]
    prelude[0]: Delim[413,414] value="."
    prelude[1]: Ident[414,417] value="t02"
    prelude[2]: Whitespace[417,418] value=" "
    declarations: Declaration[420,451] name="ruby-position" name[420,433] value[435,450]
      value: Ident[435,450] value="inter-character"
  rules[2]: QualifiedRule[528,560] block[533,560]
    prelude[0]: Delim[528,529] value="."
    prelude[1]: Ident[529,532] value="t03"
    prelude[2]: Whitespace[532,533] value=" "
    declarations: Declaration[535,559] name="text-orientation" name[535,551] value[553,558]
      value: Ident[553,558] value="mixed"
  rules[3]: QualifiedRule[561,595] block[566,595]
    prelude[0]: Delim[561,562] value="."
    prelude[1]: Ident[562,565] value="t04"
    prelude[2]: Whitespace[565,566] value=" "
    declarations: Declaration[568,594] name="text-orientation" name[568,584] value[586,593]
      value: Ident[586,593] value="upright"
  rules[4]: QualifiedRule[670,700] block[675,700]
    prelude[0]: Delim[670,671] value="."
    prelude[1]: Ident[671,674] value="t05"
    prelude[2]: Whitespace[674,675] value=" "
    declarations: Declaration[677,699] name="unicode-bidi" name[677,689] value[691,698]
      value: Ident[691,698] value="isolate"
  rules[5]: QualifiedRule[701,740] block[706,740]
    prelude[0]: Delim[701,702] value="."
    prelude[1]: Ident[702,705] value="t06"
    prelude[2]: Whitespace[705,706] value=" "
    declarations: Declaration[708,739] name="unicode-bidi" name[708,720] value[722,738]
      value: Ident[722,738] value="isolate-override"
  rules[6]: QualifiedRule[741,773] block[746,773]
    prelude[0]: Delim[741,742] value="."
    prelude[1]: Ident[742,745] value="t07"
    prelude[2]: Whitespace[745,746] value=" "
    declarations: Declaration[748,772] name="unicode-bidi" name[748,760] value[762,771]
      value: Ident[762,771] value="plaintext"
```

## prints {"mode":"beautify"}: code

```
/* What a Chromium of the era actually reads, which is not what either compat
   dataset records: the prefixed properties keep WebKit's own keywords, and the
   bidi isolation family shipped together while BCD records only part of it. */

/*! `over` and `under` are `before` and `after` under the prefixed name */
.t01 {
  ruby-position: under;
}
/*! a value the prefixed property cannot read gets no copy at all */
.t02 {
  ruby-position: inter-character;
}
/*! `mixed` is `vertical-right`, while `upright` carries over unchanged */
.t03 {
  text-orientation: mixed;
}
.t04 {
  text-orientation: upright;
}
/*! Blink read all three of these prefixed; BCD records only `isolate` */
.t05 {
  unicode-bidi: isolate;
}
.t06 {
  unicode-bidi: isolate-override;
}
.t07 {
  unicode-bidi: plaintext;
}

```

## prints {"mode":"minify"}: code

```
/*! `over` and `under` are `before` and `after` under the prefixed name */.t01{ruby-position:under}/*! a value the prefixed property cannot read gets no copy at all */.t02{ruby-position:inter-character}/*! `mixed` is `vertical-right`, while `upright` carries over unchanged */.t03{text-orientation:mixed}.t04{text-orientation:upright}/*! Blink read all three of these prefixed; BCD records only `isolate` */.t05{unicode-bidi:isolate}.t06{unicode-bidi:isolate-override}.t07{unicode-bidi:plaintext}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 41"]}}: code

```
/*! `over` and `under` are `before` and `after` under the prefixed name */.t01{-webkit-ruby-position:after;ruby-position:under}/*! a value the prefixed property cannot read gets no copy at all */.t02{ruby-position:inter-character}/*! `mixed` is `vertical-right`, while `upright` carries over unchanged */.t03{-webkit-text-orientation:vertical-right;text-orientation:mixed}.t04{-webkit-text-orientation:upright;text-orientation:upright}/*! Blink read all three of these prefixed; BCD records only `isolate` */.t05{unicode-bidi:-webkit-isolate;unicode-bidi:isolate}.t06{unicode-bidi:-webkit-isolate-override;unicode-bidi:isolate-override}.t07{unicode-bidi:-webkit-plaintext;unicode-bidi:plaintext}
```

## prints {"mode":"copy"}: code

```
/* What a Chromium of the era actually reads, which is not what either compat
   dataset records: the prefixed properties keep WebKit's own keywords, and the
   bidi isolation family shipped together while BCD records only part of it. */

/*! `over` and `under` are `before` and `after` under the prefixed name */
.t01 { ruby-position: under }
/*! a value the prefixed property cannot read gets no copy at all */
.t02 { ruby-position: inter-character }
/*! `mixed` is `vertical-right`, while `upright` carries over unchanged */
.t03 { text-orientation: mixed }
.t04 { text-orientation: upright }
/*! Blink read all three of these prefixed; BCD records only `isolate` */
.t05 { unicode-bidi: isolate }
.t06 { unicode-bidi: isolate-override }
.t07 { unicode-bidi: plaintext }

```
