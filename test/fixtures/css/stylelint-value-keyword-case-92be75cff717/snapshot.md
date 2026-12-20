## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] ident[22,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="grid-column" name[4,15] value[17,34]
      value[0]: Ident[17,21] value="span"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,34] value="somegridarea"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: span somegridarea;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:span somegridarea}
```

## prints {"mode":"copy"}: code

```
a { grid-column: span somegridarea; }
```
