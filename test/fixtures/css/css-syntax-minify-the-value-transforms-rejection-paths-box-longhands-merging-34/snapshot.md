## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] ident[25,32] semicolon[32,33] ident[33,59] colon[59,60] ident[60,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="transition" name[2,12] value[13,32]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,32] value="ease-in"
    declarations[1]: Declaration[33,64] name="transition-timing-function" name[33,59] value[60,64]
      value: Ident[60,64] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s ease-in;
  transition-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s ease-in;transition-timing-function:ease}
```
