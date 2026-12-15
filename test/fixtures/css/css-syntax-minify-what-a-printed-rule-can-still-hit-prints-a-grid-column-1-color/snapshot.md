## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,26] ident[26,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="grid-column" name[2,13] value[14,15]
      value: Number[14,15] value=1 integer value[14,15]
    declarations[1]: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
    declarations[2]: Declaration[26,36] name="grid-row" name[26,34] value[35,36]
      value: Number[35,36] value=2 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: 1;
  color: red;
  grid-row: 2;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;grid-area:2/1}
```

## prints {"mode":"copy"}: code

```
a{grid-column:1;color:red;grid-row:2}
```
