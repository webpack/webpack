## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] left-parenthesis[5,6] number[6,7]integer right-parenthesis[7,8] whitespace[8,9] left-square-bracket[9,10] number[10,11]integer right-square-bracket[11,12] comma[12,13] whitespace[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] semicolon[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="e"
    rules[0]: QualifiedRule[3,19] block[14,19]
      prelude[0]: Ident[3,4] value="f"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: SimpleBlock[5,8] value="("
        value: Number[6,7] value=1 integer value[6,7]
      prelude[3]: Whitespace[8,9] value=" "
      prelude[4]: SimpleBlock[9,12] value="["
        value: Number[10,11] value=2 integer value[10,11]
      prelude[5]: Comma[12,13] value=","
      prelude[6]: Whitespace[13,14] value=" "
      declarations: Declaration[15,18] name="g" name[15,16] value[17,18]
        value: Ident[17,18] value="h"
    rules[1]: QualifiedRule[20,29] block[22,29]
      prelude[0]: Delim[20,21] value="."
      prelude[1]: Ident[21,22] value="i"
      declarations: Declaration[23,28] name="top" name[23,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
.e {
  f:(1) [2], {
    g: h;
  }
  .i {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.e{,f:(1) [2]{g:h}.i{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.e .i{top:0}
```

## prints {"mode":"copy"}: code

```
.e{f:(1) [2], {g:h};.i{top:0}}
```
