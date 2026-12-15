## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] ident[22,34] semicolon[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="grid-column" name[4,15] value[17,34]
      value[0]: Ident[17,21] value="SPAN"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,34] value="SOMEGRIDAREA"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: span SOMEGRIDAREA;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:SPAN SOMEGRIDAREA}
```

## prints {"mode":"copy"}: code

```
a { grid-column: SPAN SOMEGRIDAREA;; }
```
