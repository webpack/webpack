## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,19] whitespace[19,20] ident[20,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="grid-area" name[4,13] value[15,32]
      value[0]: Ident[15,19] value="span"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,32] value="somegridarea"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: span somegridarea;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:span somegridarea}
```

## prints {"mode":"copy"}: code

```
a { grid-area: span somegridarea; }
```
