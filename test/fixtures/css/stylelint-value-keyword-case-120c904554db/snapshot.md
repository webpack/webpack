## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,19] whitespace[19,20] ident[20,32] semicolon[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="grid-area" name[4,13] value[15,32]
      value[0]: Ident[15,19] value="SPAN"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,32] value="SOMEGRIDAREA"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: span SOMEGRIDAREA;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:span SOMEGRIDAREA}
```

## prints {"mode":"copy"}: code

```
a { grid-area: SPAN SOMEGRIDAREA;; }
```
