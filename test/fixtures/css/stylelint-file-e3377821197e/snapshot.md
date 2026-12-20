## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,19] colon[19,20] ident[20,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,44] at-keyword[44,53|45,53] whitespace[53,54] ident[54,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,64] ident[64,70] colon[70,71] whitespace[71,72] string[72,81|73,80] semicolon[81,82] whitespace[82,85] ident[85,93] colon[93,94] whitespace[94,95] ident[95,100] semicolon[100,101] whitespace[101,104] ident[104,117] colon[117,118] whitespace[118,119] ident[119,122] semicolon[122,123] whitespace[123,124] right-curly-bracket[124,125] whitespace[125,127] at-keyword[127,140|128,140] whitespace[140,141] ident[141,146] whitespace[146,147] left-parenthesis[147,148] ident[148,153] whitespace[153,154] delim[154,155] whitespace[155,156] dimension[156,160|156,158|158,160]integer right-parenthesis[160,161] semicolon[161,162] whitespace[162,163] end=163
```

## parses: tree

```
Stylesheet[0,163]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[19,42] block[25,42]
    prelude[0]: Colon[19,20] value=":"
    prelude[1]: Ident[20,24] value="root"
    prelude[2]: Whitespace[24,25] value=" "
    declarations: Declaration[29,39] name="--bar" name[29,34] value[36,39]
      value: Ident[36,39] value="red"
  rules[2]: AtRule[44,125] name="property" name[45,53] block[60,125]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,59] value="--baz"
    prelude[2]: Whitespace[59,60] value=" "
    declarations[0]: Declaration[64,81] name="syntax" name[64,70] value[72,81]
      value: String[72,81] value="<color>" value[73,80]
    declarations[1]: Declaration[85,100] name="inherits" name[85,93] value[95,100]
      value: Ident[95,100] value="false"
    declarations[2]: Declaration[104,122] name="initial-value" name[104,117] value[119,122]
      value: Ident[119,122] value="red"
  rules[3]: AtRule[127,161] name="custom-media" name[128,140]
    prelude[0]: Whitespace[140,141] value=" "
    prelude[1]: Ident[141,146] value="--qux"
    prelude[2]: Whitespace[146,147] value=" "
    prelude[3]: SimpleBlock[147,161] value="("
      value[0]: Ident[148,153] value="width"
      value[1]: Whitespace[153,154] value=" "
      value[2]: Delim[154,155] value=">"
      value[3]: Whitespace[155,156] value=" "
      value[4]: Dimension[156,160] name="em" value=10 integer name[158,160] value[156,158]
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}

:root {
  --bar: red;
}

@property --baz {
  syntax: "<color>";
  inherits: false;
  initial-value: red;
}

@custom-media --qux (width > 10em);

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}:root{--bar:red}@property --baz{syntax:"<color>";inherits:false;initial-value:red}@custom-media --qux (width>10em);
```

## prints {"mode":"copy"}: code

```
@keyframes foo {}

:root {
  --bar: red;
}

@property --baz {
  syntax: "<color>";
  inherits: false;
  initial-value: red;
}

@custom-media --qux (width > 10em);

```
