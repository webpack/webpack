## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="-webkit-background-size" name[4,27] value[29,33]
      value: Ident[29,33] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-background-size: auto;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-background-size:auto}
```

## prints {"mode":"copy"}: code

```
a { -webkit-background-size: auto; }
```
