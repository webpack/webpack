## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] ident[29,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="-webkit-background-size" name[4,27] value[29,36]
      value: Ident[29,36] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-background-size: inherit;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-background-size:inherit}
```

## prints {"mode":"copy"}: code

```
a { -webkit-background-size: inherit; }
```
