## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,17|13,15|15,17]integer whitespace[17,18] ident[18,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="background" name[2,12] value[13,24]
      value[0]: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,24] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  background: 10px center;
}

```

## prints {"mode":"minify"}: code

```
a{background:10px center}
```

## prints {"mode":"copy"}: code

```
a{background:10px center}
```
