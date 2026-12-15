## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] dimension[28,32|28,31|31,32]number whitespace[32,33] ident[33,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="-webkit-transition" name[4,22] value[24,39]
      value[0]: Ident[24,27] value="foo"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,32] name="s" value=0.8 name[31,32] value[28,31]
      value[3]: Whitespace[32,33] value=" "
      value[4]: Ident[33,39] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: foo 0.8s linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:foo.8s linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition: foo 0.8s linear; }
```
