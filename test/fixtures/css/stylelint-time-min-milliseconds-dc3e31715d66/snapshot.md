## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,23|19,22|22,23]number whitespace[23,24] ident[24,28] comma[28,29] whitespace[29,30] ident[30,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="animation" name[4,13] value[15,43]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,23] name="s" value=0.8 name[22,23] value[19,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="ease"
      value[5]: Comma[28,29] value=","
      value[6]: Whitespace[29,30] value=" "
      value[7]: Ident[30,33] value="bar"
      value[8]: Whitespace[33,34] value=" "
      value[9]: Dimension[34,38] name="ms" value=20 integer name[36,38] value[34,36]
      value[10]: Whitespace[38,39] value=" "
      value[11]: Ident[39,43] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  animation:
    foo 0.8s ease,
    bar 20ms ease;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo.8s,bar 20ms}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.8s ease, bar 20ms ease; }
```
