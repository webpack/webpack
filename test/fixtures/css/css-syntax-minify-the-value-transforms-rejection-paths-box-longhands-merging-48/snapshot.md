## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer semicolon[12,13] ident[13,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="-ms-flex" name[2,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[13,32] name="-ms-flex-basis" name[13,27] value[28,32]
      value: Ident[28,32] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex: 1;
  -ms-flex-basis: auto;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex:1;-ms-flex-basis:auto}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex:1;-ms-flex-basis:auto}
```
