## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,19] whitespace[19,20] dimension[20,22|20,21|21,22]integer whitespace[22,23] ident[23,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="animation" name[4,13] value[15,29]
      value[0]: Ident[15,19] value="blue"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,22] name="s" value=2 integer name[21,22] value[20,21]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,29] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: blue 2s linear;
}

```

## prints {"mode":"minify"}: code

```
a{animation:blue 2s linear}
```

## prints {"mode":"copy"}: code

```
a { animation: blue 2s linear; }
```
