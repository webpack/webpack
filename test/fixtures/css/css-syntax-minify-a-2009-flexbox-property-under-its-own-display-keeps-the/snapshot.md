## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,21] colon[21,22] ident[22,30] semicolon[30,31] ident[31,45] colon[45,46] ident[46,52] semicolon[52,53] ident[53,60] colon[60,61] ident[61,72] semicolon[72,73] ident[73,80] colon[80,81] ident[81,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: QualifiedRule[0,89] block[2,89]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,30] name="-webkit-box-orient" name[3,21] value[22,30]
      value: Ident[22,30] value="vertical"
    declarations[1]: Declaration[31,52] name="flex-direction" name[31,45] value[46,52]
      value: Ident[46,52] value="column"
    declarations[2]: Declaration[53,72] name="display" name[53,60] value[61,72]
      value: Ident[61,72] value="-webkit-box"
    declarations[3]: Declaration[73,88] name="display" name[73,80] value[81,88]
      value: Ident[81,88] value="invalid"
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-box-orient: vertical;
  flex-direction: column;
  display: -webkit-box;
  display: invalid;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;display:invalid}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;display:invalid}
```

## prints {"mode":"copy"}: code

```
.a{-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;display:invalid}
```
