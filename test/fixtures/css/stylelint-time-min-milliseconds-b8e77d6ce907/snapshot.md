## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,23|19,22|22,23]number whitespace[23,24] ident[24,28] whitespace[28,29] dimension[29,33|29,32|32,33]number comma[33,34] whitespace[34,35] ident[35,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer whitespace[43,44] ident[44,48] whitespace[48,49] dimension[49,53|49,52|52,53]number semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="animation" name[4,13] value[15,53]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,23] name="s" value=0.8 name[22,23] value[19,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="ease"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Dimension[29,33] name="s" value=0.2 name[32,33] value[29,32]
      value[7]: Comma[33,34] value=","
      value[8]: Whitespace[34,35] value=" "
      value[9]: Ident[35,38] value="bar"
      value[10]: Whitespace[38,39] value=" "
      value[11]: Dimension[39,43] name="ms" value=20 integer name[41,43] value[39,41]
      value[12]: Whitespace[43,44] value=" "
      value[13]: Ident[44,48] value="ease"
      value[14]: Whitespace[48,49] value=" "
      value[15]: Dimension[49,53] name="s" value=0.2 name[52,53] value[49,52]
```

## prints {"mode":"beautify"}: code

```
a {
  animation:
    foo 0.8s ease 0.2s,
    bar 20ms ease 0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo.8s.2s,bar 20ms.2s}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.8s ease 0.2s, bar 20ms ease 0.2s; }
```
