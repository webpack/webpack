## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] ident[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="container" name[1,10] block[27,35]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="Card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,27] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Dimension[23,26] name="px" value=0 integer name[24,26] value[23,24]
    rules: QualifiedRule[28,34] block[29,34]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,33] name="b" name[30,31] value[32,33]
        value: Ident[32,33] value="c"
```

## prints {"mode":"beautify"}: code

```
@container Card (width>0px) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@container Card (width>0px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@container Card (width>0px){a{b:c}}
```
