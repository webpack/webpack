## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,14|10,13] ident[14,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer whitespace[36,37] dimension[37,41|37,39|39,41]integer whitespace[41,42] dimension[42,46|42,44|44,46]integer right-parenthesis[46,47] whitespace[47,48] left-curly-bracket[48,49] right-curly-bracket[49,50] whitespace[50,51] at-keyword[51,60|52,60] whitespace[60,61] function[61,65|61,64] left-parenthesis[65,66] ident[66,81] colon[81,82] ident[82,89] right-parenthesis[89,90] function[90,93|90,92] ident[93,113] colon[113,114] ident[114,121] right-parenthesis[121,122] right-parenthesis[122,123] whitespace[123,124] left-curly-bracket[124,125] right-curly-bracket[125,126] whitespace[126,127] at-keyword[127,136|128,136] whitespace[136,137] function[137,141|137,140] function[141,145|141,144] ident[145,152] colon[152,153] ident[153,157] right-parenthesis[157,158] right-parenthesis[158,159] whitespace[159,160] left-curly-bracket[160,161] right-curly-bracket[161,162] whitespace[162,163] at-keyword[163,172|164,172] whitespace[172,173] left-parenthesis[173,174] ident[174,179] colon[179,180] ident[180,185] right-parenthesis[185,186] whitespace[186,187] left-curly-bracket[187,188] right-curly-bracket[188,189] whitespace[189,190] at-keyword[190,199|191,199] whitespace[199,200] left-parenthesis[200,201] ident[201,206] colon[206,207] string[207,214|208,213] right-parenthesis[214,215] whitespace[215,216] left-curly-bracket[216,217] right-curly-bracket[217,218] whitespace[218,219] at-keyword[219,228|220,228] whitespace[228,229] function[229,238|229,237] delim[238,239] ident[239,240] comma[240,241] delim[241,242] ident[242,243] right-parenthesis[243,244] whitespace[244,245] left-curly-bracket[245,246] right-curly-bracket[246,247] whitespace[247,248] at-keyword[248,257|249,257] whitespace[257,258] function[258,267|258,266] delim[267,268] ident[268,298] whitespace[298,299] delim[299,300] ident[300,330] comma[330,331] delim[331,332] ident[332,337] right-parenthesis[337,338] whitespace[338,339] left-curly-bracket[339,340] right-curly-bracket[340,341] whitespace[341,342] at-keyword[342,351|343,351] whitespace[351,352] function[352,361|352,360] colon[361,362] function[362,366|362,365] delim[366,367] ident[367,368] comma[368,369] delim[369,370] ident[370,371] right-parenthesis[371,372] comma[372,373] delim[373,374] ident[374,375] right-parenthesis[375,376] whitespace[376,377] left-curly-bracket[377,378] right-curly-bracket[378,379] whitespace[379,380] at-keyword[380,389|381,389] whitespace[389,390] left-parenthesis[390,391] ident[391,396] colon[396,397] comment[397,408|399,406|397,399]/* function[408,412|408,411] whitespace[412,413] ident[413,416] whitespace[416,417] comma[417,418] whitespace[418,419] ident[419,422] whitespace[422,423] right-parenthesis[423,424] whitespace[424,425] comment[425,435|427,433|425,427]/* right-parenthesis[435,436] whitespace[436,437] left-curly-bracket[437,438] right-curly-bracket[438,439] whitespace[439,440] end=440
```

## parses: tree

```
Stylesheet[0,440]
  rules[0]: AtRule[0,50] name="supports" name[1,9] block[48,50]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,47] name="not" name[10,13]
      value[0]: Ident[14,30] value="transform-origin"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Dimension[32,36] name="em" value=10 integer name[34,36] value[32,34]
      value[4]: Whitespace[36,37] value=" "
      value[5]: Dimension[37,41] name="em" value=10 integer name[39,41] value[37,39]
      value[6]: Whitespace[41,42] value=" "
      value[7]: Dimension[42,46] name="em" value=10 integer name[44,46] value[42,44]
    prelude[2]: Whitespace[47,48] value=" "
  rules[1]: AtRule[51,126] name="supports" name[52,60] block[124,126]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Function[61,123] name="not" name[61,64]
      value[0]: SimpleBlock[65,90] value="("
        value[0]: Ident[66,81] value="text-align-last"
        value[1]: Colon[81,82] value=":"
        value[2]: Ident[82,89] value="justify"
      value[1]: Function[90,122] name="or" name[90,92]
        value[0]: Ident[93,113] value="-moz-text-align-last"
        value[1]: Colon[113,114] value=":"
        value[2]: Ident[114,121] value="justify"
    prelude[2]: Whitespace[123,124] value=" "
  rules[2]: AtRule[127,162] name="supports" name[128,136] block[160,162]
    prelude[0]: Whitespace[136,137] value=" "
    prelude[1]: Function[137,159] name="not" name[137,140]
      value: Function[141,158] name="not" name[141,144]
        value[0]: Ident[145,152] value="display"
        value[1]: Colon[152,153] value=":"
        value[2]: Ident[153,157] value="grid"
    prelude[2]: Whitespace[159,160] value=" "
  rules[3]: AtRule[163,189] name="supports" name[164,172] block[187,189]
    prelude[0]: Whitespace[172,173] value=" "
    prelude[1]: SimpleBlock[173,186] value="("
      value[0]: Ident[174,179] value="--foo"
      value[1]: Colon[179,180] value=":"
      value[2]: Ident[180,185] value="green"
    prelude[2]: Whitespace[186,187] value=" "
  rules[4]: AtRule[190,218] name="supports" name[191,199] block[216,218]
    prelude[0]: Whitespace[199,200] value=" "
    prelude[1]: SimpleBlock[200,215] value="("
      value[0]: Ident[201,206] value="--foo"
      value[1]: Colon[206,207] value=":"
      value[2]: String[207,214] value="a:b,c" value[208,213]
    prelude[2]: Whitespace[215,216] value=" "
  rules[5]: AtRule[219,247] name="supports" name[220,228] block[245,247]
    prelude[0]: Whitespace[228,229] value=" "
    prelude[1]: Function[229,244] name="selector" name[229,237]
      value[0]: Delim[238,239] value="."
      value[1]: Ident[239,240] value="a"
      value[2]: Comma[240,241] value=","
      value[3]: Delim[241,242] value="."
      value[4]: Ident[242,243] value="b"
    prelude[2]: Whitespace[244,245] value=" "
  rules[6]: AtRule[248,341] name="supports" name[249,257] block[339,341]
    prelude[0]: Whitespace[257,258] value=" "
    prelude[1]: Function[258,338] name="selector" name[258,266]
      value[0]: Delim[267,268] value="."
      value[1]: Ident[268,298] value="very-long-descendant-component"
      value[2]: Whitespace[298,299] value=" "
      value[3]: Delim[299,300] value="."
      value[4]: Ident[300,330] value="very-long-descendant-component"
      value[5]: Comma[330,331] value=","
      value[6]: Delim[331,332] value="."
      value[7]: Ident[332,337] value="other"
    prelude[2]: Whitespace[338,339] value=" "
  rules[7]: AtRule[342,379] name="supports" name[343,351] block[377,379]
    prelude[0]: Whitespace[351,352] value=" "
    prelude[1]: Function[352,376] name="selector" name[352,360]
      value[0]: Colon[361,362] value=":"
      value[1]: Function[362,372] name="not" name[362,365]
        value[0]: Delim[366,367] value="."
        value[1]: Ident[367,368] value="a"
        value[2]: Comma[368,369] value=","
        value[3]: Delim[369,370] value="."
        value[4]: Ident[370,371] value="b"
      value[2]: Comma[372,373] value=","
      value[3]: Delim[373,374] value="."
      value[4]: Ident[374,375] value="c"
    prelude[2]: Whitespace[376,377] value=" "
  rules[8]: AtRule[380,439] name="supports" name[381,389] block[437,439]
    prelude[0]: Whitespace[389,390] value=" "
    prelude[1]: SimpleBlock[390,436] value="("
      value[0]: Ident[391,396] value="--foo"
      value[1]: Colon[396,397] value=":"
      value[2]: Function[408,424] name="var" name[408,411]
        value[0]: Whitespace[412,413] value=" "
        value[1]: Ident[413,416] value="--x"
        value[2]: Whitespace[416,417] value=" "
        value[3]: Comma[417,418] value=","
        value[4]: Whitespace[418,419] value=" "
        value[5]: Ident[419,422] value="red"
        value[6]: Whitespace[422,423] value=" "
      value[3]: Whitespace[424,425] value=" "
    prelude[2]: Whitespace[436,437] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports not (transform-origin: 10em 10em 10em) {
}
@supports not ((text-align-last: justify) or (-moz-text-align-last: justify)) {
}
@supports not (not (display: grid)) {
}
@supports (--foo: green) {
}
@supports (--foo: "a:b,c") {
}
@supports selector(
  .a,
  .b
) {
}
@supports selector(
  .very-long-descendant-component .very-long-descendant-component,
  .other
) {
}
@supports selector(
  :not(.a, .b),
  .c
) {
}
@supports (--foo: /* value */var(--x, red) /* tail */) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@supports not (
    transform-origin: 10em 10em 10em
) {
}
@supports not (
    (text-align-last: justify)
        or (
            -moz-text-align-last:
                justify
        )
) {
}
@supports not (not (display: grid)) {
}
@supports (--foo: green) {
}
@supports (--foo: "a:b,c") {
}
@supports selector(
    .a,
    .b
) {
}
@supports selector(
    .very-long-descendant-component
        .very-long-descendant-component,
    .other
) {
}
@supports selector(
    :not(.a, .b),
    .c
) {
}
@supports (
    --foo: /* value */var(--x, red)
        /* tail */
) {
}

```

## prints {"mode":"copy"}: code

```
@supports not(transform-origin: 10em 10em 10em) {}
@supports not((text-align-last:justify)or(-moz-text-align-last:justify)) {}
@supports not(not(display:grid)) {}
@supports (--foo:green) {}
@supports (--foo:"a:b,c") {}
@supports selector(.a,.b) {}
@supports selector(.very-long-descendant-component .very-long-descendant-component,.other) {}
@supports selector(:not(.a,.b),.c) {}
@supports (--foo:/* value */var( --x , red ) /* tail */) {}

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@supports not (
  transform-origin: 10em 10em 10em
) {
}
@supports not (
  (text-align-last: justify)
    or (-moz-text-align-last: justify)
) {
}
@supports not (not (display: grid)) {
}
@supports (--foo: green) {
}
@supports (--foo: "a:b,c") {
}
@supports selector(
  .a,
  .b
) {
}
@supports selector(
  .very-long-descendant-component
    .very-long-descendant-component,
  .other
) {
}
@supports selector(
  :not(.a, .b),
  .c
) {
}
@supports (
  --foo: /* value */var(--x, red)
    /* tail */
) {
}

```
