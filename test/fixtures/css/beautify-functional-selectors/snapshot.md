## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] ident[7,12] colon[12,13] function[13,17|13,16] left-square-bracket[17,18] ident[18,22] delim[22,23] string[23,31|24,30] right-square-bracket[31,32] comma[32,33] left-square-bracket[33,34] ident[34,38] delim[38,39] string[39,46|40,45] right-square-bracket[46,47] comma[47,48] left-square-bracket[48,49] ident[49,53] delim[53,54] string[54,62|55,61] right-square-bracket[62,63] right-parenthesis[63,64] comma[64,65] ident[65,73] comma[73,74] ident[74,80] right-parenthesis[80,81] whitespace[81,82] left-curly-bracket[82,83] whitespace[83,84] ident[84,89] colon[89,90] ident[90,93] semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] whitespace[96,97] delim[97,98] ident[98,118] whitespace[118,119] colon[119,120] function[120,123|120,122] delim[123,124] ident[124,148] comma[148,149] delim[149,150] ident[150,175] comma[175,176] delim[176,177] ident[177,201] right-parenthesis[201,202] whitespace[202,203] delim[203,204] whitespace[204,205] delim[205,206] ident[206,211] whitespace[211,212] left-curly-bracket[212,213] whitespace[213,214] ident[214,219] colon[219,220] ident[220,224] semicolon[224,225] whitespace[225,226] right-curly-bracket[226,227] whitespace[227,228] colon[228,229] function[229,232|229,231] delim[232,233] ident[233,234] comma[234,235] delim[235,236] ident[236,237] right-parenthesis[237,238] comma[238,239] colon[239,240] function[240,244|240,243] delim[244,245] ident[245,246] comma[246,247] delim[247,248] ident[248,249] right-parenthesis[249,250] comma[250,251] colon[251,252] function[252,262|252,261] dimension[262,264|262,263|263,264]integer whitespace[264,265] delim[265,266] whitespace[266,267] number[267,268]integer whitespace[268,269] ident[269,271] whitespace[271,272] delim[272,273] ident[273,274] comma[274,275] delim[275,276] ident[276,277] right-parenthesis[277,278] whitespace[278,279] left-curly-bracket[279,280] right-curly-bracket[280,281] whitespace[281,282] delim[282,283] ident[283,289] whitespace[289,290] colon[290,291] function[291,298|291,297] delim[298,299] ident[299,323] comma[323,324] delim[324,325] ident[325,350] right-parenthesis[350,351] whitespace[351,352] colon[352,353] function[353,359|353,358] delim[359,360] ident[360,365] right-parenthesis[365,366] whitespace[366,367] left-curly-bracket[367,368] right-curly-bracket[368,369] whitespace[369,370] delim[370,371] ident[371,378] colon[378,379] function[379,386|379,385] delim[386,387] ident[387,388] comma[388,389] delim[389,390] ident[390,391] right-parenthesis[391,392] whitespace[392,393] left-curly-bracket[393,394] right-curly-bracket[394,395] whitespace[395,396] end=396
```

## parses: tree

```
Stylesheet[0,396]
  rules[0]: QualifiedRule[0,96] block[82,96]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,81] name="where" name[1,6]
      value[0]: Ident[7,12] value="input"
      value[1]: Colon[12,13] value=":"
      value[2]: Function[13,64] name="not" name[13,16]
        value[0]: SimpleBlock[17,32] value="["
          value[0]: Ident[18,22] value="type"
          value[1]: Delim[22,23] value="="
          value[2]: String[23,31] value="button" value[24,30]
        value[1]: Comma[32,33] value=","
        value[2]: SimpleBlock[33,47] value="["
          value[0]: Ident[34,38] value="type"
          value[1]: Delim[38,39] value="="
          value[2]: String[39,46] value="reset" value[40,45]
        value[3]: Comma[47,48] value=","
        value[4]: SimpleBlock[48,63] value="["
          value[0]: Ident[49,53] value="type"
          value[1]: Delim[53,54] value="="
          value[2]: String[54,62] value="submit" value[55,61]
      value[3]: Comma[64,65] value=","
      value[4]: Ident[65,73] value="textarea"
      value[5]: Comma[73,74] value=","
      value[6]: Ident[74,80] value="select"
    prelude[2]: Whitespace[81,82] value=" "
    declarations: Declaration[84,93] name="color" name[84,89] value[90,93]
      value: Ident[90,93] value="red"
  rules[1]: QualifiedRule[97,227] block[212,227]
    prelude[0]: Delim[97,98] value="."
    prelude[1]: Ident[98,118] value="long-selector-prefix"
    prelude[2]: Whitespace[118,119] value=" "
    prelude[3]: Colon[119,120] value=":"
    prelude[4]: Function[120,202] name="is" name[120,122]
      value[0]: Delim[123,124] value="."
      value[1]: Ident[124,148] value="first-long-selector-name"
      value[2]: Comma[148,149] value=","
      value[3]: Delim[149,150] value="."
      value[4]: Ident[150,175] value="second-long-selector-name"
      value[5]: Comma[175,176] value=","
      value[6]: Delim[176,177] value="."
      value[7]: Ident[177,201] value="third-long-selector-name"
    prelude[5]: Whitespace[202,203] value=" "
    prelude[6]: Delim[203,204] value=">"
    prelude[7]: Whitespace[204,205] value=" "
    prelude[8]: Delim[205,206] value="."
    prelude[9]: Ident[206,211] value="child"
    prelude[10]: Whitespace[211,212] value=" "
    declarations: Declaration[214,224] name="color" name[214,219] value[220,224]
      value: Ident[220,224] value="blue"
  rules[2]: QualifiedRule[228,281] block[279,281]
    prelude[0]: Colon[228,229] value=":"
    prelude[1]: Function[229,238] name="is" name[229,231]
      value[0]: Delim[232,233] value="."
      value[1]: Ident[233,234] value="a"
      value[2]: Comma[234,235] value=","
      value[3]: Delim[235,236] value="."
      value[4]: Ident[236,237] value="b"
    prelude[2]: Comma[238,239] value=","
    prelude[3]: Colon[239,240] value=":"
    prelude[4]: Function[240,250] name="not" name[240,243]
      value[0]: Delim[244,245] value="."
      value[1]: Ident[245,246] value="c"
      value[2]: Comma[246,247] value=","
      value[3]: Delim[247,248] value="."
      value[4]: Ident[248,249] value="d"
    prelude[5]: Comma[250,251] value=","
    prelude[6]: Colon[251,252] value=":"
    prelude[7]: Function[252,278] name="nth-child" name[252,261]
      value[0]: Dimension[262,264] name="n" value=2 integer name[263,264] value[262,263]
      value[1]: Whitespace[264,265] value=" "
      value[2]: Delim[265,266] value="+"
      value[3]: Whitespace[266,267] value=" "
      value[4]: Number[267,268] value=1 integer value[267,268]
      value[5]: Whitespace[268,269] value=" "
      value[6]: Ident[269,271] value="of"
      value[7]: Whitespace[271,272] value=" "
      value[8]: Delim[272,273] value="."
      value[9]: Ident[273,274] value="a"
      value[10]: Comma[274,275] value=","
      value[11]: Delim[275,276] value="."
      value[12]: Ident[276,277] value="b"
    prelude[8]: Whitespace[278,279] value=" "
  rules[3]: QualifiedRule[282,369] block[367,369]
    prelude[0]: Delim[282,283] value="."
    prelude[1]: Ident[283,289] value="module"
    prelude[2]: Whitespace[289,290] value=" "
    prelude[3]: Colon[290,291] value=":"
    prelude[4]: Function[291,351] name="global" name[291,297]
      value[0]: Delim[298,299] value="."
      value[1]: Ident[299,323] value="first-long-selector-name"
      value[2]: Comma[323,324] value=","
      value[3]: Delim[324,325] value="."
      value[4]: Ident[325,350] value="second-long-selector-name"
    prelude[5]: Whitespace[351,352] value=" "
    prelude[6]: Colon[352,353] value=":"
    prelude[7]: Function[353,366] name="local" name[353,358]
      value[0]: Delim[359,360] value="."
      value[1]: Ident[360,365] value="value"
    prelude[8]: Whitespace[366,367] value=" "
  rules[4]: QualifiedRule[370,395] block[393,395]
    prelude[0]: Delim[370,371] value="."
    prelude[1]: Ident[371,378] value="unknown"
    prelude[2]: Colon[378,379] value=":"
    prelude[3]: Function[379,392] name="future" name[379,385]
      value[0]: Delim[386,387] value="."
      value[1]: Ident[387,388] value="a"
      value[2]: Comma[388,389] value=","
      value[3]: Delim[389,390] value="."
      value[4]: Ident[390,391] value="b"
    prelude[4]: Whitespace[392,393] value=" "
```

## prints {"mode":"beautify"}: code

```
:where(
  input:not([type="button"], [type="reset"], [type="submit"]),
  textarea,
  select
) {
  color: red;
}
.long-selector-prefix
  :is(
    .first-long-selector-name,
    .second-long-selector-name,
    .third-long-selector-name
  )
  > .child {
  color: blue;
}
:is(.a, .b),
:not(.c, .d),
:nth-child(2n + 1 of .a,.b) {
}
.module
  :global(.first-long-selector-name, .second-long-selector-name)
  :local(.value) {
}
.unknown:future(.a,.b) {
}

```

## prints {"mode":"minify"}: code

```
:where(input:not([type=button],[type=reset],[type=submit]),textarea,select){color:red}.long-selector-prefix :is(.first-long-selector-name,.second-long-selector-name,.third-long-selector-name)>.child{color:blue}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
:where(
    input:not(
        [type="button"],
        [type="reset"],
        [type="submit"]
    ),
    textarea,
    select
) {
    color: red;
}
.long-selector-prefix
    :is(
        .first-long-selector-name,
        .second-long-selector-name,
        .third-long-selector-name
    )
    > .child {
    color: blue;
}
:is(.a, .b),
:not(.c, .d),
:nth-child(2n + 1 of .a,.b) {
}
.module
    :global(
        .first-long-selector-name,
        .second-long-selector-name
    )
    :local(.value) {
}
.unknown:future(.a,.b) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
:where(input:not([type=button],[type=reset],[type=submit]),textarea,select){color:red}.long-selector-prefix :is(.first-long-selector-name,.second-long-selector-name,.third-long-selector-name)>.child{color:blue}
```

## prints {"mode":"copy"}: code

```
:where(input:not([type="button"],[type="reset"],[type="submit"]),textarea,select) { color:red; }
.long-selector-prefix :is(.first-long-selector-name,.second-long-selector-name,.third-long-selector-name) > .child { color:blue; }
:is(.a,.b),:not(.c,.d),:nth-child(2n + 1 of .a,.b) {}
.module :global(.first-long-selector-name,.second-long-selector-name) :local(.value) {}
.unknown:future(.a,.b) {}

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
:where(
  input:not(
    [type="button"],
    [type="reset"],
    [type="submit"]
  ),
  textarea,
  select
) {
  color: red;
}
.long-selector-prefix
  :is(
    .first-long-selector-name,
    .second-long-selector-name,
    .third-long-selector-name
  )
  > .child {
  color: blue;
}
:is(.a, .b),
:not(.c, .d),
:nth-child(2n + 1 of .a,.b) {
}
.module
  :global(
    .first-long-selector-name,
    .second-long-selector-name
  )
  :local(.value) {
}
.unknown:future(.a,.b) {
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
:where(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
  color: red;
}
.long-selector-prefix :is(.first-long-selector-name, .second-long-selector-name, .third-long-selector-name) > .child {
  color: blue;
}
:is(.a, .b),
:not(.c, .d),
:nth-child(2n + 1 of .a,.b) {
}
.module :global(.first-long-selector-name, .second-long-selector-name) :local(.value) {
}
.unknown:future(.a,.b) {
}

```
