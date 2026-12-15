## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,22] colon[22,23] ident[23,27] semicolon[27,28] ident[28,39] colon[39,40] ident[40,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,27] name="-webkit-user-select" name[3,22] value[23,27]
      value: Ident[23,27] value="none"
    declarations[1]: Declaration[28,44] name="user-select" name[28,39] value[40,44]
      value: Ident[40,44] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-user-select: none;
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"copy"}: code

```
.a{-webkit-user-select:none;user-select:none}
```
