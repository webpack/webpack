## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] dimension[27,33|27,32|32,33]number whitespace[33,34] ident[34,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="-webkit-animation" name[4,21] value[23,40]
      value[0]: Ident[23,26] value="foo"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,33] name="s" value=0.008 name[32,33] value[27,32]
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,40] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: foo 0.008s linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:foo 8ms linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: foo 0.008s linear; }
```
