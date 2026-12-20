## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,21|19,20|20,21]integer whitespace[21,22] ident[22,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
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
      value[2]: Dimension[19,21] name="s" value=1 integer name[20,21] value[19,20]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,33] value="ease-in-out"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: foo 1s ease-in-out;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo 1s ease-in-out}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 1s ease-in-out; }
```
