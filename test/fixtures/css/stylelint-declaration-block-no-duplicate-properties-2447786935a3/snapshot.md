## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] percentage[11,15|11,14]integer whitespace[15,16] delim[16,17] ident[17,26] semicolon[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="width" important name[4,9] value[11,15]
      value: Percentage[11,15] value=100 integer value[11,14]
    declarations[1]: Declaration[28,51] name="width" name[28,33] value[35,51]
      value: Ident[35,51] value="-moz-fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100% !important;
  width: -moz-fit-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:100%!important;width:-moz-fit-content}
```

## prints {"mode":"copy"}: code

```
p { width: 100% !important; width: -moz-fit-content; }
```
