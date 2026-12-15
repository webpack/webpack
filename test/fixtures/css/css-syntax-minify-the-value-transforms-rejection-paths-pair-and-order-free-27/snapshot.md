## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer delim[27,28] ident[28,37] semicolon[37,38] ident[38,48] colon[48,49] ident[49,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,37] name="flex-shrink" important name[14,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
    declarations[2]: Declaration[38,53] name="flex-basis" name[38,48] value[49,53]
      value: Ident[49,53] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 1;
  flex-shrink: 1 !important;
  flex-basis: auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex-grow:1;flex-shrink:1!important;flex-basis:auto}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:1;flex-shrink:1!important;flex-basis:auto}
```
