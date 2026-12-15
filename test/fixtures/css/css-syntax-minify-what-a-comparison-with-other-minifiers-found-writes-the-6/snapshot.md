## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,14|12,13|13,14]integer whitespace[14,15] ident[15,22] whitespace[22,23] ident[23,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="animation" name[2,11] value[12,29]
      value[0]: Dimension[12,14] name="s" value=1 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,22] value="reverse"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,29] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 1s reverse normal;
}

```

## prints {"mode":"minify"}: code

```
a{animation:1s reverse normal}
```

## prints {"mode":"copy"}: code

```
a{animation:1s reverse normal}
```
