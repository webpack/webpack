## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,28] colon[28,29] ident[29,30] semicolon[30,31] ident[31,43] colon[43,44] number[44,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="grid-row-start" name[2,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
    declarations[1]: Declaration[19,30] name="grid-area" name[19,28] value[29,30]
      value: Ident[29,30] value="a"
    declarations[2]: Declaration[31,45] name="grid-row-end" name[31,43] value[44,45]
      value: Number[44,45] value=2 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: 1;
  grid-area: a;
  grid-row-end: 2;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row-start:1;grid-area:a/a/2}
```

## prints {"mode":"copy"}: code

```
a{grid-row-start:1;grid-area:a;grid-row-end:2}
```
