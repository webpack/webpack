## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] dimension[21,25|21,24|24,25]number semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="animation-delay" name[4,19] value[21,25]
      value: Dimension[21,25] name="s" value=0.2 name[24,25] value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: 0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:.2s}
```

## prints {"mode":"copy"}: code

```
a { animation-delay: 0.2s; }
```
