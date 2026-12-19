## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,18] whitespace[18,19] delim[19,20] whitespace[20,21] ident[21,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="grid-row" name[4,12] value[14,25]
      value[0]: Ident[14,18] value="AUTO"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Delim[19,20] value="/"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,25] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: auto / auto;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:auto/auto}
```

## prints {"mode":"copy"}: code

```
a { grid-row: AUTO / auto; }
```
