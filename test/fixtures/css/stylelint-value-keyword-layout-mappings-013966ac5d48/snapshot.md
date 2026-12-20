## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="offset-anchor" name[4,17] value[19,27]
      value[0]: Ident[19,22] value="top"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,27] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  offset-anchor: top left;
}

```

## prints {"mode":"minify"}: code

```
a{offset-anchor:0%0%}
```

## prints {"mode":"copy"}: code

```
a { offset-anchor: top left; }
```
