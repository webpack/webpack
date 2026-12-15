## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,21] comma[21,22] whitespace[22,23] delim[23,24] colon[24,25] ident[25,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,42] colon[42,43] whitespace[43,44] number[44,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,50] block[33,50]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,21] value="--custom-pseudo"
      prelude[3]: Comma[21,22] value=","
      prelude[4]: Whitespace[22,23] value=" "
      prelude[5]: Delim[23,24] value="&"
      prelude[6]: Colon[24,25] value=":"
      prelude[7]: Ident[25,32] value="visited"
      prelude[8]: Whitespace[32,33] value=" "
      rules: QualifiedRule[35,48] block[37,48]
        prelude[0]: Ident[35,36] value="b"
        prelude[1]: Whitespace[36,37] value=" "
        declarations: Declaration[39,45] name="top" name[39,42] value[44,45]
          value: Number[44,45] value=0 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  &:--custom-pseudo,
  &:visited {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:--custom-pseudo,&:visited{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { &:--custom-pseudo, &:visited { b { top: 0; } } }
```
