## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] at-keyword[50,56|51,56] whitespace[56,57] ident[57,62] left-curly-bracket[62,63] delim[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] number[72,73]integer right-curly-bracket[73,74] right-curly-bracket[74,75] delim[75,76] ident[76,84] left-curly-bracket[84,85] ident[85,90] colon[90,91] ident[91,94] semicolon[94,95] ident[95,105] colon[105,106] ident[106,110] right-curly-bracket[110,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules: AtRule[0,112] name="media" name[1,6] block[13,112]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,50] block[23,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations[0]: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[34,49] name="background" name[34,44] value[45,49]
        value: Ident[45,49] value="blue"
    rules[1]: AtRule[50,75] name="media" name[51,56] block[62,75]
      prelude[0]: Whitespace[56,57] value=" "
      prelude[1]: Ident[57,62] value="print"
      rules: QualifiedRule[63,74] block[65,74]
        prelude[0]: Delim[63,64] value="."
        prelude[1]: Ident[64,65] value="x"
        declarations: Declaration[66,73] name="width" name[66,71] value[72,73]
          value: Number[72,73] value=0 integer value[72,73]
    rules[2]: QualifiedRule[75,111] block[84,111]
      prelude[0]: Delim[75,76] value="."
      prelude[1]: Ident[76,84] value="cccccccc"
      declarations[0]: Declaration[85,94] name="color" name[85,90] value[91,94]
        value: Ident[91,94] value="red"
      declarations[1]: Declaration[95,110] name="background" name[95,105] value[106,110]
        value: Ident[106,110] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
    background: blue;
  }
  @media print {
    .x {
      width: 0;
    }
  }
  .cccccccc {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@media print{.x{width:0}}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa,.cccccccc{color:red;background:blue}@media print{.x{width:0}}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@media print{.x{width:0}}.cccccccc{color:red;background:blue}}
```
