## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] delim[25,26] ident[26,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] delim[37,38] ident[38,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,55] colon[55,56] whitespace[56,57] number[57,58]integer semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,64] block[6,64]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,63] block[23,63]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,22] value="some-selector"
        prelude[2]: Whitespace[22,23] value=" "
        rules: QualifiedRule[25,62] block[35,62]
          prelude[0]: Delim[25,26] value="."
          prelude[1]: Ident[26,34] value="some-sel"
          prelude[2]: Whitespace[34,35] value=" "
          rules: QualifiedRule[37,61] block[50,61]
            prelude[0]: Delim[37,38] value="."
            prelude[1]: Ident[38,49] value="my-selector"
            prelude[2]: Whitespace[49,50] value=" "
            declarations: Declaration[52,58] name="top" name[52,55] value[57,58]
              value: Number[57,58] value=0 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .some-selector {
      .some-sel {
        .my-selector {
          top: 0;
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.some-selector{.some-sel{.my-selector{top:0}}}}}
```

## prints {"mode":"copy"}: code

```
a { b { .some-selector { .some-sel { .my-selector { top: 0; }}}}}
```
