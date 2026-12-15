## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,20] colon[20,21] ident[21,24] delim[24,25] ident[25,34] semicolon[34,35] ident[35,50] colon[50,51] ident[51,54] delim[54,55] ident[55,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,34] name="grid-column-start" important name[3,20] value[21,24]
      value: Ident[21,24] value="x\\"
    declarations[1]: Declaration[35,64] name="grid-column-end" important name[35,50] value[51,54]
      value: Ident[51,54] value="y\\"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-column-start: x\\ !important;
  grid-column-end: y\\ !important;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-column:x\\/y\\!important}
```

## prints {"mode":"copy"}: code

```
.a{grid-column-start:x\\!important;grid-column-end:y\\!important}
```
