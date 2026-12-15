## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] delim[22,23] whitespace[23,24] ident[24,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="grid-column" name[4,15] value[17,28]
      value[0]: Ident[17,21] value="AUTO"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Delim[22,23] value="/"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="AUTO"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: auto / auto;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:AUTO/AUTO}
```

## prints {"mode":"copy"}: code

```
a { grid-column: AUTO / AUTO; }
```
