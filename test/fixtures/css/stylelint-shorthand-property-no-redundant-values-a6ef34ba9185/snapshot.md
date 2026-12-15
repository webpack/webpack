## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,25] whitespace[25,26] ident[26,33] whitespace[33,34] ident[34,41] whitespace[41,42] ident[42,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="border-color" name[4,16] value[18,49]
      value[0]: Ident[18,25] value="inherit"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,33] value="inherit"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,41] value="inherit"
      value[5]: Whitespace[41,42] value=" "
      value[6]: Ident[42,49] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: inherit inherit inherit inherit;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:inherit inherit inherit inherit}
```

## prints {"mode":"copy"}: code

```
a { border-color: inherit inherit inherit inherit; }
```
