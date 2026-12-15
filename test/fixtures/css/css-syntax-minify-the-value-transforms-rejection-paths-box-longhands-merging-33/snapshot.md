## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] ident[25,32] semicolon[32,33] ident[33,49] colon[49,50] dimension[50,53|50,52|52,53]number right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="transition" name[2,12] value[13,32]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,32] value="ease-in"
    declarations[1]: Declaration[33,53] name="transition-delay" name[33,49] value[50,53]
      value: Dimension[50,53] name="s" value=0.1 name[52,53] value[50,52]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s ease-in;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s.1s ease-in}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s ease-in;transition-delay:.1s}
```
