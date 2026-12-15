## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,14] colon[14,15] number[15,17]number right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="order" name[2,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
    declarations[1]: Declaration[10,17] name="flex" name[10,14] value[15,17]
      value: Number[15,17] value=0.5 value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  order: 1;
  flex: 0.5;
}

```

## prints {"mode":"minify"}: code

```
a{order:1;flex:.5}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 20"]}}: code

```
a{-moz-box-ordinal-group:2;order:1;-moz-box-flex:.5;flex:.5}
```

## prints {"mode":"copy"}: code

```
a{order:1;flex:.5}
```
