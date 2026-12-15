## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,22] right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] number[31,32]integer right-parenthesis[32,33] semicolon[33,34] at-keyword[34,47|35,47] whitespace[47,48] ident[48,51] whitespace[51,52] left-parenthesis[52,53] ident[53,56] right-parenthesis[56,57] whitespace[57,58] ident[58,61] whitespace[61,62] left-parenthesis[62,63] ident[63,64] colon[64,65] number[65,66]integer right-parenthesis[66,67] semicolon[67,68] at-keyword[68,81|69,81] whitespace[81,82] ident[82,85] whitespace[85,86] left-parenthesis[86,87] ident[87,92] delim[92,93] dimension[93,96|93,94|94,96]integer right-parenthesis[96,97] semicolon[97,98] at-keyword[98,104|99,104] whitespace[104,105] left-parenthesis[105,106] ident[106,109] right-parenthesis[109,110] left-curly-bracket[110,111] ident[111,112] left-curly-bracket[112,113] ident[113,118] colon[118,119] ident[119,122] right-curly-bracket[122,123] right-curly-bracket[123,124] end=124
```

## parses: tree

```
Stylesheet[0,124]
  rules[0]: AtRule[0,33] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--c"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value: Ident[19,22] value="--b"
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: Ident[24,27] value="and"
    prelude[6]: Whitespace[27,28] value=" "
    prelude[7]: SimpleBlock[28,33] value="("
      value[0]: Ident[29,30] value="x"
      value[1]: Colon[30,31] value=":"
      value[2]: Number[31,32] value=1 integer value[31,32]
  rules[1]: AtRule[34,67] name="custom-media" name[35,47]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,51] value="--b"
    prelude[2]: Whitespace[51,52] value=" "
    prelude[3]: SimpleBlock[52,57] value="("
      value: Ident[53,56] value="--a"
    prelude[4]: Whitespace[57,58] value=" "
    prelude[5]: Ident[58,61] value="and"
    prelude[6]: Whitespace[61,62] value=" "
    prelude[7]: SimpleBlock[62,67] value="("
      value[0]: Ident[63,64] value="y"
      value[1]: Colon[64,65] value=":"
      value[2]: Number[65,66] value=1 integer value[65,66]
  rules[2]: AtRule[68,97] name="custom-media" name[69,81]
    prelude[0]: Whitespace[81,82] value=" "
    prelude[1]: Ident[82,85] value="--a"
    prelude[2]: Whitespace[85,86] value=" "
    prelude[3]: SimpleBlock[86,97] value="("
      value[0]: Ident[87,92] value="width"
      value[1]: Delim[92,93] value=">"
      value[2]: Dimension[93,96] name="px" value=1 integer name[94,96] value[93,94]
  rules[3]: AtRule[98,124] name="media" name[99,104] block[110,124]
    prelude[0]: Whitespace[104,105] value=" "
    prelude[1]: SimpleBlock[105,110] value="("
      value: Ident[106,109] value="--c"
    rules: QualifiedRule[111,123] block[112,123]
      prelude: Ident[111,112] value="a"
      declarations: Declaration[113,122] name="color" name[113,118] value[119,122]
        value: Ident[119,122] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --c (--b) and (x:1);
@custom-media --b (--a) and (y:1);
@custom-media --a (width>1px);
@media (--c) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --c (--b) and (x:1);@custom-media --b (--a) and (y:1);@custom-media --a (width>1px);@media (--c){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>1px) and (y:1) and (x:1){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --c (--b) and (x:1);@custom-media --b (--a) and (y:1);@custom-media --a (width>1px);@media (--c){a{color:red}}
```
