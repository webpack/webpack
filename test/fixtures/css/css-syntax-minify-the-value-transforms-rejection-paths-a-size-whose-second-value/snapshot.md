## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] dimension[18,22|18,19|19,22]integer whitespace[22,23] ident[23,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background-size" name[2,17] value[18,27]
      value[0]: Dimension[18,22] name="rem" value=1 integer name[19,22] value[18,19]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,27] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  background-size: 1rem auto;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:1rem}
```

## prints {"mode":"copy"}: code

```
a{background-size:1rem auto}
```
