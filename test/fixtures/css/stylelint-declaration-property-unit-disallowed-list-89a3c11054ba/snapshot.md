## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] dimension[27,29|27,28|28,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="-webkit-animation" name[4,21] value[23,29]
      value[0]: Ident[23,26] value="foo"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,29] name="s" value=3 integer name[28,29] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: foo 3s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:foo 3s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: foo 3s; }
```
