## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] delim[3,4] ident[4,5] whitespace[5,6] ident[6,7] colon[7,8] left-parenthesis[8,9] number[9,10]integer right-parenthesis[10,11] whitespace[11,12] left-square-bracket[12,13] number[13,14]integer right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] delim[20,21] ident[21,22] whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,20] block[15,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="e"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="e"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Ident[6,7] value="f"
    prelude[7]: Colon[7,8] value=":"
    prelude[8]: SimpleBlock[8,11] value="("
      value: Number[9,10] value=1 integer value[9,10]
    prelude[9]: Whitespace[11,12] value=" "
    prelude[10]: SimpleBlock[12,15] value="["
      value: Number[13,14] value=2 integer value[13,14]
    declarations: Declaration[16,19] name="g" name[16,17] value[18,19]
      value: Ident[18,19] value="h"
  rules[1]: QualifiedRule[20,32] block[25,32]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,22] value="e"
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Delim[23,24] value="."
    prelude[4]: Ident[24,25] value="i"
    declarations: Declaration[26,31] name="top" name[26,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
.e,
.e f:(1) [2] {
  g: h;
}
.e .i {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.e,.e f:(1) [2]{g:h}.e .i{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.e,.e f:(1) [2]{g:h}.e .i{top:0}
```

## prints {"mode":"copy"}: code

```
.e,.e f:(1) [2]{g:h}.e .i{top:0}
```
