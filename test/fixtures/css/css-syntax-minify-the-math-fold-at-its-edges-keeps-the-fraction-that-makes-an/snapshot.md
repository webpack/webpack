## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,13]number semicolon[13,14] ident[14,19] colon[19,20] number[20,26]number right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="z-index" name[2,9] value[10,13]
      value: Number[10,13] value=0 value[10,13]
    declarations[1]: Declaration[14,26] name="order" name[14,19] value[20,26]
      value: Number[20,26] value=0 value[20,26]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: 0.0;
  order: 00.000;
}
```

## prints {"mode":"minify"}: code

```
a{z-index:.0;order:.0}
```

## prints {"mode":"copy"}: code

```
a{z-index:0.0;order:00.000}
```
