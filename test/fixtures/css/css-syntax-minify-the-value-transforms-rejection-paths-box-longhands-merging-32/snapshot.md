## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] ident[25,39] semicolon[39,40] ident[40,56] colon[56,57] dimension[57,60|57,59|59,60]number right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,39] name="transition" name[2,12] value[13,39]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,39] value="allow-discrete"
    declarations[1]: Declaration[40,60] name="transition-delay" name[40,56] value[57,60]
      value: Dimension[57,60] name="s" value=0.1 name[59,60] value[57,59]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s allow-discrete;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s.1s allow-discrete}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s allow-discrete;transition-delay:.1s}
```
