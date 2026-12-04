## tokenizes: tokens

```
comment[0,229|2,227|0,2]/* whitespace[229,230] delim[230,231] ident[231,239] comma[239,240] whitespace[240,241] delim[241,242] ident[242,251] whitespace[251,252] left-curly-bracket[252,253] whitespace[253,254] ident[254,264] colon[264,265] whitespace[265,266] number[266,267]integer whitespace[267,268] number[268,269]integer whitespace[269,270] ident[270,273] whitespace[273,274] right-curly-bracket[274,275] whitespace[275,276] delim[276,277] ident[277,285] comma[285,286] whitespace[286,287] delim[287,288] ident[288,297] whitespace[297,298] left-curly-bracket[298,299] whitespace[299,300] ident[300,310] colon[310,311] whitespace[311,312] ident[312,317] semicolon[317,318] whitespace[318,319] ident[319,324] colon[324,325] whitespace[325,326] ident[326,331] whitespace[331,332] right-curly-bracket[332,333] whitespace[333,334] delim[334,335] ident[335,344] comma[344,345] whitespace[345,346] delim[346,347] ident[347,357] whitespace[357,358] left-curly-bracket[358,359] whitespace[359,360] ident[360,370] colon[370,371] whitespace[371,372] number[372,373]integer whitespace[373,374] number[374,375]integer whitespace[375,376] ident[376,379] whitespace[379,380] right-curly-bracket[380,381] whitespace[381,382] delim[382,383] ident[383,392] comma[392,393] whitespace[393,394] delim[394,395] ident[395,405] whitespace[405,406] left-curly-bracket[406,407] whitespace[407,408] ident[408,418] colon[418,419] whitespace[419,420] ident[420,425] semicolon[425,426] whitespace[426,427] ident[427,432] colon[432,433] whitespace[433,434] ident[434,439] whitespace[439,440] right-curly-bracket[440,441] whitespace[441,442] end=442
```

## parses: tree

```
Stylesheet[229,442]
  rules[0]: QualifiedRule[230,275] block[252,275]
    prelude[0]: Delim[230,231] value="."
    prelude[1]: Ident[231,239] value="row-late"
    prelude[2]: Comma[239,240] value=","
    prelude[3]: Whitespace[240,241] value=" "
    prelude[4]: Delim[241,242] value="."
    prelude[5]: Ident[242,251] value="cell-late"
    prelude[6]: Whitespace[251,252] value=" "
    declarations: Declaration[254,274] name="box-shadow" name[254,264] value[266,273]
      value[0]: Number[266,267] value=0 integer value[266,267]
      value[1]: Whitespace[267,268] value=" "
      value[2]: Number[268,269] value=0 integer value[268,269]
      value[3]: Whitespace[269,270] value=" "
      value[4]: Ident[270,273] value="red"
  rules[1]: QualifiedRule[276,333] block[298,333]
    prelude[0]: Delim[276,277] value="."
    prelude[1]: Ident[277,285] value="row-late"
    prelude[2]: Comma[285,286] value=","
    prelude[3]: Whitespace[286,287] value=" "
    prelude[4]: Delim[287,288] value="."
    prelude[5]: Ident[288,297] value="cell-late"
    prelude[6]: Whitespace[297,298] value=" "
    declarations[0]: Declaration[300,317] name="background" name[300,310] value[312,317]
      value: Ident[312,317] value="white"
    declarations[1]: Declaration[319,332] name="color" name[319,324] value[326,331]
      value: Ident[326,331] value="black"
  rules[2]: QualifiedRule[334,381] block[358,381]
    prelude[0]: Delim[334,335] value="."
    prelude[1]: Ident[335,344] value="row-early"
    prelude[2]: Comma[344,345] value=","
    prelude[3]: Whitespace[345,346] value=" "
    prelude[4]: Delim[346,347] value="."
    prelude[5]: Ident[347,357] value="cell-early"
    prelude[6]: Whitespace[357,358] value=" "
    declarations: Declaration[360,380] name="box-shadow" name[360,370] value[372,379]
      value[0]: Number[372,373] value=0 integer value[372,373]
      value[1]: Whitespace[373,374] value=" "
      value[2]: Number[374,375] value=0 integer value[374,375]
      value[3]: Whitespace[375,376] value=" "
      value[4]: Ident[376,379] value="red"
  rules[3]: QualifiedRule[382,441] block[406,441]
    prelude[0]: Delim[382,383] value="."
    prelude[1]: Ident[383,392] value="row-early"
    prelude[2]: Comma[392,393] value=","
    prelude[3]: Whitespace[393,394] value=" "
    prelude[4]: Delim[394,395] value="."
    prelude[5]: Ident[395,405] value="cell-early"
    prelude[6]: Whitespace[405,406] value=" "
    declarations[0]: Declaration[408,425] name="background" name[408,418] value[420,425]
      value: Ident[420,425] value="white"
    declarations[1]: Declaration[427,440] name="color" name[427,432] value[434,439]
      value: Ident[434,439] value="black"
```

## prints {"mode":"minify"}: code

```
.cell-early,.cell-late,.row-early,.row-late{color:#000;background:#fff;box-shadow:0 0 red}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false}: code

```
.cell-early,.cell-late,.row-early,.row-late{color:#000;background:#fff;box-shadow:0 0 red}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/* Two pairs in a row, each one selector list over two blocks: joining both\n   leaves them sharing one block where the source had four runs. The four\n   selectors interleave under sorting, which is what makes the move visible. */\n.row-late, .cell-late { box-shadow: 0 0 red }\n.row-late, .cell-late { background: white; color: black }\n.row-early, .cell-early { box-shadow: 0 0 red }\n.row-early, .cell-early { background: white; color: black }\n"],"names":[],"mappings":"AAGA"}
```
