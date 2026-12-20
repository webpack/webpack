## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,28] colon[28,29] whitespace[29,30] dimension[30,34|30,33|33,34]number semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="-webkit-transition-delay" name[4,28] value[30,34]
      value: Dimension[30,34] name="s" value=0.2 name[33,34] value[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-delay: 0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-delay:.2s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition-delay: 0.2s; }
```
