## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,22] colon[22,23] ident[23,27] semicolon[27,28] ident[28,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[13,27] name="grid-area" name[13,22] value[23,27]
      value: Ident[23,27] value="a;b"
    declarations[2]: Declaration[28,33] name="top" name[28,31] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  grid-area: a\;b;
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;grid-area:a\;b;top:0}
```

## prints {"mode":"copy"}: code

```
.a{color:red;grid-area:a\;b;top:0}
```
