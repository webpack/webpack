## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,24] colon[24,25] whitespace[25,26] ident[26,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="-moz-background-size" name[4,24] value[26,33]
      value: Ident[26,33] value="contain"
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-background-size: contain;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-background-size:contain}
```

## prints {"mode":"copy"}: code

```
a { -moz-background-size: contain; }
```
