## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,20] comma[20,21] whitespace[21,22] delim[22,23] ident[23,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,37] colon[37,38] whitespace[38,39] number[39,40]integer semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,44] block[6,44]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,43] block[32,43]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,20] value="my-selector"
        prelude[2]: Comma[20,21] value=","
        prelude[3]: Whitespace[21,22] value=" "
        prelude[4]: Delim[22,23] value="."
        prelude[5]: Ident[23,31] value="some-sel"
        prelude[6]: Whitespace[31,32] value=" "
        declarations: Declaration[34,40] name="top" name[34,37] value[39,40]
          value: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .my-selector,
    .some-sel {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.my-selector,.some-sel{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { b { .my-selector, .some-sel { top: 0; }}}
```
