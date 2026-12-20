## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="flex" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,27] name="flex-direction" name[9,23] value[24,27]
      value: Ident[24,27] value="row"
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1;
  flex-direction: row;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1;flex-direction:row}
```

## prints {"mode":"copy"}: code

```
a{flex:1;flex-direction:row}
```
