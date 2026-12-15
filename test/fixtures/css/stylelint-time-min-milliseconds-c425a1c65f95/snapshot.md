## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] dimension[28,34|28,33|33,34]number whitespace[34,35] ident[35,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="-webkit-transition" name[4,22] value[24,41]
      value[0]: Ident[24,27] value="foo"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,34] name="s" value=0.008 name[33,34] value[28,33]
      value[3]: Whitespace[34,35] value=" "
      value[4]: Ident[35,41] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: foo 0.008s linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:foo 8ms linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition: foo 0.008s linear; }
```
