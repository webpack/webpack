## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,24] colon[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] ident[29,52] colon[52,53] dimension[53,56|53,54|54,56]integer semicolon[56,57] ident[57,83] colon[83,84] dimension[84,87|84,85|85,87]integer semicolon[87,88] ident[88,113] colon[113,114] dimension[114,117|114,115|115,117]integer right-curly-bracket[117,118] end=118
```

## parses: tree

```
Stylesheet[0,118]
  rules: QualifiedRule[0,118] block[1,118]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="border-top-left-radius" name[2,24] value[25,28]
      value: Dimension[25,28] name="px" value=5 integer name[26,28] value[25,26]
    declarations[1]: Declaration[29,56] name="border-top-right-radius" name[29,52] value[53,56]
      value: Dimension[53,56] name="px" value=5 integer name[54,56] value[53,54]
    declarations[2]: Declaration[57,87] name="border-bottom-right-radius" name[57,83] value[84,87]
      value: Dimension[84,87] name="px" value=5 integer name[85,87] value[84,85]
    declarations[3]: Declaration[88,117] name="border-bottom-left-radius" name[88,113] value[114,117]
      value: Dimension[114,117] name="px" value=5 integer name[115,117] value[114,115]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  border-bottom-left-radius: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:5px}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 3.6"]}}: code

```
a{-moz-border-radius:5px;border-radius:5px}
```

## prints {"mode":"copy"}: code

```
a{border-top-left-radius:5px;border-top-right-radius:5px;border-bottom-right-radius:5px;border-bottom-left-radius:5px}
```
