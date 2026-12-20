## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="-moz-align-self" name[4,19] value[21,27]
      value: Ident[21,27] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-align-self: center;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-align-self:center}
```

## prints {"mode":"copy"}: code

```
a { -moz-align-self: center; }
```
