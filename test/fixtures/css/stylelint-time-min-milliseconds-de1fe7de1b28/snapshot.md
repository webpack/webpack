## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,23|19,22|22,23]number whitespace[23,24] ident[24,35] whitespace[35,36] dimension[36,41|36,39|39,41]integer semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="animation" name[4,13] value[15,41]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,23] name="s" value=0.8 name[22,23] value[19,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,35] value="ease-in-out"
      value[5]: Whitespace[35,36] value=" "
      value[6]: Dimension[36,41] name="ms" value=-20 integer name[39,41] value[36,39]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: foo 0.8s ease-in-out -20ms;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo.8s ease-in-out -20ms}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.8s ease-in-out -20ms; }
```
