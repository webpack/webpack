## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="grid-template-rows" name[4,22] value[24,31]
      value[0]: Dimension[24,27] name="fr" value=0 integer name[25,27] value[24,25]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,31] name="fr" value=1 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 0fr 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:0fr 1fr}
```

## prints {"mode":"copy"}: code

```
a { grid-template-rows: 0fr 1fr; }
```
