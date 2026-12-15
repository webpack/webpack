## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] ident[6,21] comma[21,22] whitespace[22,23] delim[23,24] ident[24,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,45] colon[45,46] whitespace[46,47] number[47,48]integer semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] whitespace[51,52] right-curly-bracket[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,53] block[36,53]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,21] value="--custom-pseudo"
      prelude[3]: Comma[21,22] value=","
      prelude[4]: Whitespace[22,23] value=" "
      prelude[5]: Delim[23,24] value="."
      prelude[6]: Ident[24,35] value="my-selector"
      prelude[7]: Whitespace[35,36] value=" "
      rules: QualifiedRule[38,51] block[40,51]
        prelude[0]: Ident[38,39] value="b"
        prelude[1]: Whitespace[39,40] value=" "
        declarations: Declaration[42,48] name="top" name[42,45] value[47,48]
          value: Number[47,48] value=0 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  &:--custom-pseudo,
  .my-selector {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:--custom-pseudo,.my-selector{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { &:--custom-pseudo, .my-selector { b { top: 0; } } }
```
