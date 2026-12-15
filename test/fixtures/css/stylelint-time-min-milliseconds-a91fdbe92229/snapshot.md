## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,25|19,24|24,25]number whitespace[25,26] ident[26,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="animation" name[4,13] value[15,32]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,25] name="s" value=0.008 name[24,25] value[19,24]
      value[3]: Whitespace[25,26] value=" "
      value[4]: Ident[26,32] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: foo 0.008s linear;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo 8ms linear}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.008s linear; }
```
