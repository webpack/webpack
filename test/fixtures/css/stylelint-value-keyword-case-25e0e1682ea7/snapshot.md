## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,18] whitespace[18,19] ident[19,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="grid-row" name[4,12] value[14,31]
      value[0]: Ident[14,18] value="span"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,31] value="somegridarea"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: span somegridarea;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:span somegridarea}
```

## prints {"mode":"copy"}: code

```
a { grid-row: span somegridarea; }
```
