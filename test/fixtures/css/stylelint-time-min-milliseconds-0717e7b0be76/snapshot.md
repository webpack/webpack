## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,23|19,22|22,23]number comma[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] dimension[29,33|29,32|32,33]number semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="animation" name[4,13] value[15,33]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,23] name="s" value=0.8 name[22,23] value[19,22]
      value[3]: Comma[23,24] value=","
      value[4]: Whitespace[24,25] value=" "
      value[5]: Ident[25,28] value="bar"
      value[6]: Whitespace[28,29] value=" "
      value[7]: Dimension[29,33] name="s" value=0.8 name[32,33] value[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  animation:
    foo 0.8s,
    bar 0.8s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo.8s,bar.8s}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.8s, bar 0.8s; }
```
