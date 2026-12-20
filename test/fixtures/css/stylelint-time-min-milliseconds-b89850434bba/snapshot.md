## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,33|29,32|32,33]number semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="-webkit-animation-delay" name[4,27] value[29,33]
      value: Dimension[29,33] name="s" value=0.2 name[32,33] value[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-delay: 0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-delay:.2s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-delay: 0.2s; }
```
