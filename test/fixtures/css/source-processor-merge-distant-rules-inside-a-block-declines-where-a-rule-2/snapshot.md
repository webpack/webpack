## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,27] colon[27,28] dimension[28,31|28,29|29,31]integer right-curly-bracket[31,32] delim[32,33] ident[33,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] number[48,49]integer right-curly-bracket[49,50] delim[50,51] ident[51,59] left-curly-bracket[59,60] ident[60,63] colon[63,64] dimension[64,67|64,65|65,67]integer right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="media" name[1,6] block[13,69]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,32] block[23,32]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations: Declaration[24,31] name="top" name[24,27] value[28,31]
        value: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
    rules[1]: QualifiedRule[32,50] block[41,50]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,41] value="bbbbbbbb"
      declarations: Declaration[42,49] name="inset" name[42,47] value[48,49]
        value: Number[48,49] value=0 integer value[48,49]
    rules[2]: QualifiedRule[50,68] block[59,68]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,59] value="cccccccc"
      declarations: Declaration[60,67] name="top" name[60,63] value[64,67]
        value: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    top: 1px;
  }
  .bbbbbbbb {
    inset: 0;
  }
  .cccccccc {
    top: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa{top:1px}.bbbbbbbb{inset:0}.cccccccc{top:1px}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa{top:1px}.bbbbbbbb{inset:0}.cccccccc{top:1px}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{top:1px}.bbbbbbbb{inset:0}.cccccccc{top:1px}}
```
