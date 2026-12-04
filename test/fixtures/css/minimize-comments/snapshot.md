## tokenizes: tokens

```
comment[0,55|2,53|0,2]/* whitespace[55,56] delim[56,57] ident[57,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] ident[63,68] colon[68,69] whitespace[69,70] ident[70,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] comment[76,150|78,148|76,78]/* whitespace[150,151] delim[151,152] ident[152,155] whitespace[155,156] left-curly-bracket[156,157] whitespace[157,158] ident[158,163] colon[163,164] whitespace[164,165] ident[165,168] whitespace[168,169] right-curly-bracket[169,170] whitespace[170,171] comment[171,247|173,245|171,173]/* whitespace[247,248] delim[248,249] ident[249,252] whitespace[252,253] left-curly-bracket[253,254] whitespace[254,255] ident[255,260] colon[260,261] whitespace[261,262] ident[262,265] whitespace[265,266] right-curly-bracket[266,267] whitespace[267,268] comment[268,322|270,320|268,270]/* whitespace[322,323] delim[323,324] ident[324,327] whitespace[327,328] left-curly-bracket[328,329] whitespace[329,330] ident[330,335] colon[335,336] whitespace[336,337] ident[337,340] whitespace[340,341] right-curly-bracket[341,342] whitespace[342,343] comment[343,386|345,384|343,345]/* whitespace[386,387] delim[387,388] ident[388,391] whitespace[391,392] left-curly-bracket[392,393] whitespace[393,394] ident[394,399] colon[399,400] whitespace[400,401] ident[401,404] whitespace[404,405] right-curly-bracket[405,406] whitespace[406,407] end=407
```

## parses: tree

```
Stylesheet[55,407]
  rules[0]: QualifiedRule[56,75] block[61,75]
    prelude[0]: Delim[56,57] value="."
    prelude[1]: Ident[57,60] value="t01"
    prelude[2]: Whitespace[60,61] value=" "
    declarations: Declaration[63,74] name="color" name[63,68] value[70,73]
      value: Ident[70,73] value="red"
  rules[1]: QualifiedRule[151,170] block[156,170]
    prelude[0]: Delim[151,152] value="."
    prelude[1]: Ident[152,155] value="t02"
    prelude[2]: Whitespace[155,156] value=" "
    declarations: Declaration[158,169] name="color" name[158,163] value[165,168]
      value: Ident[165,168] value="red"
  rules[2]: QualifiedRule[248,267] block[253,267]
    prelude[0]: Delim[248,249] value="."
    prelude[1]: Ident[249,252] value="t03"
    prelude[2]: Whitespace[252,253] value=" "
    declarations: Declaration[255,266] name="color" name[255,260] value[262,265]
      value: Ident[262,265] value="red"
  rules[3]: QualifiedRule[323,342] block[328,342]
    prelude[0]: Delim[323,324] value="."
    prelude[1]: Ident[324,327] value="t04"
    prelude[2]: Whitespace[327,328] value=" "
    declarations: Declaration[330,341] name="color" name[330,335] value[337,340]
      value: Ident[337,340] value="red"
  rules[4]: QualifiedRule[387,406] block[392,406]
    prelude[0]: Delim[387,388] value="."
    prelude[1]: Ident[388,391] value="t05"
    prelude[2]: Whitespace[391,392] value=" "
    declarations: Declaration[394,405] name="color" name[394,399] value[401,404]
      value: Ident[401,404] value="red"
```

## prints {"mode":"minify"}: code

```
.t01{color:red}/*! a banner the pattern does not name either, so it goes with the rest */.t02{color:red}/* @license which a pattern standing in for the banner rule does not keep */.t03,.t04{color:red}/*! keep: a banner the pattern does name */.t05{color:red}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false,"comments":{"regexp":"keep:"}}: code

```
.t01,.t02,.t03{color:red}/* keep: named by the pattern, so this one survives */.t04{color:red}/*! keep: a banner the pattern does name */.t05{color:red}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/* an inert comment, which the pattern does not name */\n.t01 { color: red }\n/*! a banner the pattern does not name either, so it goes with the rest */\n.t02 { color: red }\n/* @license which a pattern standing in for the banner rule does not keep */\n.t03 { color: red }\n/* keep: named by the pattern, so this one survives */\n.t04 { color: red }\n/*! keep: a banner the pattern does name */\n.t05 { color: red }\n"],"names":[],"mappings":"AACA,+EAMA,0DAEA"}
```
