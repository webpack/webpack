## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,21|19,20|20,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="animation" name[4,13] value[15,21]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,21] name="s" value=3 integer name[20,21] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: foo 3s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo 3s}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 3s; }
```
