## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,38] colon[38,39] dimension[39,42|39,40|40,42]integer right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
    declarations[1]: Declaration[14,27] name="flex-shrink" name[14,25] value[26,27]
      value: Number[26,27] value=3 integer value[26,27]
    declarations[2]: Declaration[28,42] name="flex-basis" name[28,38] value[39,42]
      value: Dimension[39,42] name="px" value=4 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 2;
  flex-shrink: 3;
  flex-basis: 4px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:2 3 4px}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{-ms-flex:2 3 4px;flex:2 3 4px}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:2;flex-shrink:3;flex-basis:4px}
```
