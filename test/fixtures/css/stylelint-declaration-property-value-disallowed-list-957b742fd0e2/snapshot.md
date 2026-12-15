## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] dimension[27,29|27,28|28,29]integer whitespace[29,30] ident[30,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="-webkit-animation" name[4,21] value[23,36]
      value[0]: Ident[23,26] value="foo"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,29] name="s" value=1 integer name[28,29] value[27,28]
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,36] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: foo 1s linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:foo 1s linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: foo 1s linear; }
```
