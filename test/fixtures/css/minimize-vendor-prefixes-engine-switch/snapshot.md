## tokenizes: tokens

```
comment[0,140|2,138|0,2]/* whitespace[140,142] comment[142,218|144,216|142,144]/* whitespace[218,219] delim[219,220] ident[220,223] whitespace[223,224] left-curly-bracket[224,225] whitespace[225,226] ident[226,233] colon[233,234] whitespace[234,235] ident[235,239] semicolon[239,240] whitespace[240,241] ident[241,250] colon[250,251] whitespace[251,252] number[252,253]integer semicolon[253,254] whitespace[254,255] ident[255,265] colon[265,266] whitespace[266,267] ident[267,273] whitespace[273,274] right-curly-bracket[274,275] whitespace[275,276] comment[276,355|278,353|276,278]/* whitespace[355,356] delim[356,357] ident[357,360] whitespace[360,361] left-curly-bracket[361,362] whitespace[362,363] ident[363,373] colon[373,374] whitespace[374,375] ident[375,382] whitespace[382,383] dimension[383,385|383,384|384,385]integer whitespace[385,386] right-curly-bracket[386,387] whitespace[387,388] comment[388,454|390,452|388,390]/* whitespace[454,455] delim[455,456] ident[456,459] whitespace[459,460] left-curly-bracket[460,461] whitespace[461,462] ident[462,474] colon[474,475] whitespace[475,476] dimension[476,480|476,478|478,480]integer semicolon[480,481] whitespace[481,482] ident[482,492] colon[492,493] whitespace[493,494] ident[494,498] whitespace[498,499] right-curly-bracket[499,500] whitespace[500,501] end=501
```

## parses: tree

```
Stylesheet[140,501]
  rules[0]: QualifiedRule[219,275] block[224,275]
    prelude[0]: Delim[219,220] value="."
    prelude[1]: Ident[220,223] value="t01"
    prelude[2]: Whitespace[223,224] value=" "
    declarations[0]: Declaration[226,239] name="display" name[226,233] value[235,239]
      value: Ident[235,239] value="flex"
    declarations[1]: Declaration[241,253] name="flex-grow" name[241,250] value[252,253]
      value: Number[252,253] value=2 integer value[252,253]
    declarations[2]: Declaration[255,274] name="align-self" name[255,265] value[267,273]
      value: Ident[267,273] value="center"
  rules[1]: QualifiedRule[356,387] block[361,387]
    prelude[0]: Delim[356,357] value="."
    prelude[1]: Ident[357,360] value="t02"
    prelude[2]: Whitespace[360,361] value=" "
    declarations: Declaration[363,386] name="transition" name[363,373] value[375,385]
      value[0]: Ident[375,382] value="opacity"
      value[1]: Whitespace[382,383] value=" "
      value[2]: Dimension[383,385] name="s" value=1 integer name[384,385] value[383,384]
  rules[2]: QualifiedRule[455,500] block[460,500]
    prelude[0]: Delim[455,456] value="."
    prelude[1]: Ident[456,459] value="t03"
    prelude[2]: Whitespace[459,460] value=" "
    declarations[0]: Declaration[462,480] name="column-width" name[462,474] value[476,480]
      value: Dimension[476,480] name="em" value=12 integer name[478,480] value[476,478]
    declarations[1]: Declaration[482,499] name="appearance" name[482,492] value[494,498]
      value: Ident[494,498] value="none"
```

## prints {"mode":"beautify"}: code

```
/* Opera 15 is Chromium 28: from there its version line reads what Blink reads,
   whatever its own Presto releases understood before it. */

/*! Chromium still needed the flexbox prefix at 28, so this line does too */
.t01 {
  display: flex;
  flex-grow: 2;
  align-self: center;
}
/*! and at 28 it no longer needed the transition one, which Presto 12.1 read */
.t02 {
  transition: opacity 1s;
}
/*! a window that outlives the switch by years keeps the prefix */
.t03 {
  column-width: 12em;
  appearance: none;
}

```

## prints {"mode":"minify"}: code

```
/*! Chromium still needed the flexbox prefix at 28, so this line does too */.t01{flex-grow:2;align-self:center;display:flex}/*! and at 28 it no longer needed the transition one, which Presto 12.1 read */.t02{transition:opacity 1s}/*! a window that outlives the switch by years keeps the prefix */.t03{column-width:12em;appearance:none}
```

## prints {"mode":"minify","environment":{"browsers":["opera 15"]}}: code

```
/*! Chromium still needed the flexbox prefix at 28, so this line does too */.t01{-webkit-flex-grow:2;flex-grow:2;-webkit-align-self:center;align-self:center;display:-webkit-flex;display:flex}/*! and at 28 it no longer needed the transition one, which Presto 12.1 read */.t02{transition:opacity 1s}/*! a window that outlives the switch by years keeps the prefix */.t03{-webkit-column-width:12em;column-width:12em;-webkit-appearance:none;appearance:none}
```

## prints {"mode":"copy"}: code

```
/* Opera 15 is Chromium 28: from there its version line reads what Blink reads,
   whatever its own Presto releases understood before it. */

/*! Chromium still needed the flexbox prefix at 28, so this line does too */
.t01 { display: flex; flex-grow: 2; align-self: center }
/*! and at 28 it no longer needed the transition one, which Presto 12.1 read */
.t02 { transition: opacity 1s }
/*! a window that outlives the switch by years keeps the prefix */
.t03 { column-width: 12em; appearance: none }

```
