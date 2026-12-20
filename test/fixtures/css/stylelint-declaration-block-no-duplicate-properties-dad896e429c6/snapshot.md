## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,27] semicolon[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,52] whitespace[52,53] delim[53,54] ident[54,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[2,66]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="width" name[4,9] value[11,27]
      value: Ident[11,27] value="-moz-fit-content"
    declarations[1]: Declaration[29,63] name="width" important name[29,34] value[36,52]
      value: Ident[36,52] value="-moz-fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: -moz-fit-content;
  width: -moz-fit-content !important;
}

```

## prints {"mode":"minify"}: code

```
p{width:-moz-fit-content;width:-moz-fit-content!important}
```

## prints {"mode":"copy"}: code

```
p { width: -moz-fit-content; width: -moz-fit-content !important; }
```
