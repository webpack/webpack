## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] ident[24,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="transition" name[2,12] value[13,30]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,30] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 1s normal;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s normal}
```
