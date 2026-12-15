## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,25] colon[25,26] ident[26,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,33] name="flex-shrink" name[14,25] value[26,33]
      value: Ident[26,33] value="inherit"
    declarations[2]: Declaration[34,49] name="flex-basis" name[34,44] value[45,49]
      value: Ident[45,49] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 1;
  flex-shrink: inherit;
  flex-basis: auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex-grow:1;flex-shrink:inherit;flex-basis:auto}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:1;flex-shrink:inherit;flex-basis:auto}
```
