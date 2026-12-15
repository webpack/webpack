## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,28] whitespace[28,29] dimension[29,32|29,31|31,32]number semicolon[32,33] ident[33,57] colon[57,58] dimension[58,61|58,60|60,61]number right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="-webkit-transition" name[2,20] value[21,32]
      value[0]: Ident[21,28] value="opacity"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Dimension[29,32] name="s" value=0.2 name[31,32] value[29,31]
    declarations[1]: Declaration[33,61] name="-webkit-transition-delay" name[33,57] value[58,61]
      value: Dimension[58,61] name="s" value=0.1 name[60,61] value[58,60]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: opacity 0.2s;
  -webkit-transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:opacity.2s.1s}
```

## prints {"mode":"copy"}: code

```
a{-webkit-transition:opacity .2s;-webkit-transition-delay:.1s}
```
