## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="-ms-flex-order" name[2,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
    declarations[1]: Declaration[19,26] name="order" name[19,24] value[25,26]
      value: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex-order: 1;
  order: 1;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex-order:1;order:1}
```

## prints {"mode":"minify","environment":{"browsers":["ie_mob 10"]}}: code

```
a{-ms-flex-order:1;order:1}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex-order:1;order:1}
```
