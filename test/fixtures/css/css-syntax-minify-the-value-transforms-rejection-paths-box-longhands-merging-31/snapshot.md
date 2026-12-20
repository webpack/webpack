## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] ident[25,39] semicolon[39,40] ident[40,59] colon[59,60] ident[60,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,39] name="transition" name[2,12] value[13,39]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,39] value="allow-discrete"
    declarations[1]: Declaration[40,66] name="transition-behavior" name[40,59] value[60,66]
      value: Ident[60,66] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s allow-discrete;
  transition-behavior: normal;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s allow-discrete;transition-behavior:normal}
```
