## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,29] name="flex-basis" name[14,24] value[25,29]
      value: Ident[25,29] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 1;
  flex-basis: auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex-grow:1;flex-basis:auto}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:1;flex-basis:auto}
```
