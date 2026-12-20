## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] ident[5,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,28] colon[28,29] whitespace[29,30] number[30,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,35] block[19,35]
      prelude[0]: Delim[4,5] value="."
      prelude[1]: Ident[5,18] value="some-selector"
      prelude[2]: Whitespace[18,19] value=" "
      rules: QualifiedRule[21,34] block[23,34]
        prelude[0]: Ident[21,22] value="b"
        prelude[1]: Whitespace[22,23] value=" "
        declarations: Declaration[25,31] name="top" name[25,28] value[30,31]
          value: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  .some-selector {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{.some-selector{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { .some-selector { b { top: 0; }}}
```
