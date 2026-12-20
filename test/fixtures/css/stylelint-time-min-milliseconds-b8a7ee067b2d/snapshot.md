## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,23|19,22|22,23]number whitespace[23,24] ident[24,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="animation" name[4,13] value[15,30]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,23] name="s" value=0.8 name[22,23] value[19,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,30] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: foo 0.8s linear;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo.8s linear}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.8s linear; }
```
