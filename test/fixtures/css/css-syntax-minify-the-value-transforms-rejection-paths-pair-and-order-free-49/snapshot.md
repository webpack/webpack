## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,38] colon[38,39] dimension[39,43|39,41|41,43]integer right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
    declarations[1]: Declaration[14,27] name="flex-shrink" name[14,25] value[26,27]
      value: Number[26,27] value=3 integer value[26,27]
    declarations[2]: Declaration[28,43] name="flex-basis" name[28,38] value[39,43]
      value: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 2;
  flex-shrink: 3;
  flex-basis: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:2 3 10px}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:2;flex-shrink:3;flex-basis:10px}
```
