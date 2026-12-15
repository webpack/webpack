## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,21] colon[21,22] ident[22,34] semicolon[34,35] ident[35,56] colon[56,57] ident[57,58] semicolon[58,59] ident[59,78] colon[78,79] ident[79,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: QualifiedRule[0,84] block[2,84]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,34] name="grid-template-rows" name[3,21] value[22,34]
      value: Ident[22,34] value="x!important"
    declarations[1]: Declaration[35,58] name="grid-template-columns" name[35,56] value[57,58]
      value: Ident[57,58] value="y"
    declarations[2]: Declaration[59,83] name="grid-template-areas" name[59,78] value[79,83]
      value: Ident[79,83] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-template-rows: x\!important;
  grid-template-columns: y;
  grid-template-areas: none;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-template:x\!important/y}
```

## prints {"mode":"copy"}: code

```
.a{grid-template-rows:x\!important;grid-template-columns:y;grid-template-areas:none}
```
