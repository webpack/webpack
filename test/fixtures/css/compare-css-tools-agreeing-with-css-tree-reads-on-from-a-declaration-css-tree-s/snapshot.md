## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer semicolon[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] at-keyword[15,21|16,21] whitespace[21,22] left-parenthesis[22,23] ident[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules[0]: QualifiedRule[3,7] block[5,7]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="b"
    rules[1]: QualifiedRule[11,15] block[13,15]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="c"
    rules[2]: AtRule[15,28] name="media" name[16,21] block[25,28]
      prelude[0]: Whitespace[21,22] value=" "
      prelude[1]: SimpleBlock[22,25] value="("
        value: Ident[23,24] value="y"
    declarations: Declaration[7,10] name="x" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
.a {
  .b {
  }
  x: 1;
  .c {
  }
  @media (y) {
  }
}

```

## prints {"mode":"minify"}: code

```
.a{x:1}
```

## prints {"mode":"copy"}: code

```
.a{.b{}x:1;.c{}@media (y){ }}
```
