## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,28] colon[28,29] whitespace[29,30] dimension[30,36|30,35|35,36]number semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="-webkit-transition-delay" name[4,28] value[30,36]
      value: Dimension[30,36] name="s" value=0.006 name[35,36] value[30,35]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-delay: 0.006s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-delay:6ms}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition-delay: 0.006s; }
```
