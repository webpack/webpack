## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="container-name" name[4,18] value[20,27]
      value[0]: Ident[20,23] value="bar"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,27] value="baz"
```

## prints {"mode":"beautify"}: code

```
a {
  container-name: bar baz;
}

```

## prints {"mode":"minify"}: code

```
a{container-name:bar baz}
```

## prints {"mode":"copy"}: code

```
a { container-name: bar baz; }
```
