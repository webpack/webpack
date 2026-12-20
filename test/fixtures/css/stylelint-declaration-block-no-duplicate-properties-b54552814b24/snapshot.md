## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] delim[15,16] ident[16,25] semicolon[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,38] whitespace[38,39] delim[39,40] ident[40,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="color" important name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[27,49] name="color" important name[27,32] value[34,38]
      value: Ident[34,38] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red !important;
  color: blue !important;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue!important}
```

## prints {"mode":"copy"}: code

```
a { color: red !important; color: blue !important; }
```
