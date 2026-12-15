## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] ident[5,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] delim[16,17] ident[17,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] number[36,37]integer semicolon[37,38] whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,49] colon[49,50] whitespace[50,51] number[51,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,57] block[14,57]
      prelude[0]: Delim[4,5] value="."
      prelude[1]: Ident[5,13] value="some-sel"
      prelude[2]: Whitespace[13,14] value=" "
      rules: QualifiedRule[16,56] block[29,56]
        prelude[0]: Delim[16,17] value="."
        prelude[1]: Ident[17,28] value="my-selector"
        prelude[2]: Whitespace[28,29] value=" "
        declarations: Declaration[31,37] name="top" name[31,34] value[36,37]
          value: Number[36,37] value=0 integer value[36,37]
        rules: QualifiedRule[39,55] block[41,55]
          prelude[0]: Ident[39,40] value="b"
          prelude[1]: Whitespace[40,41] value=" "
          declarations: Declaration[43,52] name="bottom" name[43,49] value[51,52]
            value: Number[51,52] value=0 integer value[51,52]
```

## prints {"mode":"beautify"}: code

```
a {
  .some-sel {
    .my-selector {
      top: 0;
      b {
        bottom: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{.some-sel{.my-selector{top:0;b{bottom:0}}}}
```

## prints {"mode":"copy"}: code

```
a { .some-sel { .my-selector { top: 0; b { bottom: 0; }}}}
```
