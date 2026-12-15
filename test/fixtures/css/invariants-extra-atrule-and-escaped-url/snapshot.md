## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,37|30,34|34,37]number right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,43] delim[43,44] ident[44,48] colon[48,49] function[49,52|49,51] delim[52,53] ident[53,60] comma[60,61] whitespace[61,62] delim[62,63] ident[63,72] right-parenthesis[72,73] colon[73,74] function[74,78|74,77] left-square-bracket[78,79] ident[79,85] right-square-bracket[85,86] right-parenthesis[86,87] whitespace[87,88] left-curly-bracket[88,89] whitespace[89,94] ident[94,106] colon[106,107] whitespace[107,108] function[108,112|108,111] string[112,170|113,169] right-parenthesis[170,171] whitespace[171,172] number[172,173]integer semicolon[173,174] whitespace[174,179] ident[179,188] colon[188,189] whitespace[189,190] function[190,202|190,201] number[202,203]integer comma[203,204] whitespace[204,205] number[205,206]integer comma[206,207] whitespace[207,208] number[208,209]integer right-parenthesis[209,210] whitespace[210,211] function[211,217|211,216] number[217,221]number right-parenthesis[221,222] semicolon[222,223] whitespace[223,226] right-curly-bracket[226,227] whitespace[227,228] right-curly-bracket[228,229] whitespace[229,231] at-keyword[231,240|232,240] whitespace[240,241] ident[241,247] whitespace[247,248] left-curly-bracket[248,249] whitespace[249,252] ident[252,258] colon[258,259] whitespace[259,260] string[260,269|261,268] semicolon[269,270] whitespace[270,273] ident[273,281] colon[281,282] whitespace[282,283] ident[283,288] semicolon[288,289] whitespace[289,292] ident[292,305] colon[305,306] whitespace[306,307] dimension[307,311|307,308|308,311]integer semicolon[311,312] whitespace[312,313] right-curly-bracket[313,314] whitespace[314,315] end=315
```

## parses: tree

```
Stylesheet[0,315]
  rules[0]: AtRule[0,229] name="media" name[1,6] block[39,229]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,38] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,37] name="rem" value=37.5 name[34,37] value[30,34]
    prelude[6]: Whitespace[38,39] value=" "
    rules: QualifiedRule[43,227] block[88,227]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,48] value="card"
      prelude[2]: Colon[48,49] value=":"
      prelude[3]: Function[49,73] name="is" name[49,51]
        value[0]: Delim[52,53] value="."
        value[1]: Ident[53,60] value="primary"
        value[2]: Comma[60,61] value=","
        value[3]: Whitespace[61,62] value=" "
        value[4]: Delim[62,63] value="."
        value[5]: Ident[63,72] value="secondary"
      prelude[4]: Colon[73,74] value=":"
      prelude[5]: Function[74,87] name="not" name[74,77]
        value: SimpleBlock[78,86] value="["
          value: Ident[79,85] value="hidden"
      prelude[6]: Whitespace[87,88] value=" "
      declarations[0]: Declaration[94,173] name="border-image" name[94,106] value[108,173]
        value[0]: Function[108,171] name="url" name[108,111]
          value: String[112,170] value="data:image/svg+xml,%3Csvg viewBox='0 0 1 1'%3E%3C/svg%3E" value[113,169]
        value[1]: Whitespace[171,172] value=" "
        value[2]: Number[172,173] value=1 integer value[172,173]
      declarations[1]: Declaration[179,222] name="transform" name[179,188] value[190,222]
        value[0]: Function[190,210] name="translate3d" name[190,201]
          value[0]: Number[202,203] value=0 integer value[202,203]
          value[1]: Comma[203,204] value=","
          value[2]: Whitespace[204,205] value=" "
          value[3]: Number[205,206] value=0 integer value[205,206]
          value[4]: Comma[206,207] value=","
          value[5]: Whitespace[207,208] value=" "
          value[6]: Number[208,209] value=0 integer value[208,209]
        value[1]: Whitespace[210,211] value=" "
        value[2]: Function[211,222] name="scale" name[211,216]
          value: Number[217,221] value=1.25 value[217,221]
  rules[1]: AtRule[231,314] name="property" name[232,240] block[248,314]
    prelude[0]: Whitespace[240,241] value=" "
    prelude[1]: Ident[241,247] value="--spin"
    prelude[2]: Whitespace[247,248] value=" "
    declarations[0]: Declaration[252,269] name="syntax" name[252,258] value[260,269]
      value: String[260,269] value="<angle>" value[261,268]
    declarations[1]: Declaration[273,288] name="inherits" name[273,281] value[283,288]
      value: Ident[283,288] value="false"
    declarations[2]: Declaration[292,311] name="initial-value" name[292,305] value[307,311]
      value: Dimension[307,311] name="deg" value=0 integer name[308,311] value[307,308]
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 37.5rem) {
  .card:is(.primary, .secondary):not([hidden]) {
    border-image: url(
        "data:image/svg+xml,%3Csvg viewBox='0 0 1 1'%3E%3C/svg%3E"
      )
      1;
    transform: translate3d(0, 0, 0) scale(1.25);
  }
}

@property --spin {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

```

## prints {"mode":"minify"}: code

```
@media screen and (width>=37.5rem){.card:is(.primary,.secondary):not([hidden]){border-image:url("data:image/svg+xml,<svg viewBox='0 0 1 1'></svg>")1;transform:translateZ(0)scale(1.25)}}@property --spin{syntax:"<angle>";inherits:false;initial-value:0deg}
```

## prints {"mode":"copy"}: code

```
@media screen and (min-width: 37.5rem) {
  .card:is(.primary, .secondary):not([hidden]) {
    border-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 1 1'%3E%3C/svg%3E") 1;
    transform: translate3d(0, 0, 0) scale(1.25);
  }
}

@property --spin {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

```
