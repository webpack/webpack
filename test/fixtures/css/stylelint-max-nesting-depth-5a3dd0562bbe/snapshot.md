## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] delim[20,21] ident[21,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] delim[35,36] ident[36,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,56] ident[56,59] colon[59,60] whitespace[60,61] number[61,62]integer semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] right-curly-bracket[67,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[2,70]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,69] block[6,69]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,68] block[18,68]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,17] value="some-sel"
        prelude[2]: Whitespace[17,18] value=" "
        rules: QualifiedRule[20,67] block[33,67]
          prelude[0]: Delim[20,21] value="."
          prelude[1]: Ident[21,32] value="my-selector"
          prelude[2]: Whitespace[32,33] value=" "
          rules: QualifiedRule[35,66] block[50,66]
            prelude[0]: Delim[35,36] value="."
            prelude[1]: Ident[36,49] value="some-selector"
            prelude[2]: Whitespace[49,50] value=" "
            rules: QualifiedRule[52,65] block[54,65]
              prelude[0]: Ident[52,53] value="c"
              prelude[1]: Whitespace[53,54] value=" "
              declarations: Declaration[56,62] name="top" name[56,59] value[61,62]
                value: Number[61,62] value=0 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .some-sel {
      .my-selector {
        .some-selector {
          c {
            top: 0;
          }
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.some-sel{.my-selector{.some-selector{c{top:0}}}}}}
```

## prints {"mode":"copy"}: code

```
a { b { .some-sel { .my-selector { .some-selector { c { top: 0; }}}}}}
```
