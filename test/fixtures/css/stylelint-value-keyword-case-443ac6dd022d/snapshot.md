## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] whitespace[27,28] ident[28,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="grid-column-start" name[4,21] value[23,41]
      value[0]: Ident[23,27] value="sPan"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,41] value="camelCaseArea"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column-start: span camelCaseArea;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column-start:span camelCaseArea}
```

## prints {"mode":"copy"}: code

```
a { grid-column-start: sPan camelCaseArea; }
```
