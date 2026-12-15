## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,20] comma[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,29] colon[29,30] whitespace[30,31] number[31,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,36] block[6,36]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,35] block[24,35]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,20] value="my-selector"
        prelude[2]: Comma[20,21] value=","
        prelude[3]: Whitespace[21,22] value=" "
        prelude[4]: Ident[22,23] value="c"
        prelude[5]: Whitespace[23,24] value=" "
        declarations: Declaration[26,32] name="top" name[26,29] value[31,32]
          value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .my-selector,
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.my-selector,c{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { .my-selector, c { top: 0; }}}
```
