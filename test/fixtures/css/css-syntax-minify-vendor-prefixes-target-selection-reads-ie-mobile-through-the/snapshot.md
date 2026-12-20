## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,21] colon[21,22] ident[22,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="order" name[2,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
    declarations[1]: Declaration[10,28] name="align-items" name[10,21] value[22,28]
      value: Ident[22,28] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  order: 1;
  align-items: center;
}

```

## prints {"mode":"minify"}: code

```
a{order:1;align-items:center}
```

## prints {"mode":"minify","environment":{"browsers":["ie_mob 10"]}}: code

```
a{-ms-flex-order:1;order:1;-ms-flex-align:center;align-items:center}
```

## prints {"mode":"minify","environment":{"browsers":["ie_mob 11"]}}: code

```
a{order:1;align-items:center}
```

## prints {"mode":"copy"}: code

```
a{order:1;align-items:center}
```
