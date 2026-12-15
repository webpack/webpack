## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] delim[11,12] ident[12,21] semicolon[21,22] ident[22,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="color" important name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[22,32] name="color" name[22,27] value[28,32]
      value: Ident[28,32] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red !important;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:red!important;color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red!important;color:blue}
```
