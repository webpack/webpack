## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,19] whitespace[19,20] delim[20,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="grid-area" name[4,13] value[15,26]
      value[0]: Ident[15,19] value="AUTO"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Delim[20,21] value="/"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,26] value="AUTO"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: auto / auto;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:AUTO/AUTO}
```

## prints {"mode":"copy"}: code

```
a { grid-area: AUTO / AUTO; }
```
