## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,14|12,13|13,14]integer whitespace[14,15] ident[15,21] whitespace[21,22] ident[22,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="animation" name[2,11] value[12,28]
      value[0]: Dimension[12,14] name="s" value=1 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,21] value="normal"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,28] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 1s normal normal;
}

```

## prints {"mode":"minify"}: code

```
a{animation:1s normal normal}
```

## prints {"mode":"copy"}: code

```
a{animation:1s normal normal}
```
