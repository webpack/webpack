## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] number[28,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,33] block[6,33]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,32] block[21,32]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,20] value="my-selector"
        prelude[2]: Whitespace[20,21] value=" "
        declarations: Declaration[23,29] name="top" name[23,26] value[28,29]
          value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .my-selector {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.my-selector{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { .my-selector { top: 0; }}}
```
